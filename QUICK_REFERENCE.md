# 🔧 Quick Reference - Find & Replace Guide

Use this guide to quickly find and update all business information in your website.

---

## 📱 Contact Information - Find & Replace

### Phone Number
- **Current**: `8088980347`
- **Where to find**: `index.html` (3 places)
  - Header: Line ~30 (Sticky nav)
  - Contact Section: Line ~600
  - Footer: Line ~720
- **How to replace**:
  1. Open `index.html` in your editor
  2. Press `Ctrl+H` (Find & Replace)
  3. Find: `8088980347`
  4. Replace: YOUR PHONE NUMBER
  5. Click "Replace All"

### WhatsApp Number (with Country Code)
- **Current**: `918088980347`
- **Where to find**: `index.html` (Contact section, ~line 625)
- **How to replace**:
  1. Open `index.html`
  2. Press `Ctrl+H`
  3. Find: `918088980347`
  4. Replace: YOUR_COUNTRY_CODE + YOUR_PHONE (no +, no spaces)
  5. Example: `919876543210` for +91 98765 43210

### Email Address
- **Current**: `info@mrwashwala.com`
- **Where to find**: `index.html` (2 places)
  - Contact Section: Line ~635
  - Footer: Line ~750
- **How to replace**:
  1. Open `index.html`
  2. Press `Ctrl+H`
  3. Find: `info@mrwashwala.com`
  4. Replace: YOUR EMAIL ADDRESS
  5. Click "Replace All"

### Business Address
- **Current**: `Mr. WashWala, 12, Vani Vilas Layout, Stage 2, Vijaynagar, Mysuru, Karnataka 570017`
- **Where to find**: `index.html` (2 places)
  - Contact Section: Line ~655
  - Footer: Line ~775
- **How to replace**:
  1. Find the address text above
  2. Replace with YOUR FULL ADDRESS

---

## 🎨 Logo & Images

### Logo Location
- **Path**: `assets/images/logo.png`
- **Requirements**:
  - Format: PNG
  - Background: Transparent
  - Size: 400x400px or 200x200px
  - File size: < 500KB
- **How to add**:
  1. Create/export your logo as PNG
  2. Rename to: `logo.png`
  3. Save to: `assets/images/` folder
  4. Done! It auto-displays in header & footer

---

## 🎯 Services & Pricing

### Location in HTML
- **File**: `index.html`
- **Section**: Services Section (lines 180-280)
- **How to edit**:

#### Change Existing Service:
```html
<!-- Find this for each service -->
<div class="service-card">
    <h3>Service Name</h3>
    <p class="service-price">₹XX<span>/unit</span></p>
    <button class="btn-service" onclick="addToCart('Service Name', XX, 'unit')">Add to Cart</button>
</div>

<!-- Update:
    - Service Name
    - Price amount (₹XX)
    - Price unit (/kg, /item, /set, /pair)
    - onclick function with same values
-->
```

#### Add New Service:
1. Copy one service card
2. Paste after last service
3. Update name, price, unit, and onclick function

#### Remove Service:
1. Find the service card
2. Delete the entire `<div class="service-card">...</div>` block

---

## 💬 Why Choose Us Section

### Location
- **File**: `index.html`
- **Section**: Why Choose Us (lines 350-390)

### Current Points:
1. ⚡ Fast Pickup & Delivery
2. ✨ Premium Quality
3. 💰 Affordable Pricing
4. 👥 Experienced Team
5. 📱 Easy Online Booking

### How to Change:
```html
<div class="why-card">
    <div class="why-icon">⚡</div>  <!-- Change emoji here -->
    <h3>Your Title</h3>             <!-- Change title -->
    <p>Your description</p>         <!-- Change description -->
</div>
```

---

## ⭐ Testimonials

### Location
- **File**: `index.html`
- **Section**: Testimonials (lines 470-530)

### How to Replace:
```html
<div class="testimonial-card">
    <div class="stars">★★★★★</div>
    <p class="testimonial-text">"Your real customer quote"</p>
    <div class="testimonial-author">
        <h4>Customer Full Name</h4>
        <p>Verified Customer</p>
    </div>
</div>
```

---

## 🗺️ Google Maps Embed

### Location
- **File**: `index.html`
- **Section**: Contact Section (line ~650)

### How to Update:
1. Go to: Google Maps
2. Search your business location
3. Right-click → Share → Embed a map
4. Copy the entire `<iframe>` code
5. Find this in `index.html`:
   ```html
   <iframe src="https://www.google.com/maps/embed?pb=..." ... ></iframe>
   ```
6. Replace the entire iframe with your new one
7. Keep the width, height, and styling same

---

## 📧 Footer Content

### Location
- **File**: `index.html`
- **Section**: Footer (lines 700-800)

### What to Update:
1. **Instagram Link**: Search `mr.washwala` → Replace with your handle
2. **About Us Text**: Current text: "We are the BEST and THE FASTEST laundry service provider IN THE CITY"
3. **Address**: Update full address
4. **Hours**: Change from "Open everyday" if different
5. **Services List**: Update if you added/removed services
6. **Copyright Year**: Update to current year

