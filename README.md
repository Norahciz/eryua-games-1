# eryua-games-1

مخزن اختصاصی بازی‌های آنلاین مینی‌اپ تلگرام **اریوآ (V27+)**.

## ۱. راه‌اندازی روی گیت‌هاب پیجز (۱ دقیقه)
1. یک مخزن Public به نام `eryua-games-1` در اکانت گیت‌هاب `Norahciz` بساز.
2. فایل‌های داخل این بسته (`index.html`, `games.json`, `.nojekyll`, `sdk/eryua-game-sdk.js`, `README.md`) را در شاخه `main` آپلود کن.
3. از مسیر **Settings → Pages** گزینه `Deploy from a branch` و شاخه `main` / `/ (root)` را انتخاب و ذخیره کن.
4. آدرس زنده مخزن شما: `https://norahciz.github.io/eryua-games-1/games.json`

## ۲. اتصال هر بازی ساخته‌شده در چت دیگر (۶۰ ثانیه)
1. فایل `index.html` بازی را در مسیر `games/<slug>/index.html` قرار بده.
2. این یک خط را قبل از `</body>` داخل بازی اضافه کن:
   `<script src="../../sdk/eryua-game-sdk.js"></script>`
3. در پایان هر مسابقه، نتیجه را به رده‌بندی اریوآ بفرست:
   ```js
   window.eryuaReportResult({
     gameId: 'my-game-slug',
     category: 'duel',
     won: true,
     eloDelta: 18,
     score: 1450,
     wisdomDelta: 0,
     powerDelta: 220,
     xp: 55,
     fighterId: 'fang-yuan'
   });
   ```
4. ورودی بازی را در `games.json` با `"status": "live"` اضافه کن — بلافاصله در تب مینی‌گیم اریوآ ظاهر می‌شود!
