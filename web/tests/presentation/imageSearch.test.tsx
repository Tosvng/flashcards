import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route, Routes } from 'react-router';
import { describe, expect, it, vi, type Mock } from 'vitest';
import { ApiError } from '../../src/domain/errors';
import type { ImageSearchPage, ImageSearchResult } from '../../src/domain/types';
import { ImagePicker } from '../../src/presentation/components/ImagePicker';
import { ReviewCard } from '../../src/presentation/components/ReviewCard';
import { AddCardScreen } from '../../src/presentation/screens/AddCardScreen';
import { ReviewScreen } from '../../src/presentation/screens/ReviewScreen';
import { FakeBackend, createFakeServices, makeWrapper, type FakeServices } from '../fakes';

const result = (id: string, alt = `photo ${id}`): ImageSearchResult => ({
  id, thumbUrl: `https://thumb/${id}.jpg`, imageUrl: `https://full/${id}.jpg`, alt, credit: 'Ann', creditUrl: 'https://pexels.com/@ann',
});
const page = (ids: string[], hasMore = false): ImageSearchPage => ({ results: ids.map((id) => result(id)), hasMore });

function withSearch(pages: Record<number, ImageSearchPage> = { 1: page(['1', '2']) }) {
  const services = createFakeServices();
  (services.imageSearch.search as Mock).mockImplementation(async (_q: string, p: number) => pages[p] ?? page([]));
  return services;
}

function renderPicker(services: FakeServices, props: Partial<React.ComponentProps<typeof ImagePicker>> = {}) {
  const onSelect = props.onSelect ?? vi.fn();
  const onClose = props.onClose ?? vi.fn();
  const { wrapper } = makeWrapper(services);
  render(<ImagePicker onSelect={onSelect} onClose={onClose} {...props} />, { wrapper });
  return { onSelect, onClose, user: userEvent.setup() };
}

describe('ImagePicker', () => {
  it('starts empty and focuses the search box', () => {
    const services = withSearch();
    renderPicker(services);
    expect(screen.getByRole('dialog', { name: 'Find a picture' })).toBeInTheDocument();
    expect(screen.getByLabelText('Search for a picture')).toHaveFocus();
    expect(screen.getByRole('button', { name: 'Search' })).toBeDisabled();
    expect(services.imageSearch.search).not.toHaveBeenCalled();
  });

  it('searches a prefilled query straight away', async () => {
    const services = withSearch();
    renderPicker(services, { initialQuery: ' cat ' });
    expect(await screen.findByRole('button', { name: 'Use this picture: photo 1' })).toBeInTheDocument();
    expect(services.imageSearch.search).toHaveBeenCalledWith('cat', 1);
  });

  it('searches on submit and reports the chosen result', async () => {
    const services = withSearch();
    const { user, onSelect } = renderPicker(services);
    await user.type(screen.getByLabelText('Search for a picture'), 'dog{Enter}');
    await user.click(await screen.findByRole('button', { name: 'Use this picture: photo 2' }));
    expect(services.imageSearch.search).toHaveBeenCalledWith('dog', 1);
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: '2', imageUrl: 'https://full/2.jpg' }));
  });

  it('says so when nothing matches', async () => {
    const services = withSearch({ 1: page([]) });
    renderPicker(services, { initialQuery: 'zzzz' });
    expect(await screen.findByText(/No pictures found/)).toBeInTheDocument();
  });

  it('loads more results page by page until there are none', async () => {
    const services = withSearch({ 1: page(['1', '2'], true), 2: page(['3'], false) });
    const { user } = renderPicker(services, { initialQuery: 'cat' });
    await screen.findByRole('button', { name: 'Use this picture: photo 1' });
    await user.click(screen.getByRole('button', { name: 'Show more' }));
    expect(await screen.findByRole('button', { name: 'Use this picture: photo 3' })).toBeInTheDocument();
    expect(services.imageSearch.search).toHaveBeenLastCalledWith('cat', 2);
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
    expect(screen.queryByRole('button', { name: 'Show more' })).not.toBeInTheDocument();
  });

  it('shows a search error and retries', async () => {
    const services = withSearch();
    (services.imageSearch.search as Mock).mockRejectedValueOnce(new ApiError(503, 'UNAVAILABLE', 'Image search is not set up on this server.'));
    const { user } = renderPicker(services, { initialQuery: 'cat' });
    expect(await screen.findByRole('alert')).toHaveTextContent('Image search is not set up on this server.');
    await user.click(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByRole('button', { name: 'Use this picture: photo 1' })).toBeInTheDocument();
  });

  it('stays open and shows the error when saving the choice fails, then allows another try', async () => {
    const services = withSearch();
    const onSelect = vi.fn().mockRejectedValueOnce(new ApiError(404, 'NOT_FOUND', 'Flashcard not found')).mockResolvedValue(undefined);
    const { user } = renderPicker(services, { initialQuery: 'cat', onSelect });
    await user.click(await screen.findByRole('button', { name: 'Use this picture: photo 1' }));
    expect(await screen.findByText('Flashcard not found')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Use this picture: photo 1' })).toBeEnabled();
    await user.click(screen.getByRole('button', { name: 'Use this picture: photo 1' }));
    expect(onSelect).toHaveBeenCalledTimes(2);
  });

  it('closes with Escape, the close button and a backdrop click, but not a click inside', async () => {
    const services = withSearch();
    const { user, onClose } = renderPicker(services);
    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(1);
    await user.click(screen.getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalledTimes(2);
    await user.click(screen.getByRole('dialog'));
    expect(onClose).toHaveBeenCalledTimes(2);
    fireEvent.mouseDown(screen.getByRole('dialog').parentElement!);
    expect(onClose).toHaveBeenCalledTimes(3);
  });

  it('keeps Tab focus inside the dialog', async () => {
    const services = withSearch();
    const { user } = renderPicker(services);
    const close = screen.getByRole('button', { name: 'Close' });
    const pexels = screen.getByRole('link', { name: 'Pexels' });
    pexels.focus();
    await user.tab();
    expect(close).toHaveFocus();
    await user.tab({ shift: true });
    expect(pexels).toHaveFocus();
  });

  it('credits Pexels and restores scrolling and focus on close', () => {
    const services = withSearch();
    const opener = document.createElement('button');
    document.body.append(opener);
    opener.focus();
    const { wrapper } = makeWrapper(services);
    const { unmount } = render(<ImagePicker onSelect={vi.fn()} onClose={vi.fn()} />, { wrapper });
    expect(screen.getByRole('link', { name: 'Pexels' })).toHaveAttribute('href', 'https://www.pexels.com');
    expect(document.body.style.overflow).toBe('hidden');
    unmount();
    expect(document.body.style.overflow).toBe('');
    expect(opener).toHaveFocus();
    opener.remove();
  });
});

