import request from 'supertest';
import { beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../../src/app.js';
import { loadConfig } from '../../src/config/env.js';
import { buildContainer } from '../../src/container.js';
import { UpstreamError } from '../../src/domain/errors.js';
import { PexelsImageSearch } from '../../src/infrastructure/PexelsImageSearch.js';
import type { ImageSearch, ImageSearchPage } from '../../src/ports/ImageSearch.js';
import { FakePasswordHasher, FixedClock } from '../fakes/index.js';

class FakeImageSearch implements ImageSearch {
  calls: Array<{ query: string; page: number }> = [];
  failWith: Error | null = null;
  async search(query: string, page: number): Promise<ImageSearchPage> {
    this.calls.push({ query, page });
    if (this.failWith) throw this.failWith;
    return {
      results: [{ id: '1', thumbUrl: 'https://img/t.jpg', imageUrl: 'https://img/l.jpg', alt: 'a cat', credit: 'Ann', creditUrl: 'https://pexels.com/@ann' }],
      hasMore: true,
    };
  }
}

const auth = (token: string) => ({ Authorization: `Bearer ${token}` });
const body = { frenchText: 'chat', englishTranslation: 'cat', photoUrl: 'https://img/old.png', description: 'a pet that purrs' };

let app: ReturnType<typeof createApp>;
let images: FakeImageSearch;

async function register(email: string) {
  const res = await request(app).post('/api/auth/register').send({ email, password: 'password123' });
  return res.body.token as string;
}

beforeEach(() => {
  images = new FakeImageSearch();
  const container = buildContainer(loadConfig({ DB_PATH: ':memory:' }), {
    clock: new FixedClock('2026-01-01'), hasher: new FakePasswordHasher(), imageSearch: images,
  });
  app = createApp(container.controllers, container.tokens);
});

describe('GET /api/image-search', () => {
  it('requires auth', async () => {
    expect((await request(app).get('/api/image-search?q=cat')).status).toBe(401);
  });

  it('returns results and defaults to page 1', async () => {
    const token = await register('a@example.com');
    const res = await request(app).get('/api/image-search').query({ q: '  cat  ' }).set(auth(token));
    expect(res.status).toBe(200);
    expect(res.body.hasMore).toBe(true);
    expect(res.body.results[0]).toMatchObject({ imageUrl: 'https://img/l.jpg', thumbUrl: 'https://img/t.jpg' });
    expect(images.calls).toEqual([{ query: 'cat', page: 1 }]);
  });

  it('passes the page through', async () => {
    const token = await register('a@example.com');
    await request(app).get('/api/image-search?q=cat&page=3').set(auth(token));
    expect(images.calls).toEqual([{ query: 'cat', page: 3 }]);
  });

  it('rejects a missing, blank, oversized or out-of-range query', async () => {
    const token = await register('a@example.com');
    for (const qs of ['', '?q=', '?q=%20%20', `?q=${'x'.repeat(101)}`, '?q=cat&page=0', '?q=cat&page=21', '?q=cat&page=abc']) {
      expect((await request(app).get(`/api/image-search${qs}`).set(auth(token))).status, qs).toBe(400);
    }
    expect(images.calls).toEqual([]);
  });

  it('maps a provider failure to 502', async () => {
    const token = await register('a@example.com');
    images.failWith = new UpstreamError('down');
    const res = await request(app).get('/api/image-search?q=cat').set(auth(token));
    expect(res.status).toBe(502);
    expect(res.body.error.code).toBe('UPSTREAM');
  });

  it('answers 503 when no API key is configured', async () => {
    const container = buildContainer(loadConfig({ DB_PATH: ':memory:' }), { hasher: new FakePasswordHasher() });
    const bare = createApp(container.controllers, container.tokens);
    const token = (await request(bare).post('/api/auth/register').send({ email: 'a@example.com', password: 'password123' })).body.token as string;
    const res = await request(bare).get('/api/image-search?q=cat').set(auth(token));
    expect(res.status).toBe(503);
    expect(res.body.error.code).toBe('UNAVAILABLE');
  });
});

describe('PATCH /api/flashcards/:id/photo', () => {
  it('changes only the picture of the owner’s card', async () => {
    const token = await register('a@example.com');
    const created = (await request(app).post('/api/flashcards').set(auth(token)).send(body)).body;
    const res = await request(app).patch(`/api/flashcards/${created.flashcardId}/photo`).set(auth(token)).send({ photoUrl: 'https://img/new.jpg' });
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ photoUrl: 'https://img/new.jpg', frenchText: 'chat', description: 'a pet that purrs' });
    expect((await request(app).get(`/api/flashcards/${created.flashcardId}`).set(auth(token))).body.photoUrl).toBe('https://img/new.jpg');
  });

  it('rejects other users, unknown cards, bad URLs and missing auth', async () => {
    const owner = await register('a@example.com');
    const other = await register('b@example.com');
    const id = (await request(app).post('/api/flashcards').set(auth(owner)).send(body)).body.flashcardId;
    const send = (token: string | null, cardId: number | string, photoUrl: string) => {
      const req = request(app).patch(`/api/flashcards/${cardId}/photo`);
      return (token ? req.set(auth(token)) : req).send({ photoUrl });
    };
    expect((await send(other, id, 'https://img/x.jpg')).status).toBe(404);
    expect((await send(owner, 9999, 'https://img/x.jpg')).status).toBe(404);
    expect((await send(owner, id, 'not a url')).status).toBe(400);
    expect((await send(owner, id, '')).status).toBe(400);
    expect((await send(null, id, 'https://img/x.jpg')).status).toBe(401);
  });
});

