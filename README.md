# ✨ Glow Beauty Store - Frontend

A modern, responsive e-commerce web application inspired by **Nykaa**, custom-crafted for selling luxury cosmetics, beauty essentials, skincare, and fragrances. Built purely with clean, semantic **HTML5**, modern **CSS3** (custom properties, flexbox, CSS grid, keyframe animations), and vanilla **JavaScript (ES6+)**.

---

## 🎨 Theme & Aesthetic
- **Primary Rose Pink:** `#e83a73` (Nykaa signature energetic pink)
- **Soft Blush Tint:** `#fff0f5` & `#ffe3ec`
- **Warm Light Beige / Sand:** `#fdfaf7` & `#f7efe7`
- **Pure White Surfaces:** `#ffffff`
- **Typography:**
  - *Headings:* `Playfair Display` (editorial luxury vibe)
  - *Body & UI:* `Plus Jakarta Sans` (crisp readability on all screens)

---

## 📁 File Structure & Purpose

```
glow-beauty-store/
│
├── index.html          # Main homepage markup
│                       # Contains announcement bar, sticky header, brand logo,
│                       # navigation links, search bar, hero banner, category grid,
│                       # product cards section, brand ribbon, trust pillars,
│                       # newsletter, footer, cart drawer modal, and login/register modal.
│
├── css/
│   ├── style.css       # Core stylesheet
│   │                   # Defines CSS variables (pink, white, beige palette),
│   │                   # typography, card elevation, buttons, header layout,
│   │                   # product cards, animations, cart drawer, auth modal, and toasts.
│   │
│   └── responsive.css  # Mobile and tablet responsiveness
│                       # Breakpoints for tablets (1100px, 920px) and smartphones
│                       # (680px, 420px) ensuring touch-friendly 2-column mobile cards,
│                       # hamburger slide drawer, and flexible banners.
│
└── js/
    ├── products.js     # Mock product catalog data
    │                   # Array of beauty products with brands (M.A.C, Huda Beauty,
    │                   # Maybelline, etc.), titles, categories, prices, ratings,
    │                   # tags, and high-resolution Unsplash beauty images.
    │
    ├── cart.js         # Shopping bag logic & state manager
    │                   # Handles localStorage persistence, adding items, quantity
    │                   # adjustments (+/-), item removal, price calculation,
    │                   # and dynamic rendering of the slide-out shopping bag.
    │
    └── app.js          # Main application controller
                        # Renders dynamic product cards into DOM, category filters,
                        # live search filter, login/register modal toggling,
                        # mobile hamburger navigation, and toast notifications.
```

---

## 🚀 Key Features

1. **Nykaa-Style Navigation Bar:**
   - Brand logo with glowing sparkle animation (`✦ Glow Beauty`).
   - Live interactive search bar filtering products in real time.
   - Quick navigation links: *Home*, *Products*, *Categories*, *Deals*.
   - Direct access to *Login*, *Register*, and *Bag* with dynamic item counter badge.
   - Responsive hamburger menu for mobile devices.

2. **Promotional Hero Banner:**
   - Editorial typography with soft beige-to-pink gradient backdrop.
   - Promotional callouts, CTA buttons (*Shop Bestsellers*, *Explore Offers*), and trust badges (*100% Genuine*, *Cruelty Free*).

3. **Shop by Category:**
   - Circular visual cards for *Makeup*, *Skincare*, *Haircare*, *Fragrance*, *Bestsellers*, and *Combos*.
   - Clicking any category immediately filters the catalog below.

4. **Interactive Product Cards:**
   - High-quality makeup & beauty product imagery with hover zoom.
   - Brand names in bold uppercase (e.g. *M.A.C Cosmetics*, *Huda Beauty*).
   - Rating pill with star icons and review counts.
   - Dual pricing (Current Price + Discounted Strikethrough Price).
   - Wishlist toggle button with heart animation.
   - "Add to Bag" action button connected to the cart state.