describe('ReviewCard picture editing', () => {
  const card = { photoUrl: 'https://img/1.png', description: 'desc' };

  it('has no edit button unless a handler is given', () => {
    render(<ReviewCard card={card} />);
    expect(screen.queryByRole('button', { name: 'Change picture' })).not.toBeInTheDocument();
  });

  it('shows the button on the picture and calls the handler', async () => {
    const onEdit = vi.fn();
    render(<ReviewCard card={card} onEditPicture={onEdit} />);
    await userEvent.setup().click(screen.getByRole('button', { name: 'Change picture' }));
    expect(onEdit).toHaveBeenCalledTimes(1);
  });

  it('offers to add a picture when the card has none', async () => {
    const onEdit = vi.fn();
    render(<ReviewCard card={{ photoUrl: '', description: 'desc' }} onEditPicture={onEdit} />);
    await userEvent.setup().click(screen.getByRole('button', { name: 'Add a picture' }));
    expect(onEdit).toHaveBeenCalledTimes(1);
  });

  it('hides the button once the card shows its back', () => {
    render(<ReviewCard card={card} backText="le chat" onEditPicture={vi.fn()} />);
    expect(screen.queryByRole('button', { name: 'Change picture' })).not.toBeInTheDocument();
  });

  it('retries with a replacement picture after the first one failed to load', () => {
    const { rerender } = render(<ReviewCard card={card} />);
    fireEvent.error(screen.getByRole('img', { name: 'Picture of the word to spell' }));
    expect(screen.getByRole('img', { name: 'Picture could not be loaded' })).toBeInTheDocument();
    rerender(<ReviewCard card={{ ...card, photoUrl: 'https://img/2.png' }} />);
    expect(screen.getByRole('img', { name: 'Picture of the word to spell' })).toHaveAttribute('src', 'https://img/2.png');
  });
});

