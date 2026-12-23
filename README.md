# دليل أدوات الذكاء الاصطناعي — AI tools directory

موقع عام بيحصر أدوات الـAI ويصنّفها حسب الاستخدام الفعلي، وكل كارت فيه المجاني والباقات بأسعارها وتاريخ فحص كل سعر.
A public directory of AI tools grouped by what they actually do. Every card carries the free tier, each paid plan at its real price, the date the price was checked, and a working link.

- **Live:** https://islamselim-ai.github.io/ai-tools/
- **English:** https://islamselim-ai.github.io/ai-tools/?lang=en

## الملفات / Files

| ملف | وظيفته |
| --- | --- |
| `index.html` | الهيكل الثابت: الهيدر، التابات، مربع البحث، الفوتر. |
| `data.js` | **كل البيانات هنا.** الأقسام (`CATS`)، الأدوات (`TOOLS`)، ولينكات المواقع (`HOMES`). |
| `app.js` | العرض والترجمة والفلترة والتوجيه بين الأقسام. |
| `styles.css` | نظام التصميم المشترك مع مواقع الوظايف واللابتوبات (نفس الألوان والخطوط). |
| `tools.css` | كروت الأدوات والهيرو والفلتر. |

## إزاي تضيف أداة

1. افتح `data.js` وزوّد عنصر جديد في `window.TOOLS` بنفس الشكل:

```js
{id:'tool-id',name:'Tool name',cat:'images',also:'فيديو',badge:'tier',
 what:['سطر عربي: بتعمل إيه','One English line: what it does'],
 free:['المجاني بيسمح بإيه بالظبط','What the free tier actually allows'],
 plans:[['Pro','20 دولار / شهر','$20/mo'],['Max','60 دولار / شهر','$60/mo']],
 note:['ملاحظة قصيرة (اختياري)','Short note (optional)'],
 url:'https://tool.com/pricing',chk:'2026-12-23'}
```

2. زوّد لينك الموقع نفسه في `window.HOMES` تحت نفس `id`.
3. `cat` لازم يكون واحد من: `code, chat, search, content, images, video, present, edu, games, agents`.
4. `badge`: `free` (مجاني بدون باقة مدفوعة) · `tier` (فيه مجاني بحدود) · `paid` (مدفوع بس).

## قاعدة الأسعار

- **مفيش سعر من غير تاريخ.** كل أداة ليها `chk` بتاريخ الفحص، والتاريخ ده بيظهر على الكارت.
- السعر بيتكتب زي ما هو على صفحة الأداة نفسها، مش من مقال أو مقارنة.
- لما السعر يتغير: عدّل `plans` وحدّث `chk` لنفس الأداة بس.
- لما تحب تعرف إيه اللي محتاج مراجعة: رتّب الأدوات بـ`chk` الأقدم.

## النشر

الموقع على GitHub Pages من فرع `main` (root). أي تعديل على `data.js` وpush على `main` بينشر لوحده في أقل من دقيقة.
