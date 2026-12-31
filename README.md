# مول الخلعة — موقع قصص رعب بالدارجة المغربية

Next.js (App Router), Arabic RTL, dark cinematic design.

## إضافة قصة جديدة كل نهار
زيد عنصر جديد في أول مصفوفة `stories` في `src/lib/stories.ts` بنفس الشكل:
slug, title, excerpt, category (jinn | haunted-houses | true-stories | moroccan-horror),
date (YYYY-MM-DD), readMinutes, image (/images/...), youtube (اختياري), fictional, body (مصفوفة فقرات).
من بعد: commit + push، وVercel غادي ينشر بوحدو. Sitemap كيتولد تلقائيا من نفس الملف.

## النشر
1. ارفع المشروع لـ GitHub.
2. استوردو في Vercel (Next.js, root ./). ما كاين حتى متغيرات بيئة مطلوبة.
3. بدّل SITE_URL في src/lib/stories.ts للدومين الحقيقي ملي يتوفر.
4. Google Search Console: تحقق من الملكية وصيفط sitemap.xml.
5. AdSense: خاص دومين خاص + محتوى وزيارات. بلايص الإعلانات واجدين (AdSlot) وخاويين حتى تتم الموافقة.

## التشغيل محليا
npm install && npm run build && npm start
