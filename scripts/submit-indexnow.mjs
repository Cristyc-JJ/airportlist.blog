/**
 * IndexNow submission helper for airportlist.blog
 * Usage (after live deployment only): node scripts/submit-indexnow.mjs [url1 url2 ...]
 * If no URLs are passed, reads URLs from dist/sitemap-0.xml.
 */
import fs from 'node:fs';
import path from 'node:path';

const HOST = 'airportlist.blog';
const KEY = '068a3263ae3a4d58a72f2391ebfba2fd';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

function extractUrlsFromSitemap(sitemapPath) {
  if (!fs.existsSync(sitemapPath)) return [];
  const xml = fs.readFileSync(sitemapPath, 'utf-8');
  return [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
}

const rawArgs = process.argv.slice(2);
const shouldSubmit = rawArgs.includes('--submit') || process.env.INDEXNOW_SUBMIT === '1';
const args = rawArgs.filter((arg) => arg !== '--submit');
const urlList =
  args.length > 0
    ? args
    : extractUrlsFromSitemap(path.resolve(process.cwd(), 'dist/sitemap-0.xml'));

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

console.log(`Prepared IndexNow payload for ${urlList.length} URL(s).`);
console.log(`Key location: ${KEY_LOCATION}`);

if (!shouldSubmit) {
  console.log('To submit after production deploy, pass --submit flag.');
} else {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });
  console.log('IndexNow response:', res.status, await res.text());
}
