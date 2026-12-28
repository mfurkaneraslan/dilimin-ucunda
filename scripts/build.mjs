// index.html'i uygulamanın web klasörüne (www/) hazırlar.
// Google Fonts yerine yazı tipini uygulamanın içine koyar: uygulama internetsiz çalışır.
import { mkdirSync, readFileSync, writeFileSync, cpSync, rmSync } from 'node:fs';

const FONT = '@fontsource/rubik';
const WEIGHTS = [500, 700, 900];

rmSync('www', { recursive: true, force: true });
mkdirSync('www/fonts', { recursive: true });
cpSync(`node_modules/${FONT}/files`, 'www/fonts/files', { recursive: true });
writeFileSync('www/fonts/fonts.css', WEIGHTS.map((w) => readFileSync(`node_modules/${FONT}/${w}.css`, 'utf8')).join('\n'));

const once = (text, re, to) => {
  if (!re.test(text)) throw new Error(`index.html içinde bulunamadı: ${re}`);
  return text.replace(re, to);
};
let html = readFileSync('index.html', 'utf8');
html = once(html, /<link rel="preconnect"[^>]*>\n?/, '');
html = once(html, /<link href="https:\/\/fonts\.googleapis\.com[^>]*>/, '<link href="fonts/fonts.css" rel="stylesheet">');
writeFileSync('www/index.html', html);
console.log('www/ hazır');
