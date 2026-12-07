// Tell Bing and other IndexNow search engines that pages changed. Run after a deploy is live:
//   node scripts/indexnow.mjs
// The key is public by design (it is served at /<key>.txt). Protocol: https://www.indexnow.org/documentation
const host = "dewatacafe.com"
const key = "35ec3a1774cabe80c9a3709319f1f418"

const xml = async (url) => (await fetch(url)).text()
const locs = (text) => [...text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])

const index = await xml(`https://${host}/sitemap-index.xml`)
const urlList = (await Promise.all(locs(index).map(async (s) => locs(await xml(s))))).flat()
const served = (await xml(`https://${host}/${key}.txt`)).trim()
if (served !== key) throw new Error("Key file is not live yet: deploy first")

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, urlList }),
})
console.log(`IndexNow: ${urlList.length} URLs sent, HTTP ${res.status} ${res.statusText}`)
if (!res.ok) process.exit(1)
