# ⚡ Quick Start Guide

## Project: مازراتی پارچه سرا (Maserati Fabric Site)

### 🎯 What This Project Is
A modern, responsive website for a Persian fabric business with:
- RTL (Right-to-Left) support for Farsi language
- Product gallery with filtering
- Contact form
- Fully responsive design
- Beautiful maroon & gold color scheme

---

## 🚀 Start Developing (3 Steps)

### Step 1: Open Terminal
```bash
cd "c:\Users\Ariyana-Soft\Desktop\pro ali\maserati-fabric-site"
```

### Step 2: Start Local Server
Choose ONE of these:
```bash
# Option A: Python
python -m http.server 8000

# Option B: Node.js
npx http-server

# Option C: VS Code (Install Live Server extension first, then right-click index.html)
```

### Step 3: Open Browser
```
http://localhost:8000
```

Done! 🎉

---

## 📁 File Structure Quick Reference

```
📦 maserati-fabric-site/
 ├─ index.html          → Home page
 ├─ products.html       → Product gallery
 ├─ about.html          → About company
 ├─ contact.html        → Contact & form
 ├─ css/style.css       → All styling (1 file!)
 ├─ js/script.js        → All JavaScript (1 file!)
 └─ assets/             → Images folder (empty, add here)
```

---

## 🎨 Key Files to Edit

| File | Purpose | Key Content |
|------|---------|-------------|
| `css/style.css` | All styling & layout | Colors, fonts, responsive design |
| `js/script.js` | Interactive features | Menu toggle, gallery filter, lightbox |
| `index.html` | Home page | Hero, features, CTA |
| `products.html` | Gallery | Products with filters |
| `about.html` | About page | Company info, values |
| `contact.html` | Contact page | Contact form, info blocks |

---

## 🎨 Main Colors (Edit in CSS)

```css
:root {
  --maroon: #6b1623;        /* Primary (Buttons, headers) */
  --gold: #c9a24b;          /* Accent (Highlights) */
  --cream: #faf6ee;         /* Background */
  --dark: #171114;          /* Footer */
}
```

---

## 🔧 Common Tasks

### Add a New Page
1. Create `newpage.html` in root
2. Copy structure from `index.html`
3. Add link in navigation (all 4 HTML files)
4. Update active class in footer

### Add Product Image
1. Save image to `assets/` folder
2. Add to `products.html` gallery:
```html
<div class="gallery-item" data-category="maserati">
  <img src="assets/image.jpg" alt="description">
  <div class="gallery-caption">Product Name</div>
</div>
```

### Update Contact Info
Search & replace in ALL files:
- `09136947731` → Your phone
- `@zarnegar435` → Your Instagram
- `zarnegar435` → Your handle

### Make Mobile Menu Work
Already done! Toggle at `< 760px` width. Edit in `js/script.js` lines 2-8.

---

## 🌐 Git Commands Cheat Sheet

```bash
# See what changed
git status

# Save your work
git add .
git commit -m "describe what you changed"

# Upload to GitHub
git push origin main

# Download latest changes
git pull origin main

# See history
git log --oneline
```

---

## ✅ Development Checklist

- [ ] Set up local server
- [ ] Open in browser
- [ ] Update contact information
- [ ] Add real product images
- [ ] Test on mobile (DevTools: Ctrl+Shift+M)
- [ ] Test all navigation links
- [ ] Test contact form
- [ ] Commit changes: `git add . && git commit -m "initial setup"`
- [ ] Push to GitHub: `git push origin main`

---

## 🔗 Important Links

- **Repository**: https://github.com/Alimirzayee-code/maserati-fabric-site
- **Font**: https://fonts.google.com/specimen/Vazirmatn
- **Images**: https://unsplash.com (free stock images)
- **Icons**: Using Unicode emojis (🧵 📷 📞)

---

## 📱 Testing URLs

After starting server, test these:
- Home: http://localhost:8000/
- Products: http://localhost:8000/products.html
- About: http://localhost:8000/about.html
- Contact: http://localhost:8000/contact.html

---

## 💡 Pro Tips

1. **Live Reload**: Use VS Code Live Server for auto-refresh
2. **Mobile Testing**: Chrome DevTools (F12) → Toggle Device Toolbar
3. **Git Branches**: Create feature branches: `git checkout -b feature/name`
4. **Comments**: Add comments in code explaining complex logic
5. **Incremental Changes**: Make small commits, don't do huge changes at once

---

## ❓ Troubleshooting

| Problem | Solution |
|---------|----------|
| Images not loading | Check URL/file path, use relative paths |
| Mobile menu doesn't work | Check screen width < 760px, see `js/script.js` |
| Form won't submit | Backend needed, see `contact.html` comment |
| RTL text breaking | Use `direction: rtl` in CSS |
| Fonts not loading | Check Google Fonts connection |

---

## 🎓 Next Steps

1. ✅ Read this file (you're here!)
2. → Start local server
3. → Explore the website in browser
4. → Make a small change (e.g., update phone number)
5. → Test on mobile
6. → Commit to GitHub
7. → Check Progress! 🚀

---

**Happy Coding! 💻**
