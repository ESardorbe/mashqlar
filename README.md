# Mashqlar

Dasturlashni o'rganish paytida qilgan ilk ishlarim, 2024-2025. Har biri alohida repo edi, tuzatib, shu yerga yig'dim.

Saytlarni ko'rish uchun `index.html` ni brauzerda oching.

## HTML va CSS

| Loyiha | Nima haqida | Eski repo |
|---|---|---|
| [Semantik sahifa](html-css/semantik-sahifa) | header, main, section va footer teglari | `Sardor` |
| [CSS asoslari](html-css/css-asoslari) | Umumiy uslubli uch sahifa | `css` |
| [Grid va flex](html-css/grid-va-flex) | Ikki ustun, menyu va tarkibga o'tish havolasi | `css-` |
| [Uch sahifali sayt](html-css/uch-sahifali-sayt) | Bosh sahifa, biz haqimizda va galereya | `index` |
| [Media so'rovlar](html-css/media-sorovlar) | Ekran eniga qarab 1, 2 yoki 3 ustun | `dizayn` |
| [Yakuniy loyiha](html-css/yakuniy-loyiha) | Grid, qorong'i rejim, kamaytirilgan harakat | `final` |

## JavaScript

| Loyiha | Nima haqida | Eski repo |
|---|---|---|
| [Talabalar ro'yxati](javascript/talabalar-royxati) | Ism bo'yicha qidirish | `41-23` |
| [Rasm ko'rish](javascript/rasm-korish) | Hodisalar bilan ishlash, 1-variant | `JS1` |
| [Fotogalereya](javascript/fotogalereya) | Sichqoncha va klaviatura bilan | `JS2` |
| [Little Lemon](javascript/little-lemon) | Restoran sahifasi va yog'adigan limonlar | `limon` |
| [Tub sonlar](javascript/tub-sonlar) | RSA uchun matematika, Node'da ishlaydi | `kiber_test` |

## Server va sahifa

| Loyiha | Nima haqida | Eski repo |
|---|---|---|
| [Birinchi serverim](fullstack/birinchi-server) | Express server va React sahifa | `myFirstServer` |

## Tekshirish

```bash
node --test tests/links.test.js javascript/tub-sonlar/tub.test.js
cd fullstack/birinchi-server/server && npm ci && npm test
cd fullstack/birinchi-server/frontend && npm ci && npm run lint && npm run build
```

Bu tekshiruvlar har o'zgarishda GitHub Actions'da ham ishlaydi.
