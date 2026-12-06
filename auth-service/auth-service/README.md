# Glow Beauty Store Backend

Spring Boot authentication service for the Glow Beauty Store frontend. For local development it stores H2 data in `C:\Users\<your-user>\.glowbeauty\glow_beauty_store.mv.db`, so accounts, carts, wishlists, and orders remain after the backend stops.

## Run on Windows

1. Open VS Code terminal in this folder (`C:\Users\bhava\Downloads\GlowBeautySubmission\auth-service\auth-service`).
2. Start the API:

```powershell
.\mvnw.cmd spring-boot:run
```

Keep this terminal running. The API listens at `http://localhost:8081`. The database file is created on first start under `C:\Users\<your-user>\.glowbeauty\`. Ensure that folder exists before starting; it has been created on this PC.

### Back up or restore local H2 data

1. Stop the backend normally with `Ctrl+C` in its terminal, and wait for shutdown to finish before copying the file.
2. Copy `C:\Users\<your-user>\.glowbeauty\glow_beauty_store.mv.db` to a separate, protected backup location. For example, use a dated filename such as `glow_beauty_store-2026-12-06.mv.db`.
3. To restore, stop the backend and replace the database file with the backup copy. Keep a second copy of the current file before replacing it.
4. Start the backend again with `.\mvnw.cmd spring-boot:run`.

The database contains account information, password hashes, carts, wishlists, email-code challenge hashes, and order records. Protect backup copies and never commit them to source control. This H2 file is for local development only. Public hosting should use a managed production database such as MySQL or PostgreSQL, with credentials supplied by the hosting environment.

## Run the storefront

Open `C:\Users\bhava\Downloads\GlowBeautySubmission` in VS Code, open `index.html`, and choose **Go Live** (Live Server). Use the Login/Register buttons on the page. Register requires a name, email, and password of at least 8 characters; phone is optional. New registrations are signed in automatically.

## API

- `GET /api/csrf` — returns the session-bound CSRF token and required request header name. The frontend fetches this automatically before state-changing requests.
- `POST /api/auth/register` — `{ "fullName": "Your Name", "email": "you@example.com", "phone": "", "password": "at-least-8-characters" }`
- `POST /api/auth/login` — checks the password and emails a sign-in code.
- `POST /api/auth/login/verify` — `{ "email": "you@example.com", "password": "...", "code": "123456" }`; creates the session only after code verification.
- `POST /api/auth/forgot-password` — `{ "email": "you@example.com" }`; responds generically whether or not the account exists.
- `POST /api/auth/reset-password` — `{ "email": "you@example.com", "code": "123456", "newPassword": "at-least-8-characters" }`.
- `GET /api/auth/me` — returns the signed-in user.
- `POST /api/auth/logout` — signs out.
- `GET /api/account/shopping-data` — returns the signed-in user's cart and wishlist.
- `PUT /api/account/shopping-data` — replaces that user's cart and wishlist using product IDs and cart quantities.

The frontend sends requests with cookies so the server session remains active. Passwords are stored as BCrypt hashes. Cart and wishlist rows are linked to the signed-in account; guest carts stay in browser storage. Local account and shopping data are stored in the file-backed H2 database described above.

## Email sign-in codes and password reset

Email delivery is disabled until SMTP settings are supplied through environment variables. `.env.example` contains placeholders only; Spring Boot does not load it automatically. Set these values in the same PowerShell window used to start the backend:

```powershell
$env:MAIL_HOST="smtp.gmail.com"
$env:MAIL_PORT="587"
$env:MAIL_USERNAME="your-email@example.com"
$env:MAIL_PASSWORD="your-provider-app-password"
$env:MAIL_FROM="your-verified-sender@example.com"
$env:MAIL_SMTP_AUTH="true"
$env:MAIL_SMTP_STARTTLS_ENABLE="true"
.\mvnw.cmd spring-boot:run
```

Replace the example host, username, app password, and sender with values from your email provider. For Gmail, use an App Password created in your Google account (not your normal account password); other providers have their own SMTP host and sender-verification requirements. Keep real values only in your local environment, never in source control or chat.

Login first checks the existing password, then emails a six-digit code. Enter that code to establish the session. Forgot Password emails a separate six-digit code; a successful reset lets the user sign in with the new password. Codes expire after 10 minutes, can be used once, are stored as BCrypt hashes, and allow at most five incorrect attempts. Resends wait 60 seconds and are limited to five per hour. Email delivery was not tested without your SMTP configuration.

## Razorpay TEST payments

The checkout sends product IDs and quantities to the backend. The backend uses its trusted product-price list, creates the Razorpay order, stores it as pending in H2, and changes it to `PAID` only after verifying the signature and confirming that Razorpay captured the payment. Card details are entered only in Razorpay Checkout and are never handled or stored by this app.

1. Create a Razorpay account and switch to **Test Mode**. From the Razorpay dashboard, generate a test API key pair. Keep the key secret private.
2. Set the test keys in the PowerShell terminal that will run Spring Boot:

   ```powershell
   $env:RAZORPAY_KEY_ID="rzp_test_your_test_key_id"
   $env:RAZORPAY_KEY_SECRET="your_test_key_secret"
   .\mvnw.cmd spring-boot:run
   ```

   `.env.example` shows the required variable names and placeholders. Spring Boot does not load that file automatically. Do not put real keys in source files or the frontend.
3. Keep the backend running. Open the storefront at the project root using VS Code **Live Server** (not a `file://` URL), add a product, open the cart, and select **Proceed to Checkout**.
4. Enter delivery details and choose **Pay online with Razorpay (TEST)**. Razorpay Checkout offers UPI apps and cards supported by the account; Pay Later is not displayed by this checkout. Use only test payment details provided in Razorpay's official documentation/dashboard. The app does not collect card numbers or CVV. Or choose **Cash on Delivery** to create a pending, unpaid order without contacting Razorpay.
5. For Razorpay, the paid confirmation appears and the cart clears only when the backend verifies the payment and Razorpay reports it as captured. If the account does not auto-capture test payments, enable automatic capture in Razorpay test settings. For COD, the confirmation appears only after the backend saves the order as pending/unpaid.

The backend rejects non-test key IDs. Its trusted prices are a fixed snapshot of the current catalog; browser-side admin price edits are not used for payment amounts. Order records are stored in the local H2 database and remain after the backend stops. Cash on Delivery orders remain `COD_PENDING` and cannot be marked paid by Razorpay verification. This app does not yet include a delivery-payment confirmation workflow, so COD orders stay pending until one is implemented.

This is a local learning/demo setup. Before public deployment, use HTTPS, limit CORS to your actual site, and configure CSRF protection for cookie-based sessions.
