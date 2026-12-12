# Analytics, session recording and conversion setup

The website uses Google Tag Manager (GTM) as the single tracking layer. GA4,
Microsoft Clarity and Google Ads tags must be configured inside GTM. The
application must not load those tools directly.

Tracking is disabled on localhost and preview hosts by default. Set
`NEXT_PUBLIC_ANALYTICS_ALLOW_LOCALHOST=true` only when testing tags locally.

## Environment variables

```env
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
NEXT_PUBLIC_ANALYTICS_ALLOW_LOCALHOST=false
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=
```

`NEXT_PUBLIC_GTM_ID` overrides the GTM container stored in TinaCMS site
settings. If neither is available, the website continues normally without GTM.
Do not place private credentials in `NEXT_PUBLIC_*` variables.

## Current GTM workspace

The reproducible container import is stored at
`docs/gtm-analytics-import.json`. It targets GTM container `GTM-5H4PWWF` and
contains:

- One GA4 Google tag for `G-MPT9SEK5T1`.
- One explicit `page_view` trigger.
- One GA4 business-event tag triggered by the website's typed events.
- Data Layer Variables for all supported non-PII event parameters.
- Analytics consent requirements for GA4 tags and advertising consent
  requirements for the legacy Floodlight tag.
- Automatic history, form, outbound-click, download, video, scroll and
  user-provided-data collection disabled to avoid duplicate or unintended data.

The import was applied to the GTM workspace and published as GTM version 2.
Microsoft Clarity is configured as a separate official GTM template because its
template package is not represented by the minimal import above. The production
project is:

```text
Clarity project: Pixel & Code AE
Clarity project ID: zrzqexafk9
```

Clarity uses GTM's additional `analytics_storage` consent check. Its Balanced
masking mode is enabled, which masks images, text and user-entered content.

## Consent behavior

The consent banner stores a versioned decision in localStorage:

- Necessary: always enabled.
- Analytics: allows GA4 and Microsoft Clarity.
- Marketing: allows Google Ads and advertising measurement.

Before consent, Google Consent Mode v2 is set to denied:

```js
{
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied"
}
```

GTM does not load until analytics or marketing consent is granted. Consent can
be changed using **Cookie settings** in the footer. Rejecting and customising
consent are as accessible as accepting all.

## 1. Create Google Tag Manager

1. Create a GTM account for Pixel & Code.
2. Create the web container for `pixelandcode.ae`.
3. Add the container ID to `NEXT_PUBLIC_GTM_ID` or TinaCMS site settings.
4. Add `pixelandcode.ae` and `www.pixelandcode.ae` as allowed domains in any
   relevant third-party tool.

## 2. Create GA4

1. Create a GA4 property for `pixelandcode.ae`.
2. Add a Web data stream with `https://pixelandcode.ae`.
3. In GTM, create a **Google Tag** or GA4 Configuration tag using the stream's
   measurement ID.
4. Disable the tag's automatic page view if the GTM container also uses GTM's
   built-in Page View trigger. The website sends one explicit `page_view`
   dataLayer event for each client-side route change.
5. Trigger this Google tag on:
   - The website's `page_view` custom event.
   - Relevant business events such as `generate_lead`.

The application sends these non-sensitive parameters:

```ts
{
  page_path,
  service_name,
  project_name,
  cta_location,
  form_name,
  language,
  destination_domain,
  error_code,
  project_type
}
```

Never add form names, email addresses, telephone numbers or message text to GTM
variables.

## 3. Create Microsoft Clarity

1. Create a Clarity project for `pixelandcode.ae`.
2. Add Clarity through a GTM custom HTML tag.
3. Add **Analytics** consent as a tag-level consent requirement.
4. Load the official Clarity script asynchronously.
5. In Clarity settings, enable masking for text, input values and sensitive
   content. Verify contact-form fields are masked before publishing.
6. Do not enable Clarity through a direct script in the Next.js application.

