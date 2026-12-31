/* «الجديد في عالم الذكاء الاصطناعي» — عنصر واحد كل يوم، الأحدث أولًا.
   لإضافة خبر اليوم: انسخ الكتلة اللي تحت، غيّر d (التاريخ YYYY-MM-DD) و ar و en، وحطها أول عنصر في المصفوفة.
   مفيش أي حاجة تانية تتعدل: لا الصفحة ولا التنسيق ولا app.js.
   الحقول: d التاريخ · ar.t العنوان · ar.b سطرين أو تلاتة موجهين لمين بيشتغل على أدوات الذكاء الاصطناعي
   · ar.l رابط المصدر (اختياري) · ar.lText نص الرابط (اختياري) · ونفس الشيء في en. */
window.NEWS = [
 {d:'2026-12-31',
  ar:{t:'Qwen-Image-3.5: تعديل صورة بـ١.٢ سنت، وPNG بخلفية شفافة من غير خطوة إزالة',
      b:'علي بابا نزّلت موديل واحد بيعمل توليد وتعديل مع بعض، والأرقام هي اللي تهمك لو بتطلع صور لشغلك: الصورة الخارجية 1K بـ0.012 دولار و2K بـ0.024، وكل صورة بتدخلها في الطلب بحساب 0.008. وبيطلع RGBA بخلفية شفافة حقيقية، يعني اللوجو والأيقونة وصورة المنتج بيخرجوا جاهزين وتشيل خطوة إزالة الخلفية من الشغل. وبيمسك لحد ١٠ صور مرجعية في الطلب الواحد ويفضل ثابت على نفس الصورة بعد أكتر من ١٠٠ لفة تعديل، فتقدر تكرر التعديل على الأصل بدل ما تعيد التوليد من الأول.',
      l:'https://www.alibabacloud.com/help/en/model-studio/qwen-image-3-5'},
  en:{t:'Qwen-Image-3.5: edits at a cent a picture, transparent PNGs with no cutout step',
      b:'Alibaba shipped one model that generates and edits, and the numbers are the part that matters if you produce images for work: $0.012 per 1K output image, $0.024 per 2K, and $0.008 for every image you send in. It returns RGBA with a real alpha channel, so logos, icons and product shots come out with a transparent background and the background-removal step drops out of your pipeline. It takes up to 10 reference images in one request and holds pixel-level consistency past 100 rounds of editing, so you can keep reworking the same asset instead of regenerating it from scratch.',
      l:'https://www.alibabacloud.com/help/en/model-studio/qwen-image-3-5'}},
 {d:'2026-12-28',
  ar:{t:'Layer AI تخفض أسعارها ٥٠٪ بشكل دائم', b:'الصفحة نفسها بتقول إن التخفيض دائم ومش عرض مؤقت: الباقات بقت 30 و60 و120 دولار شهريًا بدل 60 و120 و180، وأول شهر بنص السعر، وباقة الـ180 اتشالت. لو كنت بتحسب تكلفة إعلانات لعبة على السعر القديم، أعد الحساب قبل ما تجدد.', l:'https://www.layer.ai/pricing'},
  en:{t:'Layer AI cuts its prices by half, permanently', b:'Their own pricing page calls it a permanent change, not a promotion: plans are now $30, $60 and $120 a month instead of $60, $120 and $180, the first month is half price, and the $180 tier is gone. If you budgeted game ad creative at the old price, redo the number before you renew.', l:'https://www.layer.ai/pricing'}}
];
