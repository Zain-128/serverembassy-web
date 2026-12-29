#!/usr/bin/env node
// Submit the site's URLs to IndexNow (Bing, Yandex, Seznam, Naver...). Bing feeds
// Copilot and ChatGPT search, so this is how new/changed product pages reach them
// quickly instead of waiting for a crawl.
//
//   node scripts/indexnow-submit.mjs                 # every URL in the sitemaps
//   node scripts/indexnow-submit.mjs --dry-run       # count only, submit nothing
//   node scripts/indexnow-submit.mjs --urls a,b,c    # just these URLs
//
// The key is the file public/<key>.txt (its name and its content are the key).
// It must be live at https://powerlinedevices.com/<key>.txt before submitting.
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SITE = "https://powerlinedevices.com";
const HOST = "powerlinedevices.com";
const ENDPOINT = "https://api.indexnow.org/indexnow";
const BATCH = 10_000; // IndexNow maximum per request

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const urlsArg = args.includes("--urls") ? args[args.indexOf("--urls") + 1] : null;

const publicDir = join(dirname(fileURLToPath(import.meta.url)), "..", "public");
const keyFile = readdirSync(publicDir).find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
if (!keyFile) throw new Error("No IndexNow key file (32 hex chars + .txt) in public/");
const key = readFileSync(join(publicDir, keyFile), "utf8").trim();
const keyLocation = `${SITE}/${keyFile}`;

const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/&amp;/g, "&"));

async function get(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(60_000) });
  if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}`);
  return res.text();
}

async function main() {
  const live = await fetch(keyLocation).then((r) => (r.ok ? r.text() : "")).catch(() => "");
  if (live.trim() !== key) {
    throw new Error(`Key file is not live yet at ${keyLocation}. Deploy first, then run this again.`);
  }

  let urls;
  if (urlsArg) {
    urls = urlsArg.split(",").map((u) => u.trim()).filter(Boolean);
  } else {
    const children = locs(await get(`${SITE}/sitemap-index.xml`));
    urls = [];
    for (const child of children) {
      const found = locs(await get(child));
      console.log(`${child}: ${found.length} URLs`);
      urls.push(...found);
    }
  }
  urls = [...new Set(urls)].filter((u) => u.startsWith(`${SITE}/`));
  console.log(`Total: ${urls.length} URLs`);
  if (dryRun) return;

  for (let i = 0; i < urls.length; i += BATCH) {
    const urlList = urls.slice(i, i + BATCH);
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: HOST, key, keyLocation, urlList }),
    });
    // 200/202 = accepted. 403 = key not valid, 422 = URLs don't match the host, 429 = too many requests.
    console.log(`Batch ${i / BATCH + 1}: ${urlList.length} URLs -> HTTP ${res.status}`);
    if (![200, 202].includes(res.status)) {
      console.log(await res.text());
      process.exit(1);
    }
  }
  console.log("Done.");
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
