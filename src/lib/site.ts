// Single place to edit company details.
export const site = {
  name: "Choyoni",
  meaning: "The chosen one",
  tagline: "Chosen for Excellence",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://choyoni.com").replace(
    /\/$/,
    "",
  ),
  email: "admin@choyoni.com",
  phone: "+91 7602003397",
  title:
    "Digital, Media & Influencer Marketing, plus Software for Growing Businesses",
  description:
    "Digital, media and influencer marketing for small companies, startups and manufacturers: social media, content, video, ads and influencer campaigns that bring real customers. Plus custom software, LMS, onboarding and AI when you are ready to run smarter.",
  ogDescription:
    "Influencer campaigns, social media, content and ads that get small businesses seen and chosen. Plus software and AI for manufacturers and non-IT startups.",
  keywords: [
    "digital marketing agency",
    "influencer marketing",
    "influencer marketing agency",
    "social media marketing",
    "media marketing",
    "content marketing",
    "video production",
    "performance marketing",
    "lead generation",
    "B2B marketing for small companies",
    "marketing for startups",
    "marketing for manufacturers",
    "software for manufacturing",
    "custom software development",
    "LMS development",
    "employee onboarding software",
    "AI solutions for business",
    "business automation",
  ],
};

const digits = site.phone.replace(/\D/g, "");

export const telHref = `tel:+${digits}`;

export function mailFor(service?: string) {
  const subject = service ? `Enquiry: ${service}` : "Enquiry from your website";
  const lines = [
    "Hello,",
    "",
    "I found your website and would like to discuss a project for my business.",
    "",
  ];
  if (service) lines.push(`I am interested in: ${service}`);
  lines.push(
    "Business need: [write your business need here]",
    "",
    "Please get in touch.",
    "",
    "Thanks,",
    "[your name]",
  );
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\r\n"))}`;
}

function waText(service?: string) {
  const lines = [
    "Hello! I found your website and would like to discuss a project for my business.",
    "",
  ];
  if (service) lines.push(`I am interested in: ${service}`);
  lines.push(
    "Business need: [write your business need here]",
    "",
    "Name: [your name]",
  );
  return encodeURIComponent(lines.join("\n"));
}

// Web link: opens WhatsApp Web on desktop, or the app / a download page on mobile.
export function waFor(service?: string) {
  return `https://wa.me/${digits}?text=${waText(service)}`;
}

// App-only link: opens the installed WhatsApp app, does nothing if it is missing.
export function waAppFor(service?: string) {
  return `whatsapp://send?phone=${digits}&text=${waText(service)}`;
}

// Props for any "talk to us" link. Without JavaScript, and on desktop, the
// link opens `href`. On a phone, ContactRouter tries the WhatsApp app first
// and falls back to email when WhatsApp is not installed.
export function contactProps(service?: string, href = mailFor(service)) {
  return {
    href,
    "data-wa": waAppFor(service),
    "data-mail": mailFor(service),
  };
}

export type IconName =
  | "globe"
  | "code"
  | "bolt"
  | "chip"
  | "megaphone"
  | "star"
  | "shield"
  | "book"
  | "users"
  | "sparkles"
  | "video"
  | "target"
  | "factory"
  | "rocket";

type Offer = {
  icon: IconName;
  title: string;
  text: string;
  ask: string;
  featured?: boolean;
};

// Who we work with. Each card points to the section built for them.
export const audiences = [
  {
    icon: "rocket" as IconName,
    eyebrow: "Need more customers?",
    title: "Small companies & startups",
    text: "Software companies , growing manufacturers and startups that need to be seen, trusted and chosen by the right buyers.",
    points: [
      "Influencer campaigns",
      "Social media & content",
      "Ads & lead generation",
    ],
    href: "/marketing",
    cta: "See marketing services",
  },
  {
    icon: "factory" as IconName,
    eyebrow: "Need software?",
    title: "Manufacturers & non-IT startups",
    text: "You know your business, not code. We build the software you need, explain it in plain language and look after it after launch.",
    points: ["Custom business software", "LMS & onboarding", "AI & automation"],
    href: "/software",
    cta: "See software services",
  },
];

// Main offer.
export const marketing: Offer[] = [
  {
    icon: "star",
    title: "Influencer marketing",
    text: "We find creators your buyers already follow and trust, then plan and run the whole campaign, from brief to final report.",
    ask: "Influencer marketing",
    featured: true,
  },
  {
    icon: "megaphone",
    title: "Social media & content",
    text: "Regular posts, reels and stories that keep your brand in front of customers, written and designed for you.",
    ask: "Social media and content",
  },
  {
    icon: "target",
    title: "Ads & lead generation",
    text: "Ads on Google and social media aimed at people ready to buy, so your spend turns into enquiries, not just views.",
    ask: "Ads and lead generation",
  },
  {
    icon: "video",
    title: "Video & media production",
    text: "Product videos, factory and team stories, and short-form clips that explain what you do and why it matters.",
    ask: "Video and media production",
  },
  {
    icon: "users",
    title: "B2B & LinkedIn marketing",
    text: "For software firms and manufacturers selling to other businesses: a stronger LinkedIn presence and content that wins trust.",
    ask: "B2B and LinkedIn marketing",
  },
  {
    icon: "globe",
    title: "Website & Google presence",
    text: "A fast website and a strong Google profile, so people who hear about you can find you, trust you and get in touch.",
    ask: "Website and Google presence",
  },
];

