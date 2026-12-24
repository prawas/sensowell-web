# Sensowell

The Sensowell website. It presents the Forma sleep topper and lets visitors send a message.

Live site: [sensowell-web.vercel.app](https://sensowell-web.vercel.app)

## What a README is for

Yes. A README should say what the project is, which tools it uses, how to run it, and how the main parts work. It is the first page someone reads. It does not need every line of code.

## Tools

- [Next.js](https://nextjs.org) 16, with the App Router (`app/`)
- React 19 and TypeScript
- Tailwind CSS 4, for colours, spacing and layout
- [Three.js](https://threejs.org), for the 3D topper
- Nodemailer, to send the contact form

## Run it on your computer

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other commands:

```bash
npm run build
npm start
npm run lint
```

## Contact form

The form sends mail through the `info@sensowell.com` mailbox. The password must stay secret, so it lives in `.env.local`, which is not committed:

```bash
CONTACT_EMAIL_PASSWORD=your-mailbox-password
```

On Vercel, add the same name under Environment Variables. Without it, the form cannot send.

## How the site works

- `app/` holds the pages. The homepage is `app/page.tsx`.
- Shared pieces, such as the navbar and footer, live in `components/`.
- Words for English, Dutch and German live in `lib/language.tsx`.
- Site settings, such as the footer links and the company address, live in `lib/site.ts`.

The homepage, from top to bottom:

1. Hero video
2. Mannequin, with labels for breathing, heart rate, sleep stages and movement
3. How it works
4. 3D topper, which opens and closes as you scroll
5. Reviews, only on your own computer while the reviews are still examples
6. Built for… photos
7. Last panel, which slides over the photos

A first visit starts in Dutch from the Netherlands, in German from Germany, Austria, Switzerland or Liechtenstein, and in English everywhere else. The flag in the navbar can change the language, and that choice is remembered.

The cart opens as a panel on the right. The shop is not connected yet, so the cart is empty.

## Pages that are not ready

`/toppers`, `/forma-natural-4`, `/forma-natural-7`, `/veloria-comfort` and `/sleep-app` show a short “coming soon” page.

## Before launch

- Real customer reviews, with photos those people agreed to. The example photos are not in this repository.
- An Impressum and terms page.
- Shop pages, once the products can be bought.
