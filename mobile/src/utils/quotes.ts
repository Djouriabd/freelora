const QUOTES = [
  'Every emotion deserves understanding.',
  'Small steps still move you forward.',
  'You can begin again at any moment.',
  'Rest is part of the work.',
  'Feelings are visitors. Let them come and go.',
  'Your pace is a good pace.',
  'Noticing how you feel is already progress.',
  'Be as kind to yourself as you are to a friend.',
  'One breath, one thing, one moment.',
];

/** The same quote all day, a new one tomorrow. */
export function quoteOfTheDay(date: Date) {
  const day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000);
  return QUOTES[day % QUOTES.length];
}
