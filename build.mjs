import { mkdir, readFile, writeFile } from 'node:fs/promises';
const origin = 'https://tajdid-c.com/';
const response = await fetch(origin, {
  headers: { 'user-agent': 'Mozilla/5.0 (compatible; TajdidMotionPreview/1.0)', accept: 'text/html' },
  redirect: 'follow'
});
if (!response.ok) throw new Error('Could not read public homepage: ' + response.status);
let html = await response.text();
if (!html.includes('مركز تجديد') || !/<\/body>/i.test(html)) throw new Error('Unexpected source homepage.');
const css = await readFile(new URL('./motion.css', import.meta.url), 'utf8');
const js = await readFile(new URL('./motion.js', import.meta.url), 'utf8');
html = html.replace(/<head([^>]*)>/i, '<head$1><base href="' + response.url + '">')
  .replace(/<\/body>/i, '<style id="tajdid-preview-motion">' + css + '</style><script id="tajdid-preview-motion-script">' + js + '</script></body>');
await mkdir('dist', { recursive: true });
await writeFile('dist/index.html', html, 'utf8');
await writeFile('dist/.nojekyll', '', 'utf8');
console.log('Built read-only animation preview from ' + response.url);
