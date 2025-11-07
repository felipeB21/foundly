import { JSDOM } from "jsdom";

export async function fetchFavicon(url: string): Promise<string | null> {
  try {
    if (!/^https?:\/\//i.test(url)) {
      url = "https://" + url;
    }

    const res = await fetch(url);
    const html = await res.text();

    const dom = new JSDOM(html);
    const document = dom.window.document;

    const icon =
      document.querySelector("link[rel='icon']") ||
      document.querySelector("link[rel='shortcut icon']");

    let faviconUrl = icon?.getAttribute("href") || "/favicon.ico";

    if (faviconUrl && !faviconUrl.startsWith("http")) {
      const baseUrl = new URL(url).origin;
      faviconUrl = new URL(faviconUrl, baseUrl).href;
    }

    return faviconUrl;
  } catch (err) {
    console.error("Error fetching favicon:", err);
    return null;
  }
}
