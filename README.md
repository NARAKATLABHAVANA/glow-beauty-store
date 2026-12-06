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

## Render demo deployment (not deployed)

The pushed repository root contains the static storefront and the backend module at `auth-service\auth-service`. The nested `GlowBeautySubmission` folder is excluded by the root `.gitignore`. The backend keeps its local H2 file as the default; Render should use a separate managed PostgreSQL database. No local H2 data is copied or changed by deployment configuration.

### Create the backend

1. In Render, create a PostgreSQL database and keep it in the same region as the backend service. Use a plan suitable for how long you need demo data to persist.
2. Create a **Web Service** from the pushed repository and choose **Docker**.
   - Root Directory: `auth-service/auth-service`
   - Dockerfile Path: `Dockerfile`
   - Use the service's generated HTTPS URL as the API origin.
3. In the backend service's **Environment** settings, add the following. Build the JDBC URL from the database's internal host, port, and database name shown by Render; do not paste Render's `postgresql://` URL directly into the JDBC field.
   - `SPRING_DATASOURCE_URL=jdbc:postgresql://<internal-host>:5432/<database-name>`
   - `SPRING_DATASOURCE_DRIVER_CLASS_NAME=org.postgresql.Driver`
   - `SPRING_DATASOURCE_USERNAME=<Render database username>`
   - `SPRING_DATASOURCE_PASSWORD=<Render database password>`
   - `SPRING_JPA_DATABASE_PLATFORM=org.hibernate.dialect.PostgreSQLDialect`
   - `SESSION_COOKIE_SECURE=true`
   - `SESSION_COOKIE_SAME_SITE=none`
   - `CORS_ALLOWED_ORIGINS=https://<your-static-site>.onrender.com` (set this after creating the static site)
   - Do not set `PORT`; Render supplies it and Spring Boot already reads it.
4. If email-code registration and password reset should work, add `MAIL_HOST`, `MAIL_PORT=587`, `MAIL_USERNAME`, `MAIL_PASSWORD`, `MAIL_FROM`, `MAIL_SMTP_AUTH=true`, and `MAIL_SMTP_STARTTLS_ENABLE=true` using your email provider's values. Keep credentials only in Render's backend environment.
5. To enable online checkout, add `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` using **Razorpay TEST-mode credentials only**. The key ID must start with `rzp_test_`. If you omit them, online checkout remains unavailable; COD is separate. Never add either key to the static site.

### Create the frontend

1. Create a **Static Site** from the same repository and branch.
   - Root Directory: leave blank (repository root)
   - Build Command: `node scripts/render-static-build.js`
   - Publish Directory: `dist`
2. In the static site's **Environment** settings, set `GLOW_API_BASE_URL` to the backend's HTTPS origin only, for example `https://<your-api-service>.onrender.com`. This is a public URL, not a secret; the build script writes it into the generated frontend configuration.
3. Set the backend's `CORS_ALLOWED_ORIGINS` to the exact HTTPS origin Render assigns to the static site. Save/redeploy the backend after setting it.

Render's initial deployment is not performed by these instructions. After both services are deployed, test registration, cookies/CSRF, and checkout only with test settings. Keep the existing local H2 database and its backups outside the repository; the new Render database starts separately and does not contain local records.

`auth-service\auth-service\.env.example` contains placeholders only and is not loaded automatically. Keep real values in the backend service's private Render environment settings. Razorpay must remain TEST mode; never configure live keys for this demo.

State-changing requests require a session-bound CSRF token from `GET /api/csrf`; the frontend obtains and sends it automatically, including after sign-in and sign-out. Use HTTPS and only the exact storefront origin in CORS.
