# ALOG Website

Premium landing page for ALOG — the cloud-based MRP platform built for manufacturing SMEs.

## Structure

```
alog-website/
├── index.html          # Main landing page
├── css/
│   └── style.css       # All styles (dark theme, animations)
├── js/
│   └── main.js         # Scroll animations, tabs, form handling
├── images/
│   ├── favicon.svg     # Browser tab icon
│   ├── hero-bg.svg     # Grid background pattern
│   ├── logo.svg        # Full logo with text
│   └── [add your screenshots here]
└── README.md
```

## Adding Screenshots

Replace the placeholder divs with real app screenshots. Drop images into `/images/` and update the HTML:

Find each `<div class="feature-screenshot">` block and replace the inner `.screenshot-placeholder` div with:
```html
<img src="images/dashboard.png" alt="ALOG Dashboard" loading="lazy"/>
```

Screenshots needed:
- `dashboard.png` — Analytics dashboard (recommended: 1600x1000px)
- `inventory.png` — Inventory management view
- `bom.png` — Bill of Materials view
- `projects.png` — Kanban production board
- `costs.png` — Cost analytics view
- `multilang.png` — Language toggle / Turkish interface

## Setting Up the Contact Form

1. Go to [formspree.io](https://formspree.io) and create a free account
2. Create a new form and get your form endpoint (looks like `https://formspree.io/f/xxxxxxxx`)
3. In `index.html`, find the `<form id="contactForm"` tag
4. Replace the `action` attribute with your Formspree URL

## Deploying to GitHub Pages

1. Create a new GitHub repository named `alog-website` (or your-username.github.io)
2. Upload all files maintaining the folder structure
3. Go to **Settings → Pages**
4. Set Source to: **Deploy from branch → main → / (root)**
5. Save — your site will be live at `https://your-username.github.io/alog-website/`

### Custom Domain (Optional)

1. Add a `CNAME` file in the root with your domain: `alog.software`
2. Configure your DNS with your registrar:
   - A records pointing to GitHub's IPs: `185.199.108.153`, `185.199.109.153`, etc.
   - Or CNAME record: `your-username.github.io`
3. Enable HTTPS in GitHub Pages settings

## Customization

### Update Contact Email
Search for `alog.software@gmail.com` in `index.html` and replace with your actual email.

### Colors
Edit CSS variables in `css/style.css`:
```css
:root {
  --cyan: #00d4aa;      /* Primary accent */
  --purple: #6366f1;    /* Secondary accent */
  --bg-base: #0a0a0f;   /* Main background */
}
```

### Pricing
Update the pricing numbers in `index.html` under the `#pricing` section.

### Analytics
Add Google Analytics before `</head>`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

## Performance Notes

- All fonts loaded from Google Fonts CDN (preconnect added for speed)
- Images use `loading="lazy"` for deferred loading
- No build tools, no npm — pure static files
- CSS animations use `transform` and `opacity` only (GPU-accelerated)
- Scroll reveal uses IntersectionObserver (no scroll event polling)

## Browser Support

Supports all modern browsers (Chrome, Firefox, Safari, Edge). IE not supported (uses CSS custom properties and modern JS).
