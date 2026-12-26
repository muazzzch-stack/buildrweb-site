export type Block = { h2?: string; p: string[]; list?: string[] };
export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO
  read: string;
  blocks: Block[];
  cta: { text: string; href: string };
};

export const POSTS: Post[] = [
  {
    slug: "ai-receptionist-vs-answering-service",
    title: "AI Receptionist vs Answering Service for Plumbers",
    description: "Missing calls while you are on a job? Compare an AI receptionist with a live answering service for a small plumbing or home service company.",
    date: "2026-12-27",
    read: "3 min read",
    cta: { text: "See websites for plumbers", href: "/websites-for-plumbers" },
    blocks: [
      { p: ["If you run a small plumbing company, you cannot always pick up. Voicemail is easy to hang up on. The two common fixes are a live answering service and an AI receptionist."] },
      { h2: "Live answering service", p: ["A person answers in your company name, takes a message and passes it on. Plans are usually priced by the minute or by the call."], list: ["A real person, which some callers prefer.", "Better at unusual or upset callers.", "Cost rises with call volume."] },
      { h2: "AI receptionist", p: ["Software answers, says it is an AI, asks your questions and sends you the details. Ours costs $99 a month with 200 minutes included, then $0.35 per extra minute, on top of the website plan."], list: ["Answers at any hour.", "Asks the same questions every time.", "Can mishear names or addresses, so key details should be repeated back."] },
      { h2: "Which should you pick?", p: ["If many of your callers need a calm human, choose a live service. If most calls are simple job requests and you mainly need the details captured, an AI receptionist is worth trying. In both cases, tell callers if calls are recorded. Some states require everyone on the call to agree."] },
    ],
  },
  {
    slug: "does-a-plumber-need-a-website",
    title: "Does a Plumber Need a Website in 2026?",
    description: "Do US plumbers still need a website when they have Facebook and referrals? Here is what a website does that social pages cannot.",
    date: "2026-12-27",
    read: "3 min read",
    cta: { text: "See websites for plumbers", href: "/websites-for-plumbers" },
    blocks: [
      { p: ["Short answer: yes, if you want customers who do not already know you. Referrals and Facebook are good, but they mostly reach people in your circle. A website reaches the person who just searched for a plumber on their phone."] },
      { h2: "What a website does that Facebook cannot", p: ["A Facebook page is rented space. The layout is not yours, and many customers will not log in to look at it. A website shows up in Google, opens without an account and works as your storefront."], list: ["It can rank for local searches such as \"emergency plumber in [your city]\".", "It shows your services, service area, license and insurance in one place.", "It gives customers a tap-to-call button and a request form.", "It builds trust, because people check a company before they let someone into their home."] },
      { h2: "What a good plumber website needs", p: ["It does not need to be complicated. It needs to be quick, clear and easy to use on a phone."], list: ["A tappable phone number on every page.", "A page for each main service, such as water heaters and drain cleaning.", "The cities you cover.", "License, insurance, reviews and photos of your work.", "A fast load time."] },
      { h2: "Do not forget your Google Business Profile", p: ["Your profile is the listing that appears on the map for local searches. Set it up alongside your website and keep it accurate."] },
    ],
  },
  {
    slug: "how-much-does-a-roofing-website-cost",
    title: "How Much Does a Roofing Company Website Cost?",
    description: "What a small US roofing company should ask before paying for a website: the usual options, our prices and the ongoing costs people forget.",
    date: "2026-12-27",
    read: "3 min read",
    cta: { text: "See websites for roofers", href: "/websites-for-roofers" },
    blocks: [
      { p: ["Prices vary a lot, and it is not always clear what you are paying for. Here is a plain guide."] },
      { h2: "The three usual routes", p: ["Ask for a written price with any of them."], list: ["Website builders: low monthly fee, but you do the writing, photos and setup yourself.", "Freelancers and small studios: price depends on design and number of pages.", "Larger agencies: often a higher monthly commitment than a small roofer needs."] },
      { h2: "What we charge", p: ["BuildrWeb charges $799 once for setup and $49 a month for hosting, maintenance and small changes. An AI receptionist is $99 a month extra with 200 minutes included, then $0.35 per extra minute."] },
      { h2: "Costs people forget", p: ["Ask about these before you agree to anything:"], list: ["Domain renewal.", "Whether edits cost extra.", "Whether the site is built for local search.", "Whether you can take your site elsewhere if you leave.", "Page speed, since a slow site loses visitors."] },
    ],
  },
  {
    slug: "google-business-profile-checklist-for-contractors",
    title: "Google Business Profile Checklist for Contractors",
    description: "A short checklist to set up your Google Business Profile so local customers can find your contracting business on Google Maps.",
    date: "2026-12-27",
    read: "3 min read",
    cta: { text: "Get a website that works with it", href: "/#contact" },
    blocks: [
      { p: ["When someone searches for \"electrician near me\", Google often shows a map with a few local businesses first. Those listings come from Google Business Profiles. A complete profile is one of the most useful free things a contractor can do."] },
      { h2: "The checklist", p: ["Work through these in order."], list: ["Claim or create your profile at business.google.com and verify it.", "Choose the right main category, such as Plumber, Electrician or Roofing contractor.", "Add every service you offer, with a short description.", "Set your service area to the cities you actually cover.", "Add your phone number and website.", "Add accurate hours, including emergency availability if you offer it.", "Upload real photos of your work, truck and team.", "Ask customers for honest reviews and reply to every one politely."] },
      { h2: "Keep it consistent", p: ["Your business name, phone number and website should match across Google, your website and your social pages."] },
    ],
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);
