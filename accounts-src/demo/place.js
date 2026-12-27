export const DEMO = true; export const to = (p) => (p === '/login/' || p === '/signup/' ? '/demo/' : '/demo' + p); export const certLink = (c) => `${location.origin}/demo/verify/?id=${c.id}`;