5. **Slide-Out Cart Bag (Drawer):**
   - Slides smoothly from the right edge with a backdrop blur.
   - Lists active items, quantities with `+` and `−` controls, and remove actions.
   - Dynamic bag subtotal, estimated shipping indicator, and total savings calculation.
   - Persistent across browser page refreshes using `localStorage`.
   - Empty state with a "Start Shopping" button.

6. **Login & Register Modals:**
   - Tabbed dialog allowing seamless switching between *Login* and *Register*.
   - Clean form inputs with validation styles and toast feedback.

7. **Toast Notifications:**
   - Non-intrusive floating pills that confirm actions (*"Added to your bag!"*, *"Saved to wishlist!"*).

---

## Run locally

1. Start the Spring Boot API from `auth-service\auth-service` with `.\mvnw.cmd spring-boot:run`. Local data is saved in the H2 file under your home folder.
2. Open this project folder in VS Code and choose **Go Live** on `index.html`. Do not use a `file://` address.
3. By default, `js/config.js` is blank and the frontend uses the local API at port 8081. The session is kept in a browser cookie.

## Public demo deployment (not deployed)

The project has two parts: this folder is the static HTML/CSS/JavaScript storefront, and `auth-service\auth-service` is the Java 17 Spring Boot API. A public deployment also needs a managed MySQL database; the H2 file is for local development and is not durable hosting storage.

1. Create a managed MySQL database with your chosen hosting provider. Keep its hostname, database name, username, and password private.
2. Create a Java 17 backend service from `auth-service\auth-service`. Use build command `./mvnw -DskipTests package` and start command `java -jar target/auth-service-0.0.1-SNAPSHOT.jar`.
3. In the backend service's private environment settings, configure:
   - `SPRING_DATASOURCE_URL` as a JDBC MySQL URL using the provider's SSL connection details.
   - `SPRING_DATASOURCE_USERNAME`, `SPRING_DATASOURCE_PASSWORD`, `SPRING_DATASOURCE_DRIVER_CLASS_NAME=com.mysql.cj.jdbc.Driver`, and `SPRING_JPA_DATABASE_PLATFORM=org.hibernate.dialect.MySQLDialect`.
   - `CORS_ALLOWED_ORIGINS` as the exact HTTPS storefront origin, with comma-separated origins only if truly needed.
   - `SESSION_COOKIE_SECURE=true` and `SESSION_COOKIE_SAME_SITE=lax`.
   - SMTP settings (`MAIL_HOST`, `MAIL_PORT`, `MAIL_USERNAME`, `MAIL_PASSWORD`, `MAIL_FROM`) if email login codes and password reset should work.
   - `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` only if you want checkout in the demo; use **TEST-mode** credentials only. Never put these in frontend files.
4. Create a static-site service from the project root. It has no build step; publish the folder containing `index.html`, `css`, and `js`.
5. After the static host gives you its HTTPS URL, add that exact origin to `CORS_ALLOWED_ORIGINS`. Put the backend's public HTTPS origin in `js/config.js` as `window.GLOW_API_BASE_URL`. If your host proxies `/api` to the backend under the same origin, leave it empty instead. Redeploy both services after changing these settings.
6. Open the static host's public URL to try the demo. The host provides that link; no link exists until you deploy.

`auth-service\auth-service\.env.example` contains placeholders only and is not loaded automatically. Enter secrets only in the backend host's private environment settings. Do not expose them in frontend code, screenshots, logs, or chat. Leave Razorpay in TEST mode and never configure live keys for this demo.

State-changing requests now require a session-bound CSRF token from `GET /api/csrf`; the frontend obtains and sends it automatically, including after sign-in and sign-out. Use HTTPS and a narrowly scoped CORS origin; do not use wildcard public origins. Session cookies work most reliably when frontend and API are on the same site (for example, sibling subdomains). Configure the hosting environment and verify the CSRF tests before opening the demo publicly.
