import { Game } from './game';
import {
  addHint,
  answers,
  hintButton,
  nextButton,
  restartButton,
  showAnswerResult,
  showFinalResult,
  showRound,
  showScreen,
  startButton,
  updateHintButton,
} from './ui';

let game: Game | null = null;

startButton.addEventListener('click', () => {
  game = new Game();
  showScreen('game');
  showRound(game);
});

hintButton.addEventListener('click', () => {
  if (!game) {
    return;
  }
  const hint = game.openHint();
  if (hint) {
    addHint(hint);
  }
  updateHintButton(game);
});

answers.addEventListener('click', (event) => {
  if (!game || game.answered) {
    return;
  }
  const button = (event.target as HTMLElement).closest<HTMLButtonElement>('.answer-button');
  if (!button) {
    return;
  }
  const chosen = game.options.find((option) => option.id === button.dataset.id);
  if (!chosen) {
    return;
  }
  const earned = game.checkAnswer(chosen);
  showAnswerResult(game, chosen, earned);
});

nextButton.addEventListener('click', () => {
  if (!game) {
    return;
  }
  if (game.isLastRound) {
    showFinalResult(game.score);
    showScreen('result');
    return;
  }
  game.nextRound();
  showRound(game);
});

restartButton.addEventListener('click', () => {
  showScreen('start');
});
