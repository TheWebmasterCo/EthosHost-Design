/**
 * Main Street: every door, in the order it stands on the street. Phones show about two at first.
 * To add a door, add a line here and draw its building in street-art.ts under the same id.
 * `words` is what picking the door writes in the box. Keep it how an owner would say it.
 */
export interface Door {
  id: string;
  sign: string;
  words: string;
}

export const street: Door[] = [
  { id: 'bakery', sign: 'BAKERY',
    words: 'I run a bakery. Custom cakes and fresh bread. Orders need three days’ notice.' },
  { id: 'charity', sign: 'CHARITY',
    words: 'We’re a food pantry. Show our hours, how to get help, and how to volunteer or give.' },
  { id: 'lawyer', sign: 'LAW OFFICE',
    words: 'I run a small law office. Family law and estate planning. People should be able to ask for a consultation.' },
  { id: 'creator', sign: 'CREATOR',
    words: 'I’m a creator. I make videos about fixing up old houses. Show who I am, my videos, how to work with me, and my links.' },
  { id: 'salon', sign: 'SALON',
    words: 'I own a hair salon with four stylists. Show our work and link to our booking page.' },
  { id: 'plumber', sign: 'PLUMBER',
    words: 'I’m a plumber. Mostly water heaters and leaks, and I answer the phone 24/7.' },
  { id: 'other', sign: 'YOUR PLACE',
    words: 'I run a ' },
  { id: 'photo', sign: 'PHOTOGRAPHER',
    words: 'I’m a photographer. Weddings, families and headshots. Let the pictures do the talking.' },
  { id: 'cpa', sign: 'CPA',
    words: 'I’m a CPA. Tax returns and bookkeeping for small businesses. List the deadlines.' },
  { id: 'vet', sign: 'VET',
    words: 'We’re a small animal clinic. New patients welcome, and tell people what to do in an emergency.' },
  { id: 'electrician', sign: 'ELECTRICIAN',
    words: 'I’m an electrician. Panel upgrades and car chargers. Put my license details up front.' },
  { id: 'gym', sign: 'GYM',
    words: 'I run a small gym. Classes, prices, and a free first visit.' },
  { id: 'consultant', sign: 'CONSULTANT',
    words: 'I’m a consultant and I work from home. I help companies hire better. Get people to book a call.' },
];