describe('Review screen: change picture', () => {
  function open() {
    const backend = new FakeBackend({ 1: { word: 'chat', phonetic: null } });
    const services = withSearch({ 1: page(['7', '8']) });
    services.deck = backend;
    services.review = backend;
    (services.flashcards.updatePhoto as Mock).mockResolvedValue({});
    const { wrapper } = makeWrapper(services, { auth: true, route: '/review' });
    render(<Routes><Route path="/review" element={<ReviewScreen />} /></Routes>, { wrapper });
    return { services, user: userEvent.setup() };
  }

  it('searches, saves the chosen picture to the card and shows it', async () => {
    const { services, user } = open();
    const img = await screen.findByRole('img', { name: 'Picture of the word to spell' });
    expect(img).toHaveAttribute('src', 'https://img/1.png');

    await user.click(screen.getByRole('button', { name: 'Change picture' }));
    await user.type(screen.getByLabelText('Search for a picture'), 'cat{Enter}');
    await user.click(await screen.findByRole('button', { name: 'Use this picture: photo 8' }));

    expect(services.flashcards.updatePhoto).toHaveBeenCalledWith(1, 'https://full/8.jpg');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(screen.getByRole('img', { name: 'Picture of the word to spell' })).toHaveAttribute('src', 'https://full/8.jpg');
  });

  it('keeps the old picture and the dialog open when saving fails', async () => {
    const { services, user } = open();
    (services.flashcards.updatePhoto as Mock).mockRejectedValue(new ApiError(404, 'NOT_FOUND', 'Flashcard not found'));
    await screen.findByRole('img', { name: 'Picture of the word to spell' });
    await user.click(screen.getByRole('button', { name: 'Change picture' }));
    await user.type(screen.getByLabelText('Search for a picture'), 'cat{Enter}');
    await user.click(await screen.findByRole('button', { name: 'Use this picture: photo 7' }));

    expect(await within(screen.getByRole('dialog')).findByText('Flashcard not found')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Picture of the word to spell' })).toHaveAttribute('src', 'https://img/1.png');
  });

  it('cancelling leaves the card untouched', async () => {
    const { services, user } = open();
    await screen.findByRole('img', { name: 'Picture of the word to spell' });
    await user.click(screen.getByRole('button', { name: 'Change picture' }));
    await user.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(services.flashcards.updatePhoto).not.toHaveBeenCalled();
  });
});

describe('Add word: search for an image', () => {
  function open() {
    const services = withSearch({ 1: page(['5']) });
    const { wrapper } = makeWrapper(services, { auth: true, route: '/add' });
    render(<Routes><Route path="/add" element={<AddCardScreen />} /></Routes>, { wrapper });
    return { services, user: userEvent.setup() };
  }

  it('searches for the English translation and fills the image link from the chosen result', async () => {
    const { services, user } = open();
    await user.type(screen.getByLabelText('English translation'), 'cat');
    await user.click(screen.getByRole('button', { name: 'Search for an image' }));
    await user.click(await screen.findByRole('button', { name: 'Use this picture: photo 5' }));

    expect(services.imageSearch.search).toHaveBeenCalledWith('cat', 1);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByLabelText('Image link')).toHaveValue('https://full/5.jpg');
    expect(screen.getByRole('img', { name: 'Selected picture' })).toHaveAttribute('src', 'https://full/5.jpg');
  });

  it('falls back to the French word, and searching never submits the card', async () => {
    const { services, user } = open();
    await user.type(screen.getByLabelText('French word'), 'chat');
    await user.click(screen.getByRole('button', { name: 'Search for an image' }));
    await screen.findByRole('button', { name: 'Use this picture: photo 5' });
    expect(services.imageSearch.search).toHaveBeenCalledWith('chat', 1);

    await user.type(screen.getByLabelText('Search for a picture'), ' dog{Enter}');
    await waitFor(() => expect(services.imageSearch.search).toHaveBeenCalledWith('chat dog', 1));
    expect(services.flashcards.add).not.toHaveBeenCalled();
    expect(screen.queryByText('Enter the English translation')).not.toBeInTheDocument();
  });

  it('opens empty when there is nothing to search for yet', async () => {
    const { services, user } = open();
    await user.click(screen.getByRole('button', { name: 'Search for an image' }));
    expect(screen.getByLabelText('Search for a picture')).toHaveValue('');
    expect(services.imageSearch.search).not.toHaveBeenCalled();
  });
});
