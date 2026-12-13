# Contact form email setup

The `/work-with-me` form sends submissions to Gmail through a Next.js API route and SMTP. It does not save submissions to a database.

## Configure Gmail

1. Choose the Gmail account that will send notifications and enable 2-Step Verification.
2. Create an App Password for this application in your Google Account security settings. Use the generated 16-character password, not your normal Gmail password.
3. Copy `.env.example` to `.env.local` in the project root.
4. Set the server-only values in `.env.local`:
   - `GMAIL_USER`: the Gmail account that generated the App Password.
   - `GMAIL_APP_PASSWORD`: the generated App Password (spaces are optional).
   - `CONTACT_RECEIVER_EMAIL`: the Gmail address that should receive the notifications.
5. Keep `.env.local` private and do not add `NEXT_PUBLIC_` to these variable names.

## Test locally

1. Start the app with `npm run dev`.
2. Open `http://localhost:3000/work-with-me`.
3. Submit the form with valid name, email, phone, project type, start timing, and details.
4. Confirm the success state appears and a notification arrives at `CONTACT_RECEIVER_EMAIL`. The message includes every form field and the Cairo-local timestamp; replying to the email addresses the submitter.
5. Try an empty field and an invalid email to confirm client-side validation. The API also validates submissions independently.
6. To test the API directly in PowerShell, send a JSON `POST` to `http://localhost:3000/api/contact`:

   ```powershell
   $body = @{
     name = "Test User"
     email = "test@example.com"
     phone = "+201000000000"
     projectType = "نظام ويب"
     startTime = "في أقرب وقت ممكن"
     details = "Local contact form test"
     website = ""
   } | ConvertTo-Json

   Invoke-RestMethod -Uri "http://localhost:3000/api/contact" -Method Post -ContentType "application/json" -Body $body
   ```

   Unsupported methods return HTTP 405 with JSON. Validation errors return HTTP 400, oversized requests return HTTP 413, missing Gmail configuration returns HTTP 503, and email delivery errors return HTTP 502.

After changing environment variables, restart the development server. Configure the same variables in your hosting provider before deploying.

## Vercel domain

The repository's `vercel.json` selects the Next.js framework, and `./` is the project root (where `package.json` lives). Do not set a custom output directory. Canonical and social metadata use Vercel's production URL, with `https://mazenabdelgafr.vercel.app` as the fallback. Set `NEXT_PUBLIC_SITE_URL=https://mazenabdelgafr.vercel.app` in Vercel only if you need to override it. In Project Settings → Domains, ensure `mazenabdelgafr.vercel.app` is assigned to this project and its production deployment.
