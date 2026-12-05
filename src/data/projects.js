import dripxImg from "../assets/images/projects/dripx.webp";
import banglaTypeImg from "../assets/images/projects/banglatype.webp";
import sportshubImg from "../assets/images/projects/sportshub.webp";
import voicebridgeImg from "../assets/images/projects/voicebridge.webp";

export const projects = [
  {
    id: "dripx",
    name: "DripX — Multi-Channel Outreach & AI Agent",
    slug: "dripx",
    description:
      "Multi-channel cold outreach platform across Email and LinkedIn with a visual sequence builder, 0ms optimistic inbox replies, RFC 2822 email threading, a serverless MongoDB job queue, and a multi-provider AI agent.",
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
      "Email follow-ups often split into separate threads in Gmail and Outlook; fixed this by caching RFC 2822 Message-IDs on delivery and linking follow-ups with In-Reply-To and References headers.",
      "Eliminated inbox reply lag and N+1 dashboard queries using React 19 useOptimistic Server Actions, Suspense streaming, and workspace-scoped MongoDB $facet pipelines.",
      "Built a serverless MongoDB job queue triggered by cron to run follow-ups reliably without paid worker infrastructure, alongside an AES-256-GCM encrypted BYOK AI agent with approval guardrails.",
    ],
    future_plans: [
      "Add real-time webhook analytics and A/B subject-line testing per sequence node.",
      "Introduce bidirectional CRM sync for HubSpot and Pipedrive contacts.",
    ],
  },
  {
    id: "bangla-type",
    name: "BanglaType — Unicode-Safe Typing Platform",
    slug: "bangla-type",
    description:
      "Fast typing speed test and interactive alphabet trainer supporting English, Bangla Avro Phonetic, and Bangla Bijoy Bayanno with grapheme-safe comparison, live mechanical keyboard hints, 1v1 races, and leaderboards.",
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
      "Standard JavaScript string indexing breaks Bangla conjuncts and vowel signs apart; built a grapheme-cluster engine using Intl.Segmenter and NFC normalization so visual characters compare accurately.",
      "Solved mid-word phonetic backspace bugs in Avro by re-transliterating the Roman keystroke buffer on every key event, and built a pre-base vowel reordering buffer for classical Bijoy Bayanno.",
      "Kept typing responsive under rapid input by storing hot-path buffers in useRef, throttling WPM scans via requestAnimationFrame, and memoizing committed words.",
    ],
    future_plans: [
      "Expand custom practice passages with public user-submitted typing packs.",
      "Add WebSocket matchmaking lobbies for live multi-player Bangla races.",
    ],
  },
  {
    id: "sportshub",
    name: "SportsHub — Role-Based Club & Court Booking",
    slug: "sportshub",
    description:
      "Full-stack sports club management platform where users book court slots, administrators review and approve reservations, and members complete Stripe payments with promotional coupons.",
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
      "Separated User, Member, and Admin permissions using Firebase Authentication and JWT route guards so regular users cannot invoke admin booking or approval endpoints.",
      "Prevented double-booked court slots with server-side slot approval validation and Stripe checkout with promotional coupon verification.",
      "Kept court availability and payment history synchronized across views using MongoDB REST APIs and TanStack Query caching.",
    ],
    future_plans: [
      "Add recurring weekly court reservations and automated email reminders.",
      "Introduce coach scheduling and tournament bracket tracking.",
    ],
  },
  {
    id: "voice-bridge",
    name: "VoiceBridge — Real-Time Speech Translation",
    slug: "voice-bridge",
    description:
      "Real-time multilingual speech-to-speech web app that captures spoken audio, streams context-aware Gemini translations over Server-Sent Events, and speaks the translated result aloud.",
    image_url: voicebridgeImg,
    live_link: "https://voicebridge.web.app/",
    github_link: "https://github.com/redoy49/voice-bridge",
    tech_stack: [
      "React",
      "TypeScript",
      "Supabase",
      "Gemini API",
      "Server-Sent Events",
      "Tailwind CSS",
    ],
    challenges: [
      "Reduced perceived translation delay by streaming Gemini responses back to the browser via Server-Sent Events (SSE) inside Supabase Edge Functions instead of waiting for full completions.",
      "Bridged browser Web Speech Recognition and SpeechSynthesis APIs with automatic language detection and Supabase Auth session management.",
    ],
    future_plans: [
      "Add persistent conversation transcripts with searchable session history.",
      "Integrate optional ultra-natural neural TTS voices for noisy environments.",
    ],
  },
];
