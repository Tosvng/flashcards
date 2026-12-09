/** DTOs mirroring the backend's JSON exactly. */
export type Level = 1 | 2 | 3 | 4 | 5 | 6 | 7;
/** 8 = Completed. */
export type CardLevel = Level | 8;

export type SessionStatus = 'not_started' | 'in_progress' | 'complete';

export interface LevelCount {
  level: Level;
  count: number;
}

export interface SessionSummary {
  /** False for a read-only preview of a session that has not been started. */
  started: boolean;
  sessionDate: string;
  cycleDay: number;
  levelsDue: Level[];
  /** Words waiting in each due level. */
  levelCounts: LevelCount[];
  isCatchUp: boolean;
  newCardsAdded: number;
  skipNewCards: boolean;
  currentLevel: Level | null;
  status: SessionStatus;
}

export interface DeckCard {
  flashcardId: number;
  photoUrl: string;
  description: string;
  letterCount: number;
}

export interface DeckView {
  sessionComplete: boolean;
  level: Level | null;
  cards: DeckCard[];
}

export interface RevealInput {
  flashcardId: number;
  spellingInput: string;
}

export interface RevealResult {
  spellingCorrect: boolean;
  correctSpelling: string;
  phoneticSpelling: string | null;
  backText: string | null;
}

export interface ReviewInput extends RevealInput {
  pronunciationCorrect: boolean;
}

export interface ReviewResult extends RevealResult {
  passed: boolean;
  newLevel: CardLevel;
  sessionComplete: boolean;
  currentLevel: Level | null;
}

export interface NewFlashcard {
  frenchText: string;
  englishTranslation: string;
  photoUrl: string;
  description: string;
  phoneticSpelling: string | null;
  backText: string | null;
}

export interface Flashcard extends NewFlashcard {
  flashcardId: number;
  ownerUserId: number | null;
  sortOrder: number;
  createdAt: string;
}

export interface ImageSearchResult {
  id: string;
  thumbUrl: string;
  /** The URL saved as the card's picture. */
  imageUrl: string;
  alt: string;
  credit: string;
  creditUrl: string;
}

export interface ImageSearchPage {
  results: ImageSearchResult[];
  hasMore: boolean;
}

export interface AuthResult {
  userId: number;
  token: string;
}

export interface SeedDeckSummary {
  id: string;
  name: string;
  description: string;
  language: string;
  wordCount: number;
  /** How many of the deck's words are already in the user's collection. */
  addedCount: number;
}

export interface ApplySeedDeckResult {
  deck: SeedDeckSummary;
  /** Words added by this call. */
  added: number;
}

export interface LevelStats {
  level: Level;
  cards: number;
  attempts: number;
  passes: number;
  /** passes / attempts, or null before the first answer at this level. */
  retention: number | null;
}

export interface HardWord {
  flashcardId: number;
  frenchText: string;
  englishTranslation: string;
  attempts: number;
  misses: number;
}

export interface Stats {
  today: string;
  streak: { current: number; longest: number; daysCompleted: number };
  calendar: { from: string; to: string; completedDates: string[] };
  levels: LevelStats[];
  completedCards: number;
  hardestWords: HardWord[];
}
