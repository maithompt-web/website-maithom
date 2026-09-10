import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = process.cwd();
const files = execFileSync('git', ['ls-files', '*.html'], { encoding: 'utf8' })
  .split(/\r?\n/).filter(Boolean).map((file) => file.replaceAll('\\', '/'));
const indexable = files.filter((file) => !file.startsWith('downloads/') && file !== 'cam-on.html');
const articleFiles = indexable.filter((file) => file.startsWith('blog/') && /<article\b/i.test(fs.readFileSync(path.join(root, file), 'utf8')));
const issues = [];

for (const file of indexable) {
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  const checks = [
    ['title', /<title>[^<]+<\/title>/i],
    ['description', /<meta\s+name=["']description["']/i],
    ['canonical', /<link\s+rel=["']canonical["']/i],
    ['robots', /<meta\s+name=["']robots["']/i],
    ['Open Graph title', /property=["']og:title["']/i],
    ['JSON-LD', /application\/ld\+json/i],
    ['H1', /<h1\b/i],
  ];
  for (const [label, regex] of checks) if (!regex.test(html)) issues.push(`${file}: missing ${label}`);

  for (const match of html.matchAll(/href=["']([^"'#?]+)(?:[?#][^"']*)?["']/gi)) {
    const href = match[1];
    if (/^(?:https?:|mailto:|tel:|javascript:|\/\/)/i.test(href) || href.startsWith('/')) continue;
    const target = path.resolve(path.dirname(path.join(root, file)), href);
    if (!fs.existsSync(target)) issues.push(`${file}: broken internal link -> ${href}`);
  }
}

for (const file of articleFiles) {
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  if (!/RELATED POSTS START/.test(html)) issues.push(`${file}: missing related articles`);
}

const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (sitemapUrls.length !== indexable.length) issues.push(`sitemap URL count ${sitemapUrls.length}, expected ${indexable.length}`);

console.log(JSON.stringify({
  indexablePages: indexable.length,
  blogPages: indexable.filter((file) => file.startsWith('blog/')).length,
  articlePages: articleFiles.length,
  sitemapUrls: sitemapUrls.length,
  issues,
}, null, 2));

if (issues.length) process.exitCode = 1;
