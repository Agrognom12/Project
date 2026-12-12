import { MAX_HINTS, MAX_SCORE, type Game } from './game';
import type { Character } from './types';

function getElement<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) {
    throw new Error(`Element #${id} not found`);
  }
  return element as T;
}

const startScreen = getElement<HTMLElement>('start-screen');
const gameScreen = getElement<HTMLElement>('game-screen');
const resultScreen = getElement<HTMLElement>('result-screen');
const roundText = getElement<HTMLElement>('round-text');
const scoreText = getElement<HTMLElement>('score-text');
const progressBar = getElement<HTMLElement>('progress-bar');
const raceText = getElement<HTMLElement>('race-text');
const hintList = getElement<HTMLUListElement>('hint-list');
const pointsText = getElement<HTMLElement>('points-text');
const feedback = getElement<HTMLElement>('feedback');
const feedbackText = getElement<HTMLElement>('feedback-text');
const finalScore = getElement<HTMLElement>('final-score');
const resultMessage = getElement<HTMLElement>('result-message');

export const startButton = getElement<HTMLButtonElement>('start-button');
export const hintButton = getElement<HTMLButtonElement>('hint-button');
export const answers = getElement<HTMLElement>('answers');
export const nextButton = getElement<HTMLButtonElement>('next-button');
export const restartButton = getElement<HTMLButtonElement>('restart-button');

export function showScreen(name: 'start' | 'game' | 'result'): void {
  startScreen.hidden = name !== 'start';
  gameScreen.hidden = name !== 'game';
  resultScreen.hidden = name !== 'result';
}

export function updateHintButton(game: Game): void {
  hintButton.disabled = !game.canOpenHint();
  if (game.hintsOpened >= MAX_HINTS) {
    hintButton.textContent = 'No more hints';
  } else {
    hintButton.textContent = `Reveal hint (${game.hintsOpened}/${MAX_HINTS})`;
  }
  pointsText.textContent = `Worth ${game.points} points`;
}

export function addHint(text: string): void {
  const item = document.createElement('li');
  item.className = 'hint';
  item.textContent = text;
  hintList.append(item);
}

export function showRound(game: Game): void {
  roundText.textContent = `Round ${game.roundNumber} / ${game.rounds.length}`;
  scoreText.textContent = `Score: ${game.score}`;
  progressBar.style.width = `${((game.roundNumber - 1) / game.rounds.length) * 100}%`;
  raceText.textContent = game.character.race;
  hintList.replaceChildren();
  answers.replaceChildren();
  feedback.hidden = true;
  hintButton.hidden = false;
  updateHintButton(game);

  game.options.forEach((option) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer-button';
    button.dataset.id = option.id;
    const name = document.createElement('span');
    name.className = 'answer-name';
    name.textContent = option.name;
    const image = document.createElement('img');
    image.className = 'answer-image';
    image.src = option.image;
    image.alt = '';
    image.addEventListener('error', () => image.remove());
    button.append(name, image);
    answers.append(button);
  });
}

export function showAnswerResult(game: Game, chosen: Character, earned: number): void {
  const correctName = game.character.name;
  const isCorrect = chosen.id === game.character.id;

  answers.querySelectorAll<HTMLButtonElement>('.answer-button').forEach((button) => {
    button.disabled = true;
    if (button.dataset.id === game.character.id) {
      button.classList.add('correct');
    } else if (button.dataset.id === chosen.id) {
      button.classList.add('wrong');
    }
  });

  scoreText.textContent = `Score: ${game.score}`;
  progressBar.style.width = `${(game.roundNumber / game.rounds.length) * 100}%`;
  hintButton.hidden = true;
  pointsText.textContent = '';

  feedback.className = isCorrect ? 'feedback feedback-correct' : 'feedback feedback-wrong';
  feedbackText.textContent = isCorrect
    ? `Correct! It's ${correctName}. +${earned} points`
    : `Not this time. It was ${correctName}.`;
  nextButton.textContent = game.isLastRound ? 'See results' : 'Next pony';
  feedback.hidden = false;
}

function getResultMessage(score: number): string {
  const part = score / MAX_SCORE;
  if (part >= 0.8) {
    return 'Friendship is magic, and so are you! Pony expert!';
  }
  if (part >= 0.5) {
    return 'Great job! You know your ponies well.';
  }
  if (part >= 0.25) {
    return 'Not bad! A few more episodes and you will be a pro.';
  }
  return 'Time for a Ponyville marathon. Try again!';
}

export function showFinalResult(score: number): void {
  finalScore.textContent = `${score} / ${MAX_SCORE}`;
  resultMessage.textContent = getResultMessage(score);
}