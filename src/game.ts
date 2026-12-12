import { characters } from './characters';
import type { Character } from './types';

export const TOTAL_ROUNDS = 5;
export const MAX_HINTS = 5;
export const POINTS = [10, 8, 6, 4, 2, 1];
export const MAX_SCORE = TOTAL_ROUNDS * POINTS[0];

function shuffle<T>(list: T[]): T[] {
  const result = [...list];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export class Game {
  rounds: Character[];
  options: Character[] = [];
  roundIndex = 0;
  hintsOpened = 0;
  score = 0;
  answered = false;

  constructor() {
    this.rounds = shuffle(characters).slice(0, TOTAL_ROUNDS);
    this.makeOptions();
  }

  get character(): Character {
    return this.rounds[this.roundIndex];
  }

  get roundNumber(): number {
    return this.roundIndex + 1;
  }

  get points(): number {
    return POINTS[this.hintsOpened];
  }

  get isLastRound(): boolean {
    return this.roundIndex === this.rounds.length - 1;
  }

  canOpenHint(): boolean {
    return !this.answered && this.hintsOpened < MAX_HINTS;
  }

  openHint(): string | null {
    if (!this.canOpenHint()) {
      return null;
    }
    const hint = this.character.hints[this.hintsOpened];
    this.hintsOpened += 1;
    return hint;
  }

  checkAnswer(chosen: Character): number {
    this.answered = true;
    if (chosen.id !== this.character.id) {
      return 0;
    }
    const earned = this.points;
    this.score += earned;
    return earned;
  }

  nextRound(): void {
    this.roundIndex += 1;
    this.hintsOpened = 0;
    this.answered = false;
    this.makeOptions();
  }

  private makeOptions(): void {
    const others = characters.filter((item) => item.id !== this.character.id);
    const wrongOnes = shuffle(others).slice(0, 2);
    this.options = shuffle([this.character, ...wrongOnes]);
  }
}