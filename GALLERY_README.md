# 🖼️ راهنمای گالری تصاویر

## ✅ تغییرات انجام شده

### 📁 فایل‌های جدید اضافه شده:
1. **gallery.html** - صفحه گالری تصاویر
2. **css/gallery.css** - استایل‌های اختصاصی گالری  
3. **js/gallery.js** - جاوااسکریپت گالری
4. **images/gallery/** - پوشه حاوی 13 تصویر

### 🔄 فایل‌های به‌روزرسانی شده:
- index.html
- products.html
- about.html
- contact.html

همه صفحات به‌روزرسانی شده و لینک "گالری" به منوی ناوبری اضافه شده است.

## 🚀 نحوه آپلود به GitHub

### مرحله 1: باز کردن Terminal در VS Code

1. VS Code را باز کنید
2. فولدر `maserati-fabric-site` را باز کنید
3. ترمینال را باز کنید (Ctrl + `)

### مرحله 2: کامیت تغییرات

در ترمینال دستورات زیر را وارد کنید:

```bash
git add .
git commit -m "Add gallery page with 13 images"
git push origin main
```

یا اگر branch شما master است:

```bash
git add .
git commit -m "Add gallery page with 13 images"
git push origin master
```

### مرحله 3: بررسی آنلاین

بعد از چند دقیقه، وب‌سایت شما به‌روز می‌شود:
```
https://alimirzayee-code.github.io/maserati-fabric-site/gallery.html
```

## 📋 دستورات کامل (کپی کنید):

```bash
# انتقال به پوشه پروژه
cd "C:\Users\Ariyana-Soft\Desktop\pro ali\maserati-fabric-site"

# بررسی وضعیت
git status

# اضافه کردن تمام فایل‌ها
git add .

# کامیت
git commit -m "✨ Add beautiful gallery page with 13 images and lightbox feature"

# پوش به GitHub
git push origin main
```

## 🎨 ویژگی‌های گالری اضافه شده:

✅ **13 تصویر** - تمام عکس‌های شما در `images/gallery/`  
✅ **Lightbox پیشرفته** - کلیک روی عکس برای بزرگنمایی  
✅ **کنترل کیبورد** - فلش چپ/راست برای حرکت، ESC برای بستن  
✅ **طراحی یکپارچه** - هماهنگ با استایل سایت مازراتی  
✅ **انیمیشن‌های زیبا** - Hover effects و transitions  
✅ **ریسپانسیو** - سازگار با موبایل و تبلت  
✅ **شمارش تصاویر** - نمایش "1 از 13"  
✅ **Navigation** - دکمه‌های قبلی/بعدی  

## 🔧 عیب‌یابی

### اگر تصاویر نمایش داده نمی‌شوند:
1. مطمئن شوید پوشه `images/gallery/` و تصاویر آپلود شده‌اند
2. بررسی کنید که git تصاویر را track می‌کند:
   ```bash
   git status
   ```
3. اگر تصاویر در لیست نیستند:
   ```bash
   git add images/gallery/*
   git commit -m "Add gallery images"
   git push
   ```

### اگر GitHub push کار نمی‌کند:
```bash
# بررسی remote
git remote -v

# اگر remote تنظیم نشده بود:
git remote add origin https://github.com/alimirzayee-code/maserati-fabric-site.git

# سپس دوباره push کنید
git push -u origin main
```

### اگر authentication لازم است:
از GitHub Personal Access Token استفاده کنید:
1. Settings > Developer settings > Personal access tokens
2. Generate new token
3. Select repo permissions
4. از token به جای password استفاده کنید

## 📱 تست محلی

قبل از آپلود، می‌توانید در سیستم خود تست کنید:

1. **روش 1**: Double-click روی `gallery.html`
2. **روش 2**: در VS Code، Live Server را نصب کنید و سایت را اجرا کنید
3. **روش 3**: 
   ```bash
   python -m http.server 8000
   # سپس http://localhost:8000/gallery.html را باز کنید
   ```

## 📊 آمار پروژه

- **تعداد فایل‌های جدید**: 4 فایل
- **تعداد تصاویر**: 13 عکس  
- **حجم تصاویر**: ~6.3 MB
- **خطوط کد اضافه شده**: ~350 خط

## 🎉 تمام!

گالری شما آماده است! فقط کافیست به GitHub push کنید.

برای هرگونه مشکل، بررسی کنید:
- ✅ تمام فایل‌ها commit شده‌اند
- ✅ push به GitHub موفق بوده
- ✅ GitHub Pages فعال است
- ✅ چند دقیقه صبر کنید تا سایت به‌روز شود

---
**تاریخ**: 2026/12/15  
**نسخه**: 1.0
