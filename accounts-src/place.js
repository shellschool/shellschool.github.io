// Where the account pages live. The demo build swaps this file for demo/place.js.
export const DEMO = false; export const to = (p) => p; export const certLink = (c) => `${location.origin}/verify/${c.no}/?id=${c.id}`;
