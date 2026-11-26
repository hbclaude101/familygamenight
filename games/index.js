import fill from './fill.js';
import fakeout from './fakeout.js';
import poll from './poll.js';
import oddone from './oddone.js';
import quiz from './quiz.js';
import slides from './slides.js';

export const GAME_LIST = [fill, poll, fakeout, oddone, quiz, slides];
export const GAMES = Object.fromEntries(GAME_LIST.map((g) => [g.id, g]));
