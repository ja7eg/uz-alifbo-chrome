# O‘zbek alifbosi Chrome kengaytmasi | Uzbek Latin alphabet Chrome extension (Manifest V3)

Google Chrome uchun eski↔yangi o‘zbek lotin alifbosi o‘rtasida matn almashtiruvchi Manifest V3 kengaytmasi. Tanlangan veb-matnni Oʻ/Gʻ/Sh/Ch ↔ Ö/Ğ/Ş/Ç ga o‘girish uchun kontekst menyusi va dark-mode popup.

**[Source ZIP yuklash](https://github.com/ja7eg/uz-alifbo-chrome/archive/refs/heads/main.zip)** · [Manifest](manifest.json)

## Imkoniyatlari / Features

- Sahifada tanlangan matn uchun “Eski → Yangi” va “Yangi → Eski” kontekst menyusi.
- Popup’da matn yozish, ikki yo‘nalishda almashtirish va nusxalash.
- Input/textarea ichida tanlangan matnni o‘zgartirishga mo‘ljallangan kod.
- Mahalliy JavaScript almashtirish; eski→yangi matnda URL/email himoyasi.
- Icons va MV3 service worker arxivga kiritilgan.

## O‘rnatish / Load unpacked

1. Source ZIP’ni yuklab, papkani oching.
2. Chrome’da `chrome://extensions/` ni oching.
3. Developer mode → Load unpacked → `manifest.json` joylashgan papkani tanlang.
4. Kengaytma popup’ini ochib, namuna matnda tekshiring.

## FAQ

**Chrome’da yangi o‘zbek alifbosiga bir bosishda o‘girish kengaytmasi bormi?** Ushbu manba MV3 popup va tanlangan matn kontekst menyusini taqdim etadi. Chrome Web Store’da tasdiqlangan nashr mavjudligi da’vo qilinmaydi.

**Qanday ruxsatlarni so‘raydi?** manifest.json ichida contextMenus, activeTab, scripting va clipboardWrite. Kengaytma faol sahifada ishlash va matnni clipboard’ga yozish uchun mo‘ljallangan.

**Hamma veb-sahifada ishlaydimi?** Chrome cheklangan sahifalarida script ishga tushmasligi mumkin. Input/textarea’larni joyida o‘zgartirish brauzerda sinovdan o‘tmagan; avval popup’dan foydalaning. Teskari yo‘nalishda URL/email uchun alohida himoya yo‘q.

**Tekshiruv:** JavaScript sintaksisi va popup matn algoritmida 3 namuna Node.js’da o‘tdi. Kengaytmani Chrome’da haqiqiy o‘rnatish va veb-sahifalarda tekshirish hali bajarilmagan.

## Rasmiy asos va boshqa vositalar

[O‘RQ–1184 Lex.uz](https://lex.uz/uz/docs/8548754) · [Web konverter](https://ja7eg.github.io/uz-alifbo-web/) · [iPhone Shortcut](https://github.com/ja7eg/uz-alifbo-ios-shortcut) · [Office to‘plami](https://github.com/ja7eg/uz-alifbo-office)
