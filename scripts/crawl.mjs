// 爬取本地预览站点，检查内部链接与资源是否 404。
const BASE = 'http://localhost:4321/zhongkao-physics-baodian/';
const seen = new Set();
const queue = [BASE];
const bad = [];

function toUrl(href) {
  try {
    return new URL(href, BASE).href;
  } catch {
    return null;
  }
}

async function crawl() {
  while (queue.length) {
    const url = queue.shift();
    if (!url || seen.has(url)) continue;
    if (!url.startsWith(BASE)) continue;
    seen.add(url);
    let res;
    try {
      res = await fetch(url);
    } catch (error) {
      bad.push(`${url} -> FETCH ERROR ${error.message}`);
      continue;
    }
    if (!res.ok) {
      bad.push(`${url} -> ${res.status}`);
      continue;
    }
    const type = res.headers.get('content-type') || '';
    if (!type.includes('text/html')) continue;
    const html = await res.text();
    const hrefs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
    for (const href of hrefs) {
      if (href.startsWith('#') || href.startsWith('data:') || href.startsWith('mailto:')) continue;
      const abs = toUrl(href);
      if (abs && !seen.has(abs)) queue.push(abs);
    }
  }
}

crawl().then(() => {
  console.log(`visited ${seen.size} urls`);
  if (bad.length) {
    console.log('BAD LINKS:');
    for (const item of bad) console.log('  ' + item);
    process.exit(1);
  }
  console.log('all links ok');
});
