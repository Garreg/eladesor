# Eladesor

Commercial website for the Eladesor group at [eladesor.co.uk](https://eladesor.co.uk).

The site introduces four divisions, lists the ventures that are live, and accepts enquiries. Company registration, VAT and a street address are not published, because those details are not confirmed here. They can be added later.

## Scripts

```bash
npm install
npm run dev
npm run build
npm run lint
npm run typecheck
```

## Enquiry email

The contact form posts to `/api/contact`. Delivery uses [Resend](https://resend.com) when these environment variables are set in the preview or hosting project:

- `RESEND_API_KEY`
- `CONTACT_TO_EMAIL`
- `CONTACT_FROM_EMAIL` (a sender on a domain verified with Resend)

If any of them is missing, the form still validates and says clearly that the enquiry was not sent. Do not put a personal email address in the repository, the pages, or client code. Set the recipient only as an environment variable.

## Theme

The default appearance is dark. The header switch stores `light` or `dark` in `localStorage` under `eladesor-theme`.