---

## 🎨 Colors (Optional)

### Location
- **File**: `styles.css`
- **Lines**: 1-20 (CSS Variables)

### Current Colors:
```css
--primary-color: #27187E;      /* Purple */
--primary-light: #F7F7FF;      /* Light white */
```

### How to Change:
1. Open `styles.css`
2. Find `:root {` section
3. Update color values
4. All colors automatically update throughout site

### Preset Colors:
- Blue: `#0066CC`
- Green: `#10A944`
- Red: `#DC2626`
- Pink: `#EC4899`

---

## 🔤 Hero Section Text

### Location
- **File**: `index.html`
- **Lines**: 160-170

### Current Text:
- **Title**: "Fresh Clothes Delivered to Your Doorsteps" (APPROVED)
- **Subtitle**: "Fast, Premium Laundry and Dry Cleaning at Your Doorstep" (APPROVED)

### How to Change (if needed):
```html
<h1 class="hero-title">Your new title here</h1>
<p class="hero-subtitle">Your new subtitle here</p>
```

---

## 📍 Business Information Summary

### All Key Information Locations:

| Info | Current Value | File Location |
|------|---------------|---------------|
| Phone | 8088980347 | index.html (3x) |
| WhatsApp | 918088980347 | index.html |
| Email | info@mrwashwala.com | index.html (2x) |
| Address | 12, Vani Vilas Layout... | index.html (2x) |
| Instagram | mr.washwala | index.html |
| Hours | Open everyday | index.html |
| Coverage | Full Mysuru City | index.html |

---

## 🔍 How to Find Things Quickly

### In VS Code:
1. Press `Ctrl+F` to open Find
2. Type what you're looking for
3. Results show with line numbers
4. Click results to jump to line

### For Multiple Changes:
1. Press `Ctrl+H` to open Find & Replace
2. Type find value
3. Type replace value
4. Click "Replace All" or replace one by one

### Common Searches:
- Find "8088980347" → All phone numbers
- Find "info@mrwashwala.com" → All emails
- Find "mr.washwala" → Instagram links
- Find "service-card" → All services
- Find "testimonial" → All testimonials

---

## 📱 Key File Locations

```
Your Website Folder (washwala102/)
│
├── index.html          ← Main file (90% of changes here)
├── styles.css          ← Colors & design
├── script.js           ← Functions & animations
├── README.md           ← Documentation
│
└── assets/
    └── images/
        └── logo.png    ← Your logo goes here
```

---

## ✅ Testing After Changes

After making any changes:

1. **Save the file** (`Ctrl+S`)
2. **Refresh browser** (`Ctrl+Shift+R` or `Cmd+Shift+R`)
3. **Check if changes appear**
4. **Test on mobile** (Use browser dev tools)

### If Something Breaks:
1. Open browser console (`F12` → Console tab)
2. Look for red error messages
3. Go back and check your edits
4. Undo with `Ctrl+Z`

---

## 🎯 Most Common Edits (First Week)

### Week 1 Tasks:
- [ ] Update phone number (3 places)
- [ ] Update email (2 places)
- [ ] Upload logo
- [ ] Update address (2 places)
- [ ] Update Google Maps
- [ ] Change testimonials to real ones
- [ ] Update Instagram URL

**Time needed**: 30 minutes

### Week 2 Tasks:
- [ ] Add customer photos
- [ ] Get more testimonials
- [ ] Optimize logo
- [ ] Deploy to live URL
- [ ] Test on real devices
- [ ] Promote on social media

---

## 💡 Pro Tips

1. **Always backup** before making large changes
   - Copy entire folder
   - Save backup online

2. **Edit one thing at a time**
   - Make one change
   - Test
   - Then make next change

3. **Use comments in code**
   - Add notes for future changes
   - Example: `<!-- Updated logo on Jan 15 -->`

4. **Keep original backups**
   - Never delete old versions
   - Helps if you need to revert

5. **Test on phone**
   - Always check mobile view
   - Use browser dev tools (F12)
   - Device toolbar: Ctrl+Shift+M

---

## 🆘 Getting Help

### Common Issues & Fixes:

**Logo not showing?**
- Check path: `assets/images/logo.png`
- Check file format: must be PNG
- Check file exists in folder

**Colors not changing?**
- Hard refresh: `Ctrl+Shift+R`
- Make sure you edited `:root {` section
- Check for typos in color codes

**Website looks broken?**
- Open developer tools: `F12`
- Check Console tab for errors
- Redo last change or reload

**Phone/Email not updating?**
- Use Find & Replace (`Ctrl+H`)
- Make sure to replace ALL occurrences
- Refresh browser hard: `Ctrl+Shift+R`

---

## 📞 Quick Contact Updates Checklist

Run through this before deploying:

- [ ] Phone: ___________________
- [ ] WhatsApp: ___________________
- [ ] Email: ___________________
- [ ] Address: ___________________
- [ ] Instagram: ___________________
- [ ] Hours: ___________________
- [ ] Logo: Uploaded ✓

---

**You're all set! Make your edits and let your business shine! 🌟**
