// index.html, sarkilar.json, fonts/ ve img/ klasörlerini uygulamanın web klasörüne (www/) kopyalar.
import { cpSync, mkdirSync, rmSync } from 'node:fs';

rmSync('www', { recursive: true, force: true });
mkdirSync('www');
cpSync('index.html', 'www/index.html');
cpSync('sarkilar.json', 'www/sarkilar.json');
cpSync('img', 'www/img', { recursive: true });
cpSync('fonts', 'www/fonts', { recursive: true });
console.log('www/ hazır');
