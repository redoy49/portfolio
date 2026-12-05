# Mohin Ridoy — Developer Portfolio

Live site: [ridoy-web.vercel.app](https://ridoy-web.vercel.app/)

Personal portfolio for Mohin Ridoy (Full-Stack Web Developer), built with React 19, Vite, Tailwind CSS v4, DaisyUI, and Framer Motion. It brings together my background, core stack, education, downloadable resume, and detailed write-ups for my four main projects.

## Featured projects

- [DripX](https://dripx-loops.vercel.app/) ([repo](https://github.com/redoy49/dripx)) is a multi-channel outreach and AI agent platform with RFC 2822 email threading, optimistic UI inbox replies, and a MongoDB cron job queue.
- [BanglaType](https://bangla-types.vercel.app/) ([repo](https://github.com/redoy49/bangla-type)) is a Unicode-safe English and Bangla (Avro Phonetic and Bijoy Bayanno) typing platform with an interactive alphabet trainer and 1v1 races.
- [SportsHub](https://athletohub.web.app/) ([client](https://github.com/redoy49/sportshub), [server](https://github.com/redoy49/sportshub-server)) is a role-based sports club booking platform with Firebase Auth, JWT guards, court slot validation, and Stripe checkout.
- [VoiceBridge](https://voicebridge.web.app/) ([repo](https://github.com/redoy49/voice-bridge)) is a real-time speech-to-speech translator streaming Gemini responses over Server-Sent Events via Supabase Edge Functions.

## Tech stack

- React 19, React Router v7, Framer Motion
- Tailwind CSS v4, DaisyUI, React Icons
- Vite 7, EmailJS (contact form), Vercel (hosting and SPA rewrites)

## Getting started

```bash
git clone https://github.com/redoy49/portfolio.git
cd portfolio
npm install
npm run dev
```

Open `http://localhost:5173`. To enable the contact form locally, create a `.env` file with your EmailJS keys:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

To verify lint and production builds:

```bash
npm run lint
npm run build
```

## License

MIT License. See [LICENSE](./LICENSE).
