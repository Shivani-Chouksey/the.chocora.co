# the.chocora.co – Next.js

Handcrafted chocolate gifting website (Next.js App Router, plain JavaScript).

## Run

```bash
npm install
cp .env.example .env.local   # then edit values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## What you can edit

- Photos: drop JPGs into `public/images/` (names in `public/images/README.txt`). Missing ones show a placeholder.
- Text lists (collection, occasions, steps…): `lib/data.js`
- WhatsApp number / email / Instagram: `.env.local` and `lib/config.js`
- Colours and layout: `app/globals.css`

## Enquiry form emails

The form posts to `/api/enquiry`, which sends mail through SMTP (nodemailer).
Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `ENQUIRY_TO` in `.env.local`
(for Gmail use an App Password). If these are not set, the form falls back to opening
the visitor's email app, and the WhatsApp button always works.

## Deploy

Push to GitHub and import into Vercel; add the same env variables in project settings.
