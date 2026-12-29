// Har bir sahifadagi va CSS'dagi mahalliy fayl va havolalar haqiqatan borligini tekshiradi.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const files = ['.', 'html-css', 'javascript']
  .flatMap((dir) => fs.readdirSync(path.join(root, dir), { recursive: dir !== '.' }).map((f) => path.join(root, dir, f)))
  .filter((f) => /\.(html|css)$/.test(f));

test('sahifalar topildi', () => assert.ok(files.length > 20));

for (const file of files) {
  test(path.relative(root, file), () => {
    const text = fs.readFileSync(file, 'utf8');
    const links = file.endsWith('.css')
      ? [...text.matchAll(/url\(["']?([^"')]+)/g)]
      : [...text.matchAll(/\s(?:href|src)="([^"]+)"/g)];
    for (const [, link] of links) {
      if (/^(https?:|mailto:|tel:|data:)/.test(link)) continue;
      if (link.startsWith('#')) {
        assert.ok(text.includes(`id="${link.slice(1)}"`), `${link} yo'q`);
        continue;
      }
      const target = path.resolve(path.dirname(file), decodeURIComponent(link.split(/[?#]/)[0]));
      // Windows katta-kichik harfni farqlamaydi, GitHub esa farqlaydi
      const found = fs.existsSync(path.dirname(target)) && fs.readdirSync(path.dirname(target)).includes(path.basename(target));
      assert.ok(found, `${link} topilmadi`);
    }
  });
}
