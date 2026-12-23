export function productOrigin(name: 'MANAGER_URL' | 'STOREFRONT_URL' | 'CUSTOMER_APP_URL'): URL | null {
  const value = process.env[name];
  if (!value) return null;
  try {
    const url = new URL(value);
    const local = ['localhost', '127.0.0.1'].includes(url.hostname);
    if (url.username || url.password || url.search || url.hash || url.pathname !== '/') return null;
    if (url.protocol !== 'https:' && !(process.env.NODE_ENV !== 'production' && local && url.protocol === 'http:')) return null;
    return url;
  } catch { return null; }
}
