# مازراتی پارچه سرا - Development Guide

## Project Overview

**Maserati Fabric Site** is a modern, responsive website for a Persian fabric business built with vanilla HTML, CSS, and JavaScript. The site showcases various fabric types including Maserati, cotton, linen, and polyester.

**Repository**: https://github.com/Alimirzayee-code/maserati-fabric-site.git

---

## 📂 Project Structure

```
maserati-fabric-site/
├── index.html              # Home page
├── products.html           # Product gallery with filtering
├── about.html              # About the business
├── contact.html            # Contact form & info
├── css/
│   └── style.css          # Main stylesheet (RTL-ready)
├── js/
│   └── script.js          # Interactive features
└── assets/                # Reserved for images/media
```

---

## 🎨 Design System

### Color Palette (CSS Variables)
```css
--maroon: #6b1623           /* Primary brand color */
--maroon-dark: #4a0e18      /* Dark variant */
--gold: #c9a24b             /* Accent color */
--gold-light: #e4c876       /* Light accent */
--cream: #faf6ee            /* Background */
--cream-deep: #f1e9d8       /* Deep background */
--dark: #171114             /* Footer bg */
--dark2: #241a1e            /* Header bg */
--text: #2a2020             /* Main text */
--muted: #7a6f6a            /* Secondary text */
```

### Typography
- **Font**: Vazirmatn (Google Fonts) - Persian-optimized sans-serif
- **Direction**: RTL (Right-to-Left) - Persian language support
- **Line Height**: 1.85 (for readability)

---

## 📄 Pages Overview

### 1. **index.html** (Home)
- Hero section with CTA buttons
- Features section (4-column grid: Quality, Variety, Price, Shipping)
- Call-to-action band
- Footer with contact info

### 2. **products.html** (Gallery)
- Filter buttons: All, Maserati, Cotton, Linen, Polyester
- Responsive gallery grid
- Lightbox functionality for image viewing
- Gallery caption overlays

### 3. **about.html** (About Us)
- About section with company story
- Two-column layout (image + text)
- Values list with checkmarks
- CTA to Instagram

### 4. **contact.html** (Contact)
- Contact information blocks (Phone, WhatsApp, Instagram, Hours)
- Demo contact form (frontend only)
- Form success message

---

## ⚙️ JavaScript Features

### 1. Mobile Menu Toggle
- Hamburger menu on screens < 760px
- Click navigation items to auto-close menu

### 2. Product Gallery Filtering
```javascript
// Filter buttons trigger showing/hiding gallery items
filter === 'all' ? show all : show by data-category
```

### 3. Lightbox Modal
- Click gallery items to open modal
- Close button or click background to close

### 4. Contact Form Handler
- Shows success message for 5 seconds
- Resets form after submission
- Note: Backend integration needed for actual email sending

### 5. Active Navigation Highlighting
- Automatically highlights current page link

---

## 🔧 Installation & Setup

### Getting Started

1. **Project is already cloned at**: `c:\Users\Ariyana-Soft\Desktop\pro ali\maserati-fabric-site`

2. **Start a local server**:
   
   **Option 1 - Python (Windows)**:
   ```bash
   cd "c:\Users\Ariyana-Soft\Desktop\pro ali\maserati-fabric-site"
   python -m http.server 8000
   ```
   
   **Option 2 - Node.js (npm)**:
   ```bash
   npx http-server
   ```
   
   **Option 3 - VS Code Live Server**:
   - Install Live Server extension
   - Right-click index.html → "Open with Live Server"

3. **Open in browser**: `http://localhost:8000`

---

## 📝 Git Workflow

### Common Commands
```bash
# Check status
git status

# View changes
git diff [filename]

# Stage changes
git add [filename]
git add .                # stage all

# Commit changes
git commit -m "describe your changes"

# Push to GitHub
git push origin main

# Pull latest changes
git pull origin main

# Create a new branch
git checkout -b feature/your-feature-name
```

---

## 🚀 Development Tasks

### Quick Wins
- [ ] Update phone numbers to real contact info
- [ ] Add more product images to gallery
- [ ] Customize hero background image
- [ ] Update footer copyright year
- [ ] Add more social media links

### Medium Tasks
- [ ] Connect contact form to backend service
- [ ] Add product pricing display
- [ ] Add testimonials section
- [ ] Create a blog section

### Advanced Tasks
- [ ] Set up backend API (Node.js/Express)
- [ ] Implement email notifications
- [ ] Add shopping cart functionality
- [ ] Deploy to hosting service

---

## 📱 Mobile Optimization

### Breakpoints
- **760px**: Mobile menu activation
- **860px**: Two-column layouts collapse to single
- Test on actual devices or browser DevTools (Ctrl+Shift+M)

---

## 🌐 External Resources

### Fonts
- Google Fonts: Vazirmatn
- Fallback: Tahoma, sans-serif

### Images
- Currently using Unsplash (free images)
- Replace with local images in `assets/` folder

### Current Contact Info
- **Instagram**: @zarnegar435
- **Phone**: 09136947731
- **WhatsApp**: 09136947731

---

**Last Updated**: December 14, 2026
**Status**: Ready for Development ✅