The website sends Clarity's supported consent state after a decision:

```js
clarity("consentv2", {
  ad_Storage: "denied",
  analytics_Storage: "granted"
});
```

Clarity should remain blocked when analytics consent is denied.

## 4. Connect GA4 and Clarity

Microsoft Clarity supports linking a GA4 property from its project settings.
Linking allows Clarity recordings and heatmaps to be filtered using GA4
dimensions. Verify that the linked GA4 property matches the Pixel & Code
production stream. Do not create a second GA4 property solely for Clarity.

## 5. DataLayer events

Create these Data Layer Variables in GTM:

- `page_path`
- `service_name`
- `project_name`
- `cta_location`
- `form_name`
- `language`
- `destination_domain`
- `error_code`
- `project_type`
- `lead_source`
- `value`
- `currency`

The application emits:

| Event | Recommended GTM use |
| --- | --- |
| `page_view` | GA4 page view |
| `service_view` | GA4 service engagement |
| `portfolio_view` | GA4 portfolio engagement |
| `cta_click` | GA4 CTA engagement |
| `contact_form_start` | GA4 form funnel |
| `contact_form_submit` | GA4 form funnel |
| `contact_form_error` | GA4 form error reporting |
| `generate_lead` | GA4 key event and Google Ads conversion |
| `email_click` | Engagement and optional secondary conversion |
| `phone_click` | Engagement and optional secondary conversion |
| `whatsapp_click` | Engagement and optional secondary conversion |
| `consultation_click` | Consultation funnel |
| `linkedin_click` | Social engagement |
| `outbound_click` | Outbound engagement |
| `language_change` | Language engagement |

Create one Custom Event trigger per event used by a tag.

## 6. Conversion tracking

`generate_lead` is emitted only after the Cloudflare Worker confirms that the
contact form was accepted and Resend accepted the email request. Failed forms do
not send `generate_lead`.

Use one conversion path:

1. Mark `generate_lead` as a key event in GA4.
2. Link Google Ads and GA4.
3. Import the GA4 key event into Google Ads.
4. Trigger any Google Ads conversion tag only from the `generate_lead` event.

Do not add a second direct Google Ads conversion call to the application. This
prevents duplicate conversion counts.

## 7. Consent requirements in GTM

Configure tag consent settings:

| Tool | Required consent |
| --- | --- |
| GTM container | Analytics or Marketing |
| GA4 | Analytics |
| Microsoft Clarity | Analytics |
| Google Ads | Marketing |
| Advertising measurement | Marketing |
| Contact form Worker | Necessary only |

The website pushes `consent_update` after every preference change so GTM can
update consent-aware tags.

## 8. Search Console

Set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` to the Google Search Console token
when using HTML meta-tag verification. DNS verification in Search Console is
preferred for the domain-level property.

Confirm after every production deployment:

- `/sitemap.xml` returns 200.
- `/robots.txt` returns 200 and links the sitemap.
- Canonical URLs use `https://pixelandcode.ae`.
- Localhost and preview hosts are not indexed.

## 9. Privacy and legal review

The `/privacy` and `/cookie-policy` pages contain technical disclosures for the
current implementation. They intentionally include review notices because
retention periods, lawful bases, provider terms and jurisdiction-specific
requirements must be reviewed by qualified legal counsel.

## 10. Verification checklist

Before publishing a GTM container:

1. Test with analytics and marketing rejected.
2. Confirm no GA4 or Clarity request is made after rejection.
3. Accept analytics and confirm one `page_view`.
4. Navigate between pages and confirm one page view per route.
5. Submit a contact form and confirm `contact_form_submit` then
   `generate_lead`.
6. Force a form error and confirm no `generate_lead`.
7. Confirm dataLayer events contain no names, emails, phone numbers or message
   text.
8. Confirm Clarity masks all contact-form fields.
9. Run `npm run test`, `npm run lint`, `npx tsc --noEmit` and `npm run build`.
