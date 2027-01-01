/**
 * Main Street: every door, in the order it stands on the street.
 * To add a door, add a line here and its window display in street-art.ts.
 * `wall`, `board`, `letters` and `awning` are colour token names from look.css.
 * `rise` is how far the roof sits below the top of the drawing (smaller is taller).
 * `words` is what picking the door writes in the box. Keep it how an owner would say it.
 */
export type Wall = 'clay' | 'stone' | 'leaf' | 'gold' | 'blue' | 'red';
export interface Door {
  id: string;
  sign: string;
  wall: Wall;
  rise: number;
  board: string;
  letters: string;
  awning: string;
  words: string;
}

export const street: Door[] = [
  { id: 'bakery', sign: 'BAKERY', wall: 'clay', rise: 22, board: 'paper', letters: 'brick', awning: 'brick',
    words: 'I run a bakery. Custom cakes and fresh bread. Orders need three days’ notice.' },
  { id: 'lawyer', sign: 'LAW OFFICE', wall: 'stone', rise: 0, board: 'blue-deep', letters: 'paper', awning: 'blue',
    words: 'I run a small law office. Family law and estate planning. People should be able to ask for a consultation.' },
  { id: 'creator', sign: 'CREATOR', wall: 'leaf', rise: 12, board: 'paper', letters: 'leaf-deep', awning: 'clay',
    words: 'I’m a creator. I make videos about fixing up old houses. Show who I am, my videos, how to work with me, and my links.' },
  { id: 'salon', sign: 'SALON', wall: 'gold', rise: 34, board: 'ink', letters: 'sun', awning: 'ink',
    words: 'I own a hair salon with four stylists. Show our work and link to our booking page.' },
  { id: 'plumber', sign: 'PLUMBER', wall: 'blue', rise: 14, board: 'paper', letters: 'blue-deep', awning: 'gold',
    words: 'I’m a plumber. Mostly water heaters and leaks, and I answer the phone 24/7.' },
  { id: 'other', sign: 'YOUR PLACE', wall: 'red', rise: 36, board: 'paper', letters: 'brick', awning: 'ink',
    words: 'I run a ' },
  { id: 'photo', sign: 'PHOTOGRAPHER', wall: 'stone', rise: 6, board: 'brick', letters: 'paper', awning: 'brick',
    words: 'I’m a photographer. Weddings, families and headshots. Let the pictures do the talking.' },
  { id: 'cpa', sign: 'CPA', wall: 'leaf', rise: 26, board: 'paper', letters: 'leaf-deep', awning: 'sun',
    words: 'I’m a CPA. Tax returns and bookkeeping for small businesses. List the deadlines.' },
  { id: 'vet', sign: 'VET', wall: 'clay', rise: 12, board: 'ink', letters: 'paper', awning: 'blue',
    words: 'We’re a small animal clinic. New patients welcome, and tell people what to do in an emergency.' },
  { id: 'electrician', sign: 'ELECTRICIAN', wall: 'gold', rise: 34, board: 'ink', letters: 'sun', awning: 'ink',
    words: 'I’m an electrician. Panel upgrades and car chargers. Put my license details up front.' },
  { id: 'gym', sign: 'GYM', wall: 'blue', rise: 4, board: 'paper', letters: 'blue-deep', awning: 'brick',
    words: 'I run a small gym. Classes, prices, and a free first visit.' },
  { id: 'consultant', sign: 'CONSULTANT', wall: 'stone', rise: 24, board: 'brick', letters: 'paper', awning: 'ink',
    words: 'I’m a consultant and I work from home. I help companies hire better. Get people to book a call.' },
  { id: 'charity', sign: 'CHARITY', wall: 'leaf', rise: 10, board: 'paper', letters: 'leaf-deep', awning: 'brick',
    words: 'We’re a food pantry. Show our hours, how to get help, and how to volunteer or give.' },
];
