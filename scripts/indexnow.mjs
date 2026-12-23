// Tells Bing and the other IndexNow search engines to recrawl the site.
// The deploy workflow runs it after every upload. It must run after, never before:
// the engines fetch the pages and the key file from the live site.
//
//   node scripts/indexnow.mjs             send every page in the live sitemap
//   node scripts/indexnow.mjs --dry-run   only print the list
const SITE = "https://cernezan.com";
const KEY = "4c22d1a4f6a22b9de34186257e1d59fb"; // same as public/<key>.txt
const keyLocation = `${SITE}/${KEY}.txt`;

async function get(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${url} answered ${res.status}`);
    return res.text();
}

const sitemap = await get(`${SITE}/sitemap-0.xml`);
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urlList.length) throw new Error("No pages found in the sitemap");
console.log(urlList.join("\n"));

if (process.argv.includes("--dry-run")) {
    console.log(`\n${urlList.length} pages, nothing sent.`);
    process.exit(0);
}

if ((await get(keyLocation)).trim() !== KEY) throw new Error(`${keyLocation} does not contain the key`);

const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation, urlList }),
});
// 200 and 202 both mean accepted. 403: the key was not accepted. 422: a URL is not on this host.
console.log(`\n${urlList.length} pages sent, IndexNow answered ${res.status}.`);
if (!res.ok) process.exit(1);
