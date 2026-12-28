# دليل أدوات الذكاء الاصطناعي — AI tools directory

موقع عام يحصر أدوات الذكاء الاصطناعي ويصنّفها حسب الاستخدام الفعلي. كل بطاقة تعرض: ما تقدمه الأداة في سطر، وما تتيحه خطتها المجانية، وباقاتها بأسعارها، وتاريخ التحقق من السعر، ورابطًا يعمل.
A public directory of AI tools grouped by what they actually do. Every card carries the free tier, each paid plan at its real price, the date the price was checked, and a working link.

- **الموقع:** https://islamselim-ai.github.io/ai-tools/
- **النسخة الإنجليزية:** https://islamselim-ai.github.io/ai-tools/?lang=en

## الملفات

| ملف | وظيفته |
| --- | --- |
| `index.html` | الهيكل الثابت: الترويسة، والأقسام، ومربع البحث، والتذييل. |
| `data.js` | جميع البيانات: الأقسام (`CATS`)، والأدوات (`TOOLS`)، وروابط المواقع (`HOMES`)، وترتيب الأهمية (`RANK`). |
| `app.js` | العرض والترجمة والفلترة والتنقل بين الأقسام ولوحة التفاصيل. |
| `styles.css` | نظام التصميم المشترك مع موقعي الوظائف والأجهزة. |
| `tools.css` | تنسيق البطاقات والواجهة العلوية والفلترة. |
| `grid.css` | شبكة الأيقونات ولوحة التفاصيل والنسخة السفلية على الهاتف. |

## كيفية إضافة أداة

1. أضف عنصرًا جديدًا في `window.TOOLS` داخل `data.js` بهذا الشكل:

```js
{id:'tool-id',name:'Tool name',cat:'images',also:'فيديو',badge:'tier',
 what:['سطر عربي: ما تقدمه الأداة','One English line: what it does'],
 free:['ما تتيحه الخطة المجانية بدقة','What the free tier actually allows'],
 plans:[['Pro','20 دولارًا / شهر','$20/mo'],['Max','60 دولارًا / شهر','$60/mo']],
 note:['ملاحظة قصيرة (اختياري)','Short note (optional)'],
 url:'https://tool.com/pricing',chk:'2026-12-23'}
```

2. أضف رابط الموقع نفسه في `window.HOMES` تحت المعرّف ذاته.
3. أضف درجة الأهمية في `window.RANK` (5 = أساسي، 1 = ثانوي). الترتيب داخل كل قسم يبدأ بالأهم، ثم بالأقرب إلى المجانية.
4. القسم (`cat`) واحد من: `code, chat, search, content, images, video, present, edu, games, agents`.
5. الحالة (`badge`): `free` (مجاني بلا باقة مدفوعة) · `tier` (خطة مجانية بحدود) · `paid` (مدفوع فقط).
6. إذا خدمت الأداة قسمين، ضعها في قسم الاستخدام الأساسي واذكر الثاني في الحقل `also` بدل تكرارها.

## قاعدة الأسعار

- لا يُكتب سعر دون تاريخ: كل أداة تحمل `chk` بتاريخ التحقق، ويظهر التاريخ على البطاقة.
- يُنقل السعر كما هو من صفحة الأسعار الخاصة بالأداة، لا من مقال ولا من صفحة مقارنة.
- عند تغيّر السعر: تُحدَّث `plans` ويُحدَّث `chk` للأداة نفسها فقط.
- لمعرفة ما يحتاج مراجعة: تُرتَّب الأدوات بحسب أقدم `chk`.
- إذا تعذّرت قراءة السعر من الصفحة الرسمية: تُضاف الأداة بـ`noprice:true` و`plans` فارغة، وتُكتب ملاحظة صريحة بأن السعر لم يُقرأ. لا يُخترع سعر ولا تُحذف الأداة بصمت.

## النشر

الموقع منشور على GitHub Pages من الفرع `main` (الجذر). أي تعديل على `data.js` ينشر تلقائيًا في أقل من دقيقة. عند تغيير `app.js` أو ملفات التنسيق يُرفع رقم النسخة `?v=` في `index.html` لتجاوز ذاكرة المتصفح المؤقتة.

---

# دليل أدوات الذكاء الاصطناعي

**دليل أدوات الذكاء الاصطناعي مقسّم حسب الاستخدام: كود، دردشة، بحث، محتوى، صور، فيديو، عروض، تعليم، ألعاب، وكلاء — بأسعار كل باقة وتاريخ فحص كل سعر.**

AI tools directory grouped by use: code, chat, search, content, images, video, presentations, education, games, agents, with each plan's price and the date the price was checked.

## الرابط الحي / Live site

https://islamselim-ai.github.io/ai-tools/

## شكل المجلدات / Folder structure

```
├── css/
│   ├── grid.css
│   ├── styles.css
│   └── tools.css
├── images/
│   ├── apple-touch-icon.png
│   ├── favicon-16.png
│   ├── favicon-192.png
│   ├── favicon-32.png
│   └── favicon.svg
├── js/
│   ├── app.js
│   └── data.js
├── README.md
└── index.html
```

## قاعدة إضافة أي ملف جديد / Where a new file goes

| النوع / Type | المكان / Folder |
|---|---|
| الصفحة الرئيسية / Main page | `index.html` في جذر المستودع — لازم يفضل في الجذر عشان GitHub Pages يفتحه |
| صفحات HTML تانية / Other HTML pages | `html/` |
| ملفات التنسيق / Stylesheets | `css/` |
| ملفات JavaScript | `js/` (مكتبات خارجية في `js/vendor/`) |
| صور / Images | `images/` |
| فيديو / Videos | `videos/` |
| ملفات PDF ومستندات / Documents | `docs/` |
| خطوط / Fonts | `fonts/` |

> كل ملف جديد لازم يتحط في مجلده، وكل رابط في الصفحات يشاور على المسار الجديد.

> Every new file goes in its folder, and every reference in the pages must point at the new path.


## ملاحظات / Notes

بيانات الأدوات والأسعار في `js/data.js`، والواجهة في `js/app.js`.
