# M Sarmad - Digital Marketing & Local SEO Lahore

A complete, production-ready, ultra-fast, and mobile-responsive website optimized for Local SEO for **M Sarmad**—an Internet Marketing Service located in Johar Town, Lahore, Pakistan.

---

## 📂 Project Folder Structure

The project has been fully developed with a highly modular and modern React structure:

```text
/
├── public/
│   ├── robots.txt            # Search crawler rules with Sitemap directive
│   └── sitemap.xml           # XML sitemap mapping all services and blogs
├── src/
│   ├── components/
│   │   ├── Header.tsx        # Compact sticky header with custom vector SVG logo & CTAs
│   │   ├── Footer.tsx        # Deep navy detailed footer with NAP details
│   │   ├── SEOHead.tsx       # Dynamic document titles, meta descriptions, & JSON-LD schema
│   │   ├── MobileStickyBar.tsx # Mobile conversion bar for instant Voice & WhatsApp leads
│   │   ├── ContactForm.tsx   # Client-validated contact form that formats and opens WhatsApp
│   │   └── LocalMap.tsx      # Native Google Map iframe embed using exact office coordinates
│   ├── data/
│   │   ├── services.ts       # Comprehensive content, deliverables, and FAQs for all 7 services
│   │   ├── blog.ts           # 8 highly informative, localized marketing blog guides
│   │   └── results.ts        # Case study matrices, dashboards, and complete FAQ lists
│   ├── utils/
│   │   └── schema.ts         # Google-valid LocalBusiness, Service, FAQ, & Breadcrumb JSON-LD schemas
│   ├── App.tsx               # Orchestrator of the HTML5 History Router and state page transitions
│   ├── index.css             # Tailwind CSS style sheets
│   ├── main.tsx              # React entry point
│   └── types.ts              # Global TypeScript interfaces
├── metadata.json             # Applet descriptor tags
├── package.json              # Compilation dependencies
├── tsconfig.json             # TypeScript rules
└── vite.config.ts            # Vite compile and alias setups
```

---

## 🛠️ Setup & Running Locally

Follow these easy steps to download, build, and run this project on your system:

### 1. Install Node.js
Ensure you have **Node.js** (v18 or higher recommended) installed on your system.

### 2. Install Project Dependencies
In the root directory of the project, run:
```bash
npm install
```

### 3. Run Development Server
To launch the interactive development server locally on port 3000, run:
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:3000` to view the website.

### 4. Compile Production Build
To build a highly optimized, compressed static bundle ready for lightning-fast delivery:
```bash
npm run build
```
This produces static distribution assets in the `/dist` directory.

---

## 🔧 Replacing Placeholders & Customizing

This website is designed for straightforward content management. Here are directions on updating standard items:

### 1. Logo
Our website implements a high-fidelity inline SVG inside `/src/components/Header.tsx` and `/src/components/Footer.tsx` matching your brand colors (Deep Navy and Coral Orange). If you wish to replace this with an image logo file:
1. Save your logo image as `logo.png` inside the `/public/` folder.
2. In `/src/components/Header.tsx`, find the `<svg>` section and replace it with:
   ```tsx
   <img src="/logo.png" alt="M Sarmad Logo" className="w-11 h-11 object-contain" />
   ```

### 2. Website Domain
To update the canonical links and sitemap targets, open `/src/components/SEOHead.tsx` and `/src/App.tsx` and replace `https://msarmad.com` with your purchased live domain (e.g., `https://www.msarmad.pk`).

### 3. Google Analytics (GA4) & Google Tag Manager (GTM)
To connect real-time tracking to monitor visitor trends and campaign conversions:
1. Open `/index.html`.
2. Place your official Google Tag snippet directly inside the `<head>` block:
   ```html
   <!-- Google Tag (gtag.js) -->
   <script async src="https://www.googletagmanager.com/gtag/js?id=G-YOUR_MEASUREMENT_ID"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'G-YOUR_MEASUREMENT_ID');
   </script>
   ```

### 4. Google Search Console Verification
To verify ownership of your domain inside Search Console:
1. Download your HTML verification file from Google Search Console.
2. Save it directly in the `/public/` folder (e.g., `/public/googlee123456789.html`).
3. Google will immediately verify your domain by browsing to `yourdomain.com/googlee123456789.html`.

---

## 🚀 Deployment Instructions

### Deploy to Shared Hosting (cPanel / Apache)
1. Run `npm run build` to generate the `/dist` bundle.
2. Open the `/dist` folder.
3. Zip all contents inside `/dist` (do NOT zip the dist folder itself, only the files inside it: `index.html`, `assets/`, `sitemap.xml`, etc.).
4. Log into your cPanel File Manager and open `public_html`.
5. Upload the zip file and extract it.
6. Since this is a single-page application (SPA), you must configure a `.htaccess` file inside `public_html` to redirect all route refreshes back to `index.html` so history routing works:
   ```apache
   <IfModule mod_rewrite.c>
     RewriteEngine On
     RewriteBase /
     RewriteRule ^index\.html$ - [L]
     RewriteCond %{REQUEST_FILENAME} !-f
     RewriteCond %{REQUEST_FILENAME} !-d
     RewriteRule . /index.html [L]
   </IfModule>
   ```

### Deploy to Cloud Run / Vercel / Netlify
This repository is 100% compliant with standard static hosts like Vercel or Netlify. Simply link your GitHub repository, define the build command as `npm run build` and output directory as `dist/`. Standard SPA routing fallback configuration must be selected if prompted.
