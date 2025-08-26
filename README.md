# CourseFlix AI - منصة الكورسات المجانية

منصة متقدمة لتقديم كورسات مجانية عالية الجودة في مجالات الذكاء الاصطناعي والتسويق والبرمجة.

## 🌟 الميزات الرئيسية

### للمستخدمين
- **كورسات مجانية**: وصول مجاني لكورسات بريمية
- **فلتر متقدم**: بحث وفلترة حسب الفئة والصعوبة والمدة
- **تسجيل دخول**: عبر Google أو البريد الإلكتروني
- **تصميم متجاوب**: يعمل بشكل مثالي على جميع الأجهزة
- **واجهة عربية**: دعم كامل للغة العربية RTL

### للإدارة
- **لوحة تحكم شاملة**: إدارة الكورسات والفئات
- **إدارة CPA**: روابط التحقق وإعدادات الحماية
- **إدارة الإعلانات**: مواضع الإعلانات والتحكم بها
- **الإحصائيات**: متابعة الأداء والتحليلات

## 🚀 التقنيات المستخدمة

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend**: Firebase (Authentication, Firestore, Hosting)
- **Styling**: Modern CSS Grid & Flexbox
- **Icons**: Font Awesome
- **Fonts**: Cairo (Arabic), Inter (English)

## 📁 هيكل المشروع

```
├── public/                 # ملفات النشر
│   ├── index.html         # الصفحة الرئيسية
│   ├── courses.html       # صفحة الكورسات
│   ├── login.html         # صفحة تسجيل الدخول
│   ├── admin.html         # لوحة التحكم
│   ├── styles.css         # تصميمات الموقع الرئيسي
│   ├── script.js          # وظائف الموقع الرئيسي
│   ├── courses-script.js  # وظائف صفحة الكورسات
│   ├── auth.js           # وظائف المصادقة
│   ├── admin-script.js   # وظائف لوحة التحكم
│   ├── admin-styles.css  # تصميمات لوحة التحكم
│   ├── firebase-config.js # إعدادات Firebase
│   └── favicon.svg       # أيقونة الموقع
├── firebase.json          # إعدادات Firebase
├── firestore.rules       # قواعد أمان Firestore
├── firestore.indexes.json # فهارس Firestore
└── README.md             # توثيق المشروع
```

## 🔧 إعداد المشروع

### 1. متطلبات النظام
- Node.js (إصدار 14 أو أحدث)
- Firebase CLI
- Git

### 2. تثبيت Firebase CLI
```bash
npm install -g firebase-tools
```

### 3. تسجيل الدخول لـ Firebase
```bash
firebase login
```

### 4. إعداد المشروع
```bash
# استنساخ المشروع
git clone <repository-url>
cd courseflix-ai

# ربط بمشروع Firebase
firebase use courseflix-ai-5b804
```

### 5. نشر المشروع
```bash
# نشر الموقع
firebase deploy --only hosting

# نشر قواعد البيانات
firebase deploy --only firestore
```

## 🔑 بيانات تسجيل الدخول

### المدير (Admin)
- **اسم المستخدم**: admin
- **كلمة المرور**: admin123

### Firebase Configuration
- **Project ID**: courseflix-ai-5b804
- **Auth Domain**: courseflix-ai-5b804.firebaseapp.com
- **Hosting URL**: https://courseflix-ai-5b804.web.app

## 🛡️ نظام الحماية

### CPA Protection
- حماية من تجاهل التحقق البشري
- منع استخدام أدوات المطورين
- تتبع محاولات التجاهل
- حظر المستخدمين المخالفين

### أمان البيانات
- قواعد Firestore محكمة
- مصادقة المستخدمين مطلوبة
- تشفير البيانات الحساسة

## 📊 الفئات المتاحة

1. **الذكاء الاصطناعي** - AI & Machine Learning
2. **التسويق الرقمي** - Digital Marketing
3. **البرمجة والتطوير** - Development
4. **التصميم** - Design
5. **الأعمال وريادة الأعمال** - Business
6. **علم البيانات** - Data Science

## 🎯 كيفية الاستخدام

### للزوار
1. زيارة الموقع الرئيسي
2. تصفح الكورسات المتاحة
3. النقر على "استكشف جميع الكورسات"
4. استخدام الفلاتر للبحث
5. إكمال التحقق البشري للوصول للكورس

### للمديرين
1. الدخول لـ `/admin.html`
2. تسجيل الدخول بالبيانات المذكورة أعلاه
3. إدارة الكورسات والفئات
4. تحديث روابط CPA
5. متابعة الإحصائيات

## 🔄 التحديثات الأخيرة

### النسخة 2.0
- ✅ صفحة كورسات منفصلة مع فلتر متقدم
- ✅ إدارة الفئات في لوحة التحكم
- ✅ تحسينات الاستجابة للمس
- ✅ أيقونة الموقع (favicon)
- ✅ تحسينات UI/UX شاملة

## 📞 الدعم

لأي استفسارات أو مشاكل، يرجى التواصل عبر:
- **البريد الإلكتروني**: admin@courseflix-ai.com
- **الموقع الرئيسي**: https://courseflix-ai-5b804.web.app

## 📝 الترخيص

هذا المشروع محفوظ الحقوق © 2024 CourseFlix AI. جميع الحقوق محفوظة.

---

**CourseFlix AI** - تعلم بلا حدود، كورسات بلا تكلفة! 🚀