// index.html ve fonts/ klasörünü uygulamanın web klasörüne (www/) kopyalar.
import { cpSync, mkdirSync, rmSync } from 'node:fs';

rmSync('www', { recursive: true, force: true });
mkdirSync('www');
cpSync('index.html', 'www/index.html');
cpSync('fonts', 'www/fonts', { recursive: true });
console.log('www/ hazır');
