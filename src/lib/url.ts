export const withBase = (path: string): string => {
  const base = import.meta.env.BASE_URL;
  const stripped = path.replace(/^\//, '');
  return `${base}${base.endsWith('/') ? '' : '/'}${stripped}`;
};
