# Contact form Worker

This Worker accepts the Pixel & Code contact form and sends a transactional email
through Resend. The website remains on GitHub Pages; the Worker is hosted
separately by Cloudflare.

## Cloudflare and Resend setup

1. Add and verify `pixelandcode.ae` in Resend.
2. Create a Resend API key with permission to send email.
3. Confirm the sending address in `CONTACT_FROM_EMAIL` is allowed by the verified
   Resend domain.
4. Create a Cloudflare Turnstile widget for `pixelandcode.ae` and
   `localhost`.
5. Install and authenticate Wrangler if needed:

```bash
npx wrangler login
```

6. Add the Worker secrets:

```bash
npx wrangler secret put RESEND_API_KEY --config workers/contact/wrangler.toml
npx wrangler secret put TURNSTILE_SECRET_KEY --config workers/contact/wrangler.toml
```

7. Deploy the Worker:

```bash
npm run deploy:contact
```

8. The deployed defaults are already present in the website source. To override
   them later, add these GitHub repository variables and redeploy:

- `NEXT_PUBLIC_CONTACT_ENDPOINT`: the deployed Worker URL
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`: the public Turnstile site key

Optional Google Ads conversion values:

- `NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_ID`
- `NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL`

GA4 already receives a recommended `generate_lead` event after a successful
submission. The endpoint validates Turnstile server-side, checks a honeypot and
minimum completion time, rejects oversized input and restricts CORS origins.
