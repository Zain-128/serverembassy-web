const DEFAULT_API_URL = "https://beige-stinkbug-901950.hostingersite.com";

export function getApiUrl() {
  const url = process.env.NEXT_PUBLIC_API_URL?.trim();
  if (!url) return DEFAULT_API_URL;
  try {
    const parsed = new URL(url);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return url.replace(/\/$/, "");
    }
  } catch {
    // Ignore malformed NEXT_PUBLIC_API_URL and use live API fallback
  }
  return DEFAULT_API_URL;
}

export function storeApi(path: string) {
  return `${getApiUrl()}/api/store${path}`;
}

export function publicApi(path: string) {
  return `${getApiUrl()}/api${path}`;
}
