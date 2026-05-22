# Mr. WashWala - Premium Laundry Service Website

Welcome to your professional laundry service website! This is a fully responsive, feature-rich website built with HTML, CSS, JavaScript, Three.js, and GSAP.

## 🎯 Features

✅ **Fully Responsive Design** - Mobile, Tablet, and Desktop optimized
✅ **Premium Hero Section** - 3D animated background using Three.js
✅ **Smooth Scroll Animations** - GSAP-powered smooth scrolling effects
✅ **Service Management** - Dynamic service cards with icons
✅ **Shopping Cart** - Full cart functionality with quantity control
✅ **Booking System** - Complete checkout and order booking
✅ **Order Tracking** - Real-time order tracking (localStorage based)
✅ **Testimonials** - Customer reviews section
✅ **Contact Integration** - WhatsApp, Email, Phone, Maps
✅ **Sticky Navigation** - Easy navigation bar
✅ **Loading Animation** - Professional loading spinner
✅ **Scroll Progress Bar** - Visual scroll indicator
✅ **Mobile Optimized** - Fast loading on 3G/4G networks

## 📁 Project Structure

```
washwala102/
├── index.html          # Main HTML file
├── styles.css          # Complete styling (responsive)
├── script.js           # JavaScript functionality
├── README.md           # This file
├── assets/
│   ├── images/
│   │   └── logo.png    # Your business logo (add here)
│   └── icons/          # Icon assets (optional)
└── .gitignore          # Git ignore file (optional)
```

## 🚀 Quick Start

### 1. Add Your Logo
Place your business logo (PNG with transparent background) in:
```
assets/images/logo.png
```
The logo will automatically display in the header and footer.

### 2. Add Your Email Address
Update the email in:
- `index.html` - Footer contact section
- Change `info@mrwashwala.com` to your actual email

### 3. Customize Business Information
All business information is in `index.html`:
- **Business Name**: "Mr. WashWala" - Change in nav logo and footer
- **Phone Number**: "8088980347" - Update in nav and contact sections
- **Address**: Update in contact section and footer
- **Services & Pricing**: Modify service cards in services section
- **Social Links**: Update Instagram URL in footer

### 4. Deploy Online

Choose any of these hosting options:

#### Option A: Netlify (Free)
1. Create account at netlify.com
2. Drag and drop your project folder
3. Done! Your site is live

#### Option B: Vercel (Free)
1. Create account at vercel.com
2. Import your GitHub repo
3. Auto-deploys with every update

#### Option C: GitHub Pages (Free)
1. Create a GitHub repository
2. Push your files
3. Enable GitHub Pages in settings
4. Free subdomain provided

#### Option D: Traditional Hosting
1. Get hosting from Bluehost, Hostinger, GoDaddy
2. Upload files via FTP/SFTP
3. Point domain to hosting

## 🎨 Customization Guide

### Change Primary Colors
Edit `styles.css` - Update CSS variables:
```css
:root {
    --primary-color: #27187E;      /* Purple */
    --primary-light: #F7F7FF;      /* Light white */
}
```

### Add New Services
In `index.html`, duplicate a service card:
```html
<div class="service-card">
    <div class="service-icon"><!-- Icon SVG --></div>
    <h3>Service Name</h3>
    <p class="service-description">Description</p>
    <p class="service-price">₹XX<span>/unit</span></p>
    <button class="btn-service" onclick="addToCart('Service Name', XX, 'unit')">Add to Cart</button>
</div>
```

### Customize Why Choose Us
Edit the section in `index.html`:
```html
<div class="why-card">
    <div class="why-icon">🎯</div>
    <h3>Your Point</h3>
    <p>Your description</p>
</div>
```

### Update Testimonials
Replace the sample testimonials with real customer reviews:
```html
<div class="testimonial-card">
    <div class="stars">★★★★★</div>
    <p class="testimonial-text">"Your review here"</p>
    <div class="testimonial-author">
        <h4>Customer Name</h4>
        <p>Verified Customer</p>
    </div>
</div>
```

### Modify Google Maps
Replace the iframe in contact section:
1. Go to Google Maps
2. Find your location
3. Click Share → Embed a map
4. Copy the iframe code
5. Replace in `index.html`

