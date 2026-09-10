import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = process.cwd();
const site = 'https://maithom.vn';
const today = new Date().toISOString().slice(0, 10);
const hubs = new Set([
  'blog/camkey-english.html',
  'blog/chuan-bi-vao-lop-1.html',
  'blog/chuan-bi-vao-lop-6.html',
  'blog/goc-cha-me.html',
  'blog/hoc-sinh-tieu-hoc.html',
  'blog/nlp-giao-duc.html',
  'blog/nuoi-day-tich-cuc.html',
  'blog/tieng-anh-5-6-tuoi.html',
]);

const files = execFileSync('git', ['ls-files', '*.html'], { encoding: 'utf8' })
  .split(/\r?\n/)
  .filter(Boolean)
  .map((file) => file.replaceAll('\\', '/'));

const indexable = files.filter((file) => !file.startsWith('downloads/') && file !== 'cam-on.html');

function textFrom(html, regex, fallback = '') {
  const match = html.match(regex);
  return (match?.[1] ?? fallback).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
}

function attr(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function absoluteUrl(file) {
  if (file === 'index.html') return `${site}/`;
  return `${site}/${file}`;
}

function absoluteAsset(file, src) {
  if (!src || /^(https?:)?\/\//i.test(src)) return src || `${site}/assets/avatar-mai-thom.png`;
  const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(file), src));
  return `${site}/${resolved.replace(/^\.\//, '')}`;
}

function pageType(file) {
  if (file === 'blog.html' || hubs.has(file)) return 'CollectionPage';
  if (file.startsWith('blog/')) return 'BlogPosting';
  return 'WebPage';
}

function seoBlock(file, html) {
  const title = textFrom(html, /<title>([\s\S]*?)<\/title>/i, 'Mai Thơm');
  const description = textFrom(html, /<meta\s+name=["']description["']\s+content=["']([\s\S]*?)["']\s*\/?>/i,
    textFrom(html, /<h1[^>]*>([\s\S]*?)<\/h1>/i, title));
  const firstImage = html.match(/<img[^>]+src=["']([^"']+)["']/i)?.[1];
  const url = absoluteUrl(file);
  const image = absoluteAsset(file, firstImage);
  const type = pageType(file);
  const ogType = type === 'BlogPosting' ? 'article' : 'website';
  const schema = {
    '@context': 'https://schema.org',
    '@type': type,
    name: title,
    headline: title,
    description,
    url,
    inLanguage: 'vi-VN',
    image,
    author: { '@type': 'Person', name: 'Mai Thị Thơm', url: `${site}/gioi-thieu.html` },
    publisher: { '@type': 'Organization', name: 'Camkey English', url: site },
  };
  if (type === 'BlogPosting') schema.dateModified = today;

  return `<!-- SEO START -->
<link rel="canonical" href="${attr(url)}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
<meta property="og:locale" content="vi_VN">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="Mai Thơm - Truyền cảm hứng giáo dục hạnh phúc">
<meta property="og:title" content="${attr(title)}">
<meta property="og:description" content="${attr(description)}">
<meta property="og:url" content="${attr(url)}">
<meta property="og:image" content="${attr(image)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${attr(title)}">
<meta name="twitter:description" content="${attr(description)}">
<meta name="twitter:image" content="${attr(image)}">
<script type="application/ld+json">${JSON.stringify(schema)}</script>
<!-- SEO END -->`;
}

const groups = [...hubs].map((hub) => {
  const prefix = hub.replace(/^blog\//, '').replace(/\.html$/, '');
  return { hub, prefix, articles: indexable.filter((file) => file.startsWith(`blog/${prefix}-`) && file.endsWith('.html')) };
});

function relatedBlock(file) {
  const group = groups.find(({ articles }) => articles.includes(file));
  if (!group) return '';
  const position = group.articles.indexOf(file);
  const others = group.articles.filter((item) => item !== file);
  const related = Array.from({ length: Math.min(3, others.length) }, (_, index) => others[(position + index) % others.length]);
  const links = related.map((item) => {
    const relatedHtml = fs.readFileSync(path.join(root, item), 'utf8');
    const title = textFrom(relatedHtml, /<h1[^>]*>([\s\S]*?)<\/h1>/i,
      textFrom(relatedHtml, /<title>([\s\S]*?)<\/title>/i));
    return `        <li><a href="${path.posix.basename(item)}">${title}</a></li>`;
  }).join('\n');
  return `
      <!-- RELATED POSTS START -->
      <aside aria-label="Bài viết liên quan" style="margin-top:40px; padding:24px; background:var(--cream); border-radius:16px;">
        <h2 style="margin-top:0;">Bài viết liên quan</h2>
        <ul style="margin-bottom:18px;">
${links}
        </ul>
        <a class="btn btn-outline" href="${path.posix.basename(group.hub)}">Xem toàn bộ chuyên mục</a>
      </aside>
      <!-- RELATED POSTS END -->
`;
}

for (const file of indexable) {
  const fullPath = path.join(root, file);
  let html = fs.readFileSync(fullPath, 'utf8');
  html = html.replace(/\n?<!-- SEO START -->[\s\S]*?<!-- SEO END -->\n?/g, '\n');
  html = html.replace(/\n?\s*<!-- RELATED POSTS START -->[\s\S]*?<!-- RELATED POSTS END -->\s*\n?/g, '\n');
  html = html.replace(/<\/head>/i, `${seoBlock(file, html)}\n</head>`);
  if (pageType(file) === 'BlogPosting' && /<\/article>/i.test(html)) {
    html = html.replace(/<\/article>/i, `${relatedBlock(file)}    </article>`);
  }
  html = html.replace(/[ \t]+$/gm, '');
  fs.writeFileSync(fullPath, html, 'utf8');
}

const priorities = new Map([
  ['index.html', '1.0'],
  ['blog.html', '0.9'],
  ['tai-nguyen.html', '0.9'],
  ['ebook.html', '0.8'],
  ['video.html', '0.8'],
]);

const sitemapEntries = indexable.map((file) => {
  const priority = priorities.get(file) ?? (file.startsWith('blog/') ? (hubs.has(file) ? '0.8' : '0.7') : '0.6');
  const frequency = file.startsWith('blog/') || file === 'blog.html' ? 'weekly' : 'monthly';
  return `  <url>\n    <loc>${absoluteUrl(file)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${frequency}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
}).join('\n');

fs.writeFileSync(path.join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries}
</urlset>
`, 'utf8');

fs.writeFileSync(path.join(root, 'robots.txt'), `User-agent: *
Allow: /

Disallow: /cam-on.html

Sitemap: ${site}/sitemap.xml
`, 'utf8');

console.log(`Optimized ${indexable.length} indexable pages; added ${groups.reduce((sum, group) => sum + group.articles.length, 0)} related-post blocks.`);