// Second offer, for manufacturers and non-IT startups.
export const software: Offer[] = [
  {
    icon: "code",
    title: "Custom business software",
    text: "Software built around how you work: billing, stock, orders, customer records and more, running safely in the cloud.",
    ask: "Custom software for my business",
  },
  {
    icon: "factory",
    title: "Software for manufacturing",
    text: "Track production, inventory, quality checks and dispatch in one place, instead of spreadsheets and paper.",
    ask: "Software for my manufacturing business",
  },
  {
    icon: "book",
    title: "LMS and learning platforms",
    text: "A learning platform for your courses or team training, with organized lessons, learner progress and reporting.",
    ask: "LMS and learning platform development",
  },
  {
    icon: "users",
    title: "Onboarding tools",
    text: "Make employee or customer onboarding easier with guided steps, digital forms and clear progress tracking.",
    ask: "Onboarding tools for my business",
  },
  {
    icon: "bolt",
    title: "Business automation",
    text: "Let software handle the repetitive work, like invoices, reminders and reports, so your team can focus on customers.",
    ask: "Business automation",
  },
  {
    icon: "chip",
    title: "IoT solutions",
    text: "Connected sensors that let you keep an eye on machines, stock, deliveries or energy use, right from your phone.",
    ask: "IoT solutions",
  },
];

export const shifts = [
  {
    title: "They search before they call",
    text: "Buyers look you up, compare and read before they decide. If you are hard to find, they choose someone who isn't.",
  },
  {
    title: "They trust who they see",
    text: "People follow the brands in their feeds and the creators they trust. If they never see you, they buy from someone they have seen.",
  },
  {
    title: "Small teams can win too",
    text: "You don't need a big budget to compete. The right influencers, content and ads put a small company in front of the right buyers.",
  },
];

export const work = [
  {
    tag: "Health-tech · Mobile app",
    name: "ReadMyRhythm",
    text: "A heart-health service where people upload ECG recordings from their smartwatch or home device and get them reviewed by a cardiologist, without an in-person appointment.",
    href: "https://readmyrhythm.com/",
    host: "readmyrhythm.com",
    gradient: "linear-gradient(135deg,#F6B73C,#F2784B 55%,#B07CFF)",
    icon: "pulse",
  },
  {
    tag: "Web platform · Golf & turf",
    name: "Turf Assistant",
    text: "One software for all turf operations: scheduling, labor, equipment, expenses, chemical applications and mapping for golf courses and sports turf.",
    href: "https://turfassistant.com/",
    host: "turfassistant.com",
    gradient: "linear-gradient(135deg,#4FD1C5,#3B82F6 55%,#8B5CF6)",
    icon: "leaf",
  },
] as const;

export const pillars = [
  {
    title: "Fair, competitive pricing",
    text: "Clear quotes with no hidden extras. Big-company quality, at a price that makes sense for businesses of any size.",
  },
  {
    title: "Focused on real results",
    text: "Campaigns aimed at enquiries and sales, not just likes. Software that does exactly what your business needs, today and as you grow.",
  },
  {
    title: "Support that doesn't end at launch",
    text: "Many agencies hand it over and disappear. We stay: improving campaigns, fixing problems, making updates and helping you grow for as long as you need us.",
    highlight: true,
  },
];

export const steps = [
  {
    title: "Tell us what you need",
    text: "Send a quick email or WhatsApp message. More customers or smoother operations, just tell us your goal.",
  },
  {
    title: "We explain and quote",
    text: "We walk you through the options in plain language and give you a clear, fair price.",
  },
  {
    title: "We create, you review",
    text: "You approve every campaign, post and feature along the way, so the result is what you wanted.",
  },
  {
    title: "We launch, then keep improving",
    text: "We go live, track what works and keep improving it as your business grows.",
  },
];

export const clients = [
  "General Motors",
  "National Grid",
  "IQGEO",
  "Comcast",
  "Tata Consultancy Services",
];

export const aiUses: {
  icon: IconName;
  title: string;
  text: string;
  ask: string;
}[] = [
  {
    icon: "sparkles",
    title: "AI assistants for your customers",
    text: "A chat assistant on your website or WhatsApp that answers common questions at any hour and hands over to your team when a person is needed.",
    ask: "An AI assistant for my customers",
  },
  {
    icon: "bolt",
    title: "AI that does the paperwork",
    text: "Read invoices, forms and emails, pull out the details and fill in your systems, so nobody retypes data by hand.",
    ask: "AI to automate documents and data entry",
  },
  {
    icon: "code",
    title: "AI inside the tools you already use",
    text: "Add smart search, summaries, suggestions and drafting to your existing software, instead of replacing it.",
    ask: "AI features inside my existing software",
  },
  {
    icon: "book",
    title: "An assistant that knows your business",
    text: "Let your team ask questions in plain language and get answers from your own documents, policies and past work.",
    ask: "An AI assistant trained on my business documents",
  },
  {
    icon: "users",
    title: "AI for training and onboarding",
    text: "Personalised learning paths, instant answers for new joiners and quizzes built from your own material, inside your LMS.",
    ask: "AI for training and onboarding",
  },
  {
    icon: "globe",
    title: "AI for marketing and growth",
    text: "Faster content, clearer reports and sharper targeting, with a person always checking the result before it goes out.",
    ask: "AI for marketing and growth",
  },
];