## 📱 Mobile Optimization

The website is already optimized for mobile:
- Responsive grid layouts
- Touch-friendly buttons
- Fast loading animations
- Optimized images

### Performance Tips:
1. Compress images using TinyPNG
2. Minify CSS/JS for production
3. Use CDN for external libraries
4. Enable browser caching

## 💬 WhatsApp Integration

The WhatsApp button automatically links to:
```
https://wa.me/918088980347?text=Hello%20Mr.%20WashWala
```

To change the number, find and replace `918088980347` with your WhatsApp number (with country code, no + or spaces).

## 📊 Cart & Booking System

### How it Works:
1. Customer adds services to cart
2. Cart totals are calculated automatically
3. Checkout opens booking form
4. Order details are saved to browser (localStorage)
5. Confirmation message sent

### View Saved Orders:
Open browser console and run:
```javascript
JSON.parse(localStorage.getItem('mr_washwala_orders'))
```

## 🔧 Required Libraries

The website uses these external libraries (already included via CDN):
- **Three.js** - 3D animations
- **GSAP** - Smooth scroll animations
- **ScrollTrigger** - Scroll-based animations
- **AOS** - Animate on Scroll library

These are loaded from CDN - no installation needed!

## 🎓 JavaScript Functions Reference

### Cart Management:
```javascript
addToCart(serviceName, price, unit)    // Add item to cart
removeFromCart(index)                  // Remove item
increaseQuantity(index)                // Increase quantity
decreaseQuantity(index)                // Decrease quantity
updateCart()                           // Refresh cart display
clearCart()                            // Empty entire cart
```

### Checkout:
```javascript
goToCheckout()          // Open booking form
submitOrder(event)      // Submit order
closeCheckout()         // Close booking modal
```

### Notifications:
```javascript
showNotification(message, type)  // Show notification (success/error)
```

## 🐛 Troubleshooting

### Logo not showing?
- Check file path: `assets/images/logo.png`
- Ensure PNG format with transparent background
- File size should be reasonable (< 500KB)

### Hero 3D animation not working?
- Check browser console for WebGL errors
- Ensure Three.js library loaded correctly
- Try disabling hardware acceleration in browser

### Cart not saving?
- Check if localStorage is enabled in browser
- Check browser console for errors
- Clear browser cache and try again

### Animations not smooth?
- Check GSAP library is loaded
- Disable browser extensions (they can interfere)
- Try different browser

## 📧 Contact Information

**Business Details (Update these):**
- **Phone**: +91 80889 80347
- **WhatsApp**: +91 80889 80347
- **Email**: info@mrwashwala.com (placeholder - update this)
- **Address**: 12, Vani Vilas Layout, Stage 2, Vijaynagar, Mysuru, Karnataka 570017
- **Instagram**: @mr.washwala
- **Coverage**: Full Mysuru City
- **Hours**: Open Everyday

## 📈 SEO Optimization

The website includes:
- Meta descriptions
- Keyword optimization
- Semantic HTML
- Mobile-friendly design
- Fast loading speeds
- Open Graph tags ready (add images)

Add your own meta tags in `<head>` section:
```html
<meta property="og:image" content="your-image-url">
<meta property="og:description" content="Your description">
```

## 🔐 Security Notes

- No sensitive data stored in client-side localStorage
- Use HTTPS when deployed
- Implement backend for actual payments
- Validate all form inputs server-side

## 📝 Next Steps

1. ✅ Replace placeholder logo
2. ✅ Update all business information
3. ✅ Add your email address
4. ✅ Update phone numbers
5. ✅ Customize services & pricing
6. ✅ Add customer testimonials
7. ✅ Update Google Maps location
8. ✅ Test on mobile devices
9. ✅ Deploy online
10. ✅ Set up email notifications (backend required)

## 🎉 You're All Set!

Your premium laundry service website is ready to launch. Contact your hosting provider or use Netlify/Vercel for quick deployment.

For questions or updates, refer back to this guide.

---

**Built with ❤️ for Mr. WashWala**
Premium Laundry & Dry Cleaning Service - Mysuru, Karnataka
