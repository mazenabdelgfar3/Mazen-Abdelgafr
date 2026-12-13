# Contact form email setup

The `/work-with-me` form validates submissions in the browser and again in a Next.js API route, then sends them to Web3Forms. It does not save submissions to a database.

Submission order is fixed:
1. The browser sends the validated request to Web3Forms, which delivers it to the Gmail inbox linked to the access key. The page only continues after Web3Forms returns success.
2. The page shows the confirmation card.
3. The page opens the WhatsApp message with the same request details.

## Configure Web3Forms

1. Create a Web3Forms access key for the email inbox that should receive contact requests, and complete any recipient verification requested by the service.
2. Copy `.env.example` to `.env.local` in the project root and set both `WEB3FORMS_ACCESS_KEY` and `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` to the access key.
3. Keep `.env.local` private. Web3Forms access keys are public by design (the service embeds them in plain HTML forms), so `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` is safe to ship in the browser bundle.

### Why the browser calls Web3Forms

Web3Forms rejects server-side submissions on its free plan with HTTP 403 (server IP safelisting requires a paid plan). Its documented integration method is a browser `fetch`. The API route at `/api/contact` still validates every field on the server before the browser submits.

## Test locally

1. Start the app with `npm run dev`.
2. Open `http://localhost:3000/work-with-me`.
3. Submit the form with valid name, email, phone, project type, start timing, and details. Confirm the confirmation card appears, the WhatsApp message opens, and a message arrives at the inbox linked to the Web3Forms key. The email contains all form fields and a Cairo-local timestamp; replies go to the submitter.
4. Try an empty field and an invalid email to confirm client-side validation. The API also validates submissions independently.
5. To test the server-side validation route directly in PowerShell, send a JSON `POST` to `http://localhost:3000/api/contact`:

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

   Unsupported methods return HTTP 405 with JSON. Validation errors return HTTP 400, and oversized requests return HTTP 413.

After changing environment variables, restart the development server. Add both `WEB3FORMS_ACCESS_KEY` and `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` in Vercel Project Settings → Environment Variables for Production, then redeploy. `NEXT_PUBLIC_` values are inlined at build time, so a new deployment is required after changing them.

## Vercel project

The repository is linked to the Vercel project `mazen-abdelgafr`, whose production URL is `https://mazen-abdelgafr.vercel.app`. `vercel.json` selects the Next.js framework, and `./` is the project root (where `package.json` lives). Do not set a custom output directory. Canonical and social metadata use `https://mazen-abdelgafr.vercel.app`; set `NEXT_PUBLIC_SITE_URL` in Vercel only if you need to override it.
