# Contact form email setup

The `/work-with-me` form validates submissions in the browser and in a Next.js API route, then sends them to Web3Forms. It does not save submissions to a database. The access key stays server-side.

## Configure Web3Forms

1. Create a Web3Forms access key for the email inbox that should receive contact requests, and complete any recipient verification requested by the service.
2. Copy `.env.example` to `.env.local` in the project root and set `WEB3FORMS_ACCESS_KEY` to the access key.
3. Keep `.env.local` private. Do not add a `NEXT_PUBLIC_` prefix; the API route sends requests to Web3Forms without exposing the key to visitors.

## Test locally

1. Start the app with `npm run dev`.
2. Open `http://localhost:3000/work-with-me`.
3. Submit the form with valid name, email, phone, project type, start timing, and details. Confirm the success state appears and a message arrives at the inbox linked to the Web3Forms key. The email contains all form fields and a Cairo-local timestamp; replies go to the submitter.
4. Try an empty field and an invalid email to confirm client-side validation. The API also validates submissions independently.
5. To test the API directly in PowerShell, send a JSON `POST` to `http://localhost:3000/api/contact`:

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

   Unsupported methods return HTTP 405 with JSON. Validation errors return HTTP 400, oversized requests return HTTP 413, missing Web3Forms configuration returns HTTP 503, and email delivery errors return HTTP 502.

After changing environment variables, restart the development server. Add `WEB3FORMS_ACCESS_KEY` in Vercel Project Settings → Environment Variables for the environments you deploy, then redeploy.

## Vercel domain

The repository's `vercel.json` selects the Next.js framework, and `./` is the project root (where `package.json` lives). Do not set a custom output directory. Canonical and social metadata use Vercel's production URL, with `https://mazenabdelgafr.vercel.app` as the fallback. Set `NEXT_PUBLIC_SITE_URL=https://mazenabdelgafr.vercel.app` in Vercel only if you need to override it. In Project Settings → Domains, ensure `mazenabdelgafr.vercel.app` is assigned to this project and its production deployment.
