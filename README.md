# QuickKit

QuickKit is a responsive online-tools website built with Next.js, TypeScript and browser-based processing. Most tools run locally in the visitor's browser; no QuickKit backend is required for the current toolset.

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Included tools

- Percentage calculator
- Age calculator
- Discount calculator
- EMI calculator
- GST calculator
- Salary gross-monthly estimator
- Word counter
- Character counter
- Case converter
- Unit converter (length, weight, temperature)
- Image resizer
- Image compressor
- JPG to PNG converter
- PDF merge
- PDF split / page extraction
- QR code generator

## Privacy approach

Image and PDF operations use browser APIs and `pdf-lib` in the browser. Selected files are not sent to a QuickKit server by these tools. The website does not save calculator or text inputs. The browser's own memory and temporary object URLs are used while processing.

## Optional environment variables

Create `.env.local` only when ready to configure these values:

```env
NEXT_PUBLIC_SITE_URL=https://your-real-domain.example
NEXT_PUBLIC_CONTACT_EMAIL=your-monitored-contact-email
NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-your-approved-publisher-id
NEXT_PUBLIC_ADSENSE_SLOT=your-ad-unit-slot-id
```

Do not set AdSense values or publish ads until Google has approved the site and the relevant ad units are configured. `AdSlot` remains hidden when no publisher ID is set.

## Before public launch

- Replace the example site URL with the actual domain.
- Publish a monitored contact address.
- Review and customise the draft Privacy Policy and Terms of Use for the actual hosting, analytics and advertising services used.
- Configure the approved AdSense publisher ID and ad-unit slot in the hosting environment only after Google approval. Ad slots remain disabled unless both values are present.
- Test file sizes, mobile browsers and accessibility on real devices.
- Review all calculations and legal copy for the intended audience.

## Deployment

The app can be deployed to Vercel or another host that supports Next.js. Add the environment variables above in the hosting dashboard after configuring the real domain and services.


## Recently added tools
- CGPA Calculator: credit-weighted grade-point average on a 10-point scale.
- Images to PDF: combines JPG, PNG and WebP images into an A4 PDF in the selected order.

Both tools process inputs locally in the visitor's browser. The CGPA formula is a general weighted average; users should confirm their institution's grading rules.


## Interface update
The app now uses a persistent desktop sidebar, a simplified tools-first homepage, larger readable typography, and a compact horizontal category navigation on mobile.


## Contact and privacy updates (December 14, 2026)

- QuickKit Support: quickkit.contact@gmail.com (used as the fallback contact address).
- The Contact page and footer display a mailto link for support and privacy requests.
- Image and PDF upload tools display a browser-processing privacy notice.
- The Privacy Policy now describes the intended local file-processing behavior and identifies Netlify hosting. Review this policy again before enabling analytics or advertising, and ensure it matches the services actually enabled.
- Set `NEXT_PUBLIC_CONTACT_EMAIL` and `NEXT_PUBLIC_SITE_URL` in the hosting provider if you want to override the built-in defaults.
