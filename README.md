# HK TECQ Digital Marketing Agency Website

Multi-page digital marketing agency website for **HK TECQ** ("Build Beyond Ordinary"), built with HTML5, CSS3, and vanilla JavaScript (no build tools or frameworks required).

## Folder Structure

```text
digital-market/
├── index.html
├── about.html
├── contact.html
├── blog.html
├── services/
│   ├── index.html
│   ├── seo.html
│   ├── local-seo-google-my-business.html
│   ├── link-building.html
│   ├── content-marketing.html
│   ├── social-media-marketing.html
│   ├── meta-ads.html
│   ├── google-ads.html
│   ├── influencer-marketing.html
│   ├── website-design.html
│   ├── web-development.html
│   ├── app-development.html
│   └── cyber-security.html
├── assets/
│   ├── css/
│   │   ├── base.css
│   │   ├── layout.css
│   │   └── components.css
│   ├── js/
│   │   ├── menu.js
│   │   └── contact-form.js
│   └── images/
│       ├── hk-tecq-logo.jpg
│       ├── blog-*.jpg
│       └── service-*.jpg
├── vercel.json
└── README.md
```

## How to Open Locally

1. Open `index.html` directly in any web browser.
2. Or serve locally:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Before Launching

Replace the sample agency details across the HTML files with your own:

- Agency details (`HK TECQ` / `Build Beyond Ordinary`)
- Location (`Austin, TX`), address (`412 Congress Ave, Suite 300, Austin, TX 78701`), phone (`8630207586`), email (`rohitkandari148@gmail.com`), and hours
- Sample case metrics, testimonials, and leadership names in `index.html` and `about.html`
- Form handler URL (`action="[FORM_ACTION_URL]"`) in `contact.html`