describe('PexelsImageSearch', () => {
  const photo = { id: 7, alt: '', photographer: 'Bo', photographer_url: 'https://pexels.com/@bo', src: { medium: 'https://p/m.jpg', large: 'https://p/l.jpg' } };
  const respond = (init: { ok?: boolean; status?: number; json?: unknown }) =>
    (async () => ({ ok: init.ok ?? true, status: init.status ?? 200, json: async () => init.json })) as unknown as typeof fetch;

  it('maps photos, falls back to the query for empty alt text, and reports more pages', async () => {
    let seen: { url: string; auth: string | undefined } | null = null;
    const fetchImpl = (async (url: URL, init: RequestInit) => {
      seen = { url: String(url), auth: (init.headers as Record<string, string>).Authorization };
      return { ok: true, status: 200, json: async () => ({ photos: [photo], next_page: 'https://api.pexels.com/next' }) };
    }) as unknown as typeof fetch;
    const page = await new PexelsImageSearch('key-123', fetchImpl).search('le chat', 2);
    expect(page).toEqual({
      results: [{ id: '7', thumbUrl: 'https://p/m.jpg', imageUrl: 'https://p/l.jpg', alt: 'le chat', credit: 'Bo', creditUrl: 'https://pexels.com/@bo' }],
      hasMore: true,
    });
    expect(seen).toEqual({ url: 'https://api.pexels.com/v1/search?query=le+chat&page=2&per_page=18', auth: 'key-123' });
  });

  it('reports no more pages when Pexels sends no next_page', async () => {
    const page = await new PexelsImageSearch('k', respond({ json: { photos: [] } })).search('x', 1);
    expect(page).toEqual({ results: [], hasMore: false });
  });

  it('turns an error status or a network failure into an UpstreamError', async () => {
    await expect(new PexelsImageSearch('k', respond({ ok: false, status: 429 })).search('x', 1)).rejects.toBeInstanceOf(UpstreamError);
    const boom = (async () => { throw new Error('offline'); }) as unknown as typeof fetch;
    await expect(new PexelsImageSearch('k', boom).search('x', 1)).rejects.toBeInstanceOf(UpstreamError);
  });
});
