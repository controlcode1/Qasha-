# دليل نشر المشروع على Vercel

## الخطوات السريعة:

### 1. إنشاء حساب Vercel (إذا لم يكن لديك)

- اذهب إلى: https://vercel.com/signup
- سجل باستخدام حساب GitHub الخاص بك: `reasgremory638-png`

### 2. استيراد المشروع من GitHub

1. اذهب إلى: https://vercel.com/new
2. اختر **Import Git Repository**
3. ابحث عن repository: `reasgremory638-png/coffee`
4. اضغط **Import**

### 3. إضافة متغيرات البيئة (Environment Variables)

قبل النشر، يجب إضافة المتغيرات من ملف `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=<القيمة من ملف .env.local>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<القيمة من ملف .env.local>
```

**كيفية إضافتها:**

1. في صفحة الاستيراد، انزل لقسم **Environment Variables**
2. أضف كل متغير باسمه وقيمته
3. تأكد من حفظها

### 4. إعدادات المشروع

- **Framework Preset**: Next.js (سيتم اكتشافه تلقائياً)
- **Root Directory**: `./` (الافتراضي)
- **Build Command**: `npm run build` (الافتراضي)
- **Output Directory**: `.next` (الافتراضي)

### 5. النشر

1. اضغط **Deploy**
2. انتظر حتى ينتهي البناء (عادة 2-3 دقائق)
3. بعد الانتهاء، ستحصل على رابط مثل: `https://coffee-*.vercel.app`

## ملاحظات مهمة:

### ⚠️ ملف .env.local

- لا تنسى إضافة جميع متغيرات البيئة في لوحة تحكم Vercel
- هذه المتغيرات ضرورية لعمل Supabase

### 🔄 التحديثات التلقائية

- كل push جديد على branch `main` في GitHub سيؤدي لنشر تلقائي على Vercel
- يمكنك مراقبة حالة النشر من لوحة تحكم Vercel

### 🌐 الدومين المخصص (اختياري)

- يمكنك إضافة دومين خاص بك من إعدادات المشروع في Vercel
- اذهب لـ: Settings → Domains

## روابط مفيدة:

- لوحة تحكم Vercel: https://vercel.com/dashboard
- توثيق Next.js على Vercel: https://vercel.com/docs/frameworks/nextjs
- دعم Vercel: https://vercel.com/support

---

بعد النشر، سيكون المشروع متاحاً على الإنترنت مباشرةً! 🚀
