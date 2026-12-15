# 💬 Chatbot Widget Integration Guide

## ✅ What Was Added

A beautiful, animated chatbot widget is now on your website! Located in the bottom-left corner of every page.

---

## 📂 Files Modified

### 1. **HTML Files** (All 4 pages)
- `index.html` ✅
- `products.html` ✅
- `about.html` ✅
- `contact.html` ✅

Each now includes:
- Chatbot widget HTML structure
- Lottie animation CDN link
- Event handlers

### 2. **CSS File** (`css/style.css`)
Added ~180 lines for complete chatbot styling:
- Positioning (bottom-left, fixed)
- Animations (slideUp 400ms)
- Responsive design
- Color scheme (maroon & gold)
- Mobile adaptation (< 480px)

### 3. **JavaScript File** (`js/script.js`)
Added ~35 lines for interactivity:
- Toggle open/close
- Minimize functionality
- Lottie animation initialization
- Event listeners

### 4. **Animation File** (`assets/chatbot-animation.json`)
- Copied from Downloads folder
- 500x500px Lottie animation
- Loops continuously
- Shows chatbot greeting

---

## 🎯 Key Features

### Visual Components
1. **💬 Toggle Button** (60×60px circle)
   - Golden gradient background
   - Opens/closes chatbot
   - Bottom-left corner

2. **Chat Window** (380px wide)
   - Maroon/gold header
   - Animated chatbot (300px)
   - Persian messages
   - Action buttons

3. **Messages**
   - "سلام! 👋 من می‌تونم کمکتون کنم."
   - "درباره محصولات ما بیشتر بدانید یا سوالی دارید؟"

4. **Buttons**
   - "تماس با ما" → contact.html
   - "محصولات" → products.html

---

## 🎨 Design

### Colors
- Header: Maroon gradient
- Text: Gold (#c9a24b)
- Messages: Cream background
- Buttons: Maroon with gold text

### Responsive
- Desktop: 380px wide
- Mobile: Adapts to screen size
- Buttons scale down on small screens

---

## 🔧 How to Use

### View the Chatbot
1. Refresh Firefox (Ctrl+Shift+R)
2. Look for 💬 button bottom-left
3. Click to open chatbot
4. See animated greeting
5. Click "−" to close

### Test on All Pages
- Home ✅
- Products ✅
- About ✅
- Contact ✅

### Test on Mobile
- Resize to < 480px width
- Or test on actual phone
- Widget adapts automatically

---

## 🎓 Customization

### Change Messages
Edit in HTML files:
```html
<p>Your message here</p>
```

### Change Button Links
```html
<a href="your-page.html" class="chatbot-btn">Label</a>
```

### Change Colors
Edit `css/style.css`:
```css
.chatbot-header { background: #your-color; }
.chatbot-btn { background: #your-color; }
```

### Change Position
```css
.chatbot-widget {
  bottom: 20px;  /* vertical */
  left: 20px;    /* horizontal */
}
```

### Use Different Animation
1. Replace `assets/chatbot-animation.json`
2. Keep filename same (or update path in js/script.js)

---

## ⚙️ Technical Details

### Dependencies
- **Lottie Web v5.12.2** (CDN)
- **No npm packages needed**

### File Sizes
- Animation JSON: 127 KB
- CSS Added: ~6 KB
- JS Added: ~1.5 KB

### Browser Support
✅ Chrome, Firefox, Safari, Edge, Mobile browsers

---

## 📋 Deployment Checklist

- ✅ HTML updated (all pages)
- ✅ CSS styling added
- ✅ JavaScript functionality added
- ✅ Animation file in place
- ✅ CDN link included
- ✅ Responsive tested
- ✅ All links working
- ✅ Ready for production

---

## 🐛 Troubleshooting

**Animation not showing?**
- Verify `assets/chatbot-animation.json` exists
- Check CDN is accessible
- Hard refresh browser

**Button not clickable?**
- Check JavaScript enabled
- Clear browser cache
- Check browser console for errors

**Wrong position?**
- Edit `.chatbot-widget` in CSS
- Adjust `bottom` and `left` values

---

**Status**: ✅ **FULLY INTEGRATED AND READY!**

Refresh browser to see it in action!
