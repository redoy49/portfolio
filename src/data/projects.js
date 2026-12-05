import dripxImg from "../assets/images/projects/dripx.png";
import banglaTypeImg from "../assets/images/projects/banglatype.png";
import sportshubImg from "../assets/images/projects/sportshub.png";
import voicebridgeImg from "../assets/images/projects/voicebridge.png";

export const projects = [
  {
    id: "dripx",
    name: "DripX | Multi-Channel Outreach & AI Agent",
    slug: "dripx",
    description:
      "Multi-channel cold outreach platform for Email and LinkedIn sequences with a unified inbox, 0ms optimistic replies, and an embedded multi-model AI outreach agent.",
    image_url: dripxImg,
    live_link: "https://dripx-loops.vercel.app/",
    github_link: "https://github.com/redoy49/dripx",
    tech_stack: [
      "Next.js 16",
      "React 19",
      "MongoDB",
      "Vercel AI SDK",
      "Google OAuth 2.0",
      "Tailwind CSS",
    ],
    challenges: [
      "Email follow-ups often split into separate threads in Gmail and Outlook; fixed this by caching RFC 2822 Message-ID headers on delivery and chaining replies with In-Reply-To and References.",
      "Eliminated inbox reply lag and N+1 dashboard queries using React 19 useOptimistic Server Actions, Suspense streaming, and workspace-scoped MongoDB $facet aggregations.",
      "Built a zero-infra serverless job queue on MongoDB with cron triggers alongside an AES-256-GCM encrypted BYOK AI agent with human-in-the-loop approval guardrails.",
    ],
    future_plans: [
      "Add A/B subject-line testing per sequence step with conversion tracking.",
      "Introduce webhook integrations and CRM sync for HubSpot and Pipedrive.",
    ],
  },
  {
    id: "bangla-type",
    name: "BanglaType | Unicode-Safe Typing Platform",
    slug: "bangla-type",
    description:
      "Typing speed test and interactive alphabet trainer supporting English, Bangla Avro Phonetic, and Bangla Bijoy Bayanno with live WPM/CPM analytics, 1v1 races, and global leaderboards.",
    image_url: banglaTypeImg,
    live_link: "https://bangla-types.vercel.app/",
    github_link: "https://github.com/redoy49/bangla-type",
    tech_stack: [
      "Next.js 16",
      "TypeScript",
      "React 19",
      "Tailwind CSS",
      "Motion",
      "Vitest",
    ],
    challenges: [
      "Standard JS string indexing splits Bangla conjuncts and vowel signs apart; built a grapheme-cluster engine using Intl.Segmenter and NFC normalization so multi-codepoint glyphs compare accurately.",
      "Solved mid-word phonetic backspace edge cases in Avro by re-transliterating the Roman buffer from scratch on every key event, and built a pre-base vowel reordering buffer for classical Bijoy.",
      "Kept keystrokes responsive under rapid typing by storing hot-path buffers in useRef, throttling stats via requestAnimationFrame, and memoizing committed words.",
    ],
    future_plans: [
      "Add custom paragraph import and shareable race room presets.",
      "Expand Bangla dictionary rules for rare conjuncts and literary passages.",
    ],
  },
  {
    id: "sportshub",
    name: "SportsHub | Sports Club Management System",
    slug: "sportshub",
    description:
      "Full-stack sports club management app with role-based dashboards for Users, Members, and Admins, interactive court reservations, coupon support, and Stripe checkout.",
    image_url: sportshubImg,
    live_link: "https://athletohub.web.app/",
    github_link: "https://github.com/redoy49/sportshub",
    github_server_link: "https://github.com/redoy49/sportshub-server",
    tech_stack: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Firebase Auth",
      "Stripe",
      "TanStack Query",
      "Tailwind CSS",
    ],
    challenges: [
      "Separated User, Member, and Admin privileges using Firebase Auth and JWT route guards so members cannot hit admin booking or approval endpoints.",
      "Prevented double-booked court slots with server-side slot validation, automated price calculation, and Stripe payment verification with promotional coupons.",
      "Kept court availability, booking status, and payment history synchronized across views using MongoDB REST APIs and TanStack Query caching.",
    ],
    future_plans: [
      "Add recurring weekly court passes and automated email booking reminders.",
      "Introduce tournament bracket scheduling for club members.",
    ],
  },
  {
    id: "voice-bridge",
    name: "VoiceBridge | Real-Time Speech Translation",
    slug: "voice-bridge",
    description:
      "Real-time multilingual voice translation app that captures speech in one language, streams Gemini AI translations via Server-Sent Events, and speaks the result aloud.",
    image_url: voicebridgeImg,
    live_link: "https://voicebridge.web.app/",
    github_link: "https://github.com/redoy49/voice-bridge",
    tech_stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Supabase Edge Functions",
      "Gemini API",
      "Web Speech API",
    ],
    challenges: [
      "Reduced perceived translation delay by streaming Gemini responses incrementally over Server-Sent Events (SSE) rather than waiting for full completions.",
      "Coordinated browser SpeechRecognition input, language detection, and SpeechSynthesis playback without overlapping audio triggers.",
      "Isolated Gemini API calls inside Supabase Edge Functions protected by Supabase Auth so client credentials are never exposed.",
    ],
    future_plans: [
      "Add persistent searchable conversation transcripts and offline phrasebooks.",
      "Integrate higher-fidelity neural TTS voices for natural regional accents.",
    ],
  },
];
