# حل سريع لخطأ النشر على Vercel

## المشكلة:

```
Error: supabaseUrl is required.
```

## السبب:

لم يتم إضافة متغيرات البيئة في Vercel

## الحل (3 خطوات):

### الخطوة 1: اذهب لإعدادات المشروع

1. افتح: https://vercel.com/dashboard
2. اختر مشروع `coffee`
3. اضغط على **Settings** (في الأعلى)
4. من القائمة الجانبية، اختر **Environment Variables**

### الخطوة 2: أضف المتغيرات التالية

أضف المتغيرين التاليين بالضبط:

**المتغير الأول:**

- **Key (الاسم):** `NEXT_PUBLIC_SUPABASE_URL`
- **Value (القيمة):** `https://cjaekkuzpahwchojzfxj.supabase.co`
- **Environment:** اختر **Production**, **Preview**, و **Development** (الثلاثة)

**المتغير الثاني:**

- **Key (الاسم):** `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- **Value (القيمة):** `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNqYWVra3V6cGFod2Nob2p6ZnhqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk1MDE4ODUsImV4cCI6MjA4NTA3Nzg4NX0.pcR9Qs_dp-bKorG01mhJFhgPrmzG79FY0DFdqvfWutU`
- **Environment:** اختر **Production**, **Preview**, و **Development** (الثلاثة)

### الخطوة 3: أعد النشر

1. ارجع لتبويب **Deployments**
2. اضغط على **Redeploy** للنشر الأخير الذي فشل
3. أو اضغط على النقاط الثلاث (...) → **Redeploy**

---

## بدلاً من ذلك: نشر جديد من GitHub

يمكنك أيضاً عمل أي تغيير صغير على المشروع و push على GitHub، سيتم النشر تلقائياً مع المتغيرات الجديدة.

---

بعد إضافة المتغيرات وإعادة النشر، سيعمل المشروع بنجاح! ✅
