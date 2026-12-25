# ALATEKKA ARM

![ALATEKKA ARM](alatekka-arm/og.jpg)

<div dir="rtl">

ذراع روبوت بخمسة محاور وقابض يتكيّف مع ما يمسكه، مصممة لتُطبع على طابعة ثلاثية الأبعاد منزلية. هذا المستودع فيه صفحة المشروع على موقع [على تكّة](https://alatekka.com).

**هذا تصميم ومحاكاة على الكمبيوتر. لم تُصنع الذراع في الواقع بعد.**

### في الصفحة

- خلفية ثلاثية الأبعاد حيّة: القطع متفرقة، ثم تتجمع، ثم تنقل الذراع مكعباً.
- ذراع يحرّكها الزائر من المتصفح، وتقف قبل أن تصطدم بالطاولة أو بنفسها.
- لقطات من الطباعة والتجميع والعمل، والمواصفات والحدود.

### التشغيل

يحتاج Node.js 18 أو أحدث، واتصالاً بالإنترنت لقراءة خط الموقع وتنسيقه:

</div>

```
node tools/preview.js
```

<div dir="rtl">

ثم افتح `http://127.0.0.1:8794`. ملفات الطباعة والتصميم غير منشورة هنا.

### حقوق النشر

© 2026 على تكّة. جميع الحقوق محفوظة. المستودع للاطلاع فقط، ولا يُسمح بالنسخ أو التعديل أو التوزيع أو التصنيع إلا بإذن مكتوب. التفاصيل في [LICENSE](LICENSE).

</div>

---

## English

A five-axis robot arm with an adaptive gripper, designed for a home 3D printer. This repository holds the project's page on [Alatekka](https://alatekka.com). **It is a design and a computer simulation. The arm has not been built yet.**

The page draws the arm live with plain WebGL2 and no libraries. It assembles itself in the background, and visitors can move each joint. The arm stops before it would hit the table or itself.

Run `node tools/preview.js` (Node.js 18 or later, with an internet connection) and open `http://127.0.0.1:8794`. Print and design files are not included.

© 2026 Alatekka. All rights reserved. This repository is for viewing only: see [LICENSE](LICENSE).
