export type Trade = {
  slug: string;
  plural: string; // "plumbers"
  singular: string; // "plumber"
  label: string; // footer / link label
  title: string;
  description: string;
  h1: [string, string];
  intro: string;
  searches: string[];
  searchNote: string;
  features: { title: string; body: string }[];
  ai: { voice: string; automations: string[] };
  demo: { label: string; href: string; note: string };
  faqs: { q: string; a: string }[];
};

const DEMO_NOTE = "The demo website is a concept to show what we build. It is not a real company.";

const commonFaqs = (singular: string, plural: string): Trade["faqs"] => [
  {
    q: `How much does a ${singular} website cost?`,
    a: `It depends on how many pages you need and whether you want extras such as an AI voice agent or automations. Send us a message with a few details about your business and we will give you a clear, fixed quote before we start.`,
  },
  {
    q: "Will my website show up on Google straight away?",
    a: "No honest agency can promise that. A new site usually takes weeks to start appearing and months to build up. We set up the local SEO foundations (page titles, service pages, speed, schema and Google Business Profile guidance) so you are in the best position to rank.",
  },
  {
    q: `Do I need a website if I already have a Facebook page?`,
    a: `Yes. A Facebook page mostly helps people who already know your name. A website can rank for local searches, shows your services clearly and gives customers a call or enquiry button that works, which is what ${plural} need to win new customers.`,
  },
  {
    q: "What is an AI voice agent?",
    a: "It is an AI receptionist that answers your phone when you cannot. It can take a caller's details, answer common questions, and book or pass on the job. You decide what it says and what it does, and it never replaces you for the work itself.",
  },
];

export const TRADES: Trade[] = [
  {
    slug: "websites-for-plumbers",
    plural: "plumbers",
    singular: "plumber",
    label: "Plumbers",
    title: "Websites, AI Voice Agents & Automation for Plumbers UK | BuildrWeb",
    description:
      "Fast local websites for UK plumbers and heating engineers, plus AI voice agents that answer calls and automations that follow up on enquiries. Built to get found and get calls.",
    h1: ["Websites for", "plumbers."],
    intro:
      "When a pipe bursts or a boiler stops working, people search on their phone and call the first plumber that looks trustworthy. BuildrWeb builds fast, mobile-first websites for UK plumbers and heating engineers, and can add an AI voice agent and automations so no call or enquiry gets missed while you are under a sink.",
    searches: ["emergency plumber near me", "boiler repair in [your town]", "blocked drain plumber", "central heating engineer", "leak repair"],
    searchNote: "Customers search for the job and the town. Your site needs a page for each service and area you cover so Google knows when to show you.",
    features: [
      { title: "Tap-to-call on every page", body: "A call button stays on screen on mobile so a customer with a leak never has to hunt for your number." },
      { title: "A page for each service", body: "Boiler repairs, drainage, bathrooms and heating each get their own page, which is how you rank for specific searches." },
      { title: "Local SEO foundations", body: "Page titles, service-area wording, schema markup and Google Business Profile guidance set up from day one." },
      { title: "Trust that shows", body: "Gas Safe number, insurance, reviews and real photos of your work placed where a nervous customer looks first." },
      { title: "Quote form that works", body: "A short enquiry form sends straight to your email or phone, with a confirmation message for the customer." },
      { title: "Built to be fast", body: "Lightweight pages that target 95+ PageSpeed, because slow sites lose emergency customers." },
    ],
    ai: {
      voice: "You are often on a job and cannot answer. An AI voice agent picks up, asks what the problem is and the postcode, and takes the caller's name and number, so you can call back the right job first.",
      automations: ["Text the customer straight away to confirm you have their enquiry", "Send appointment reminders to cut no-shows", "Alert you instantly when an urgent job comes in", "Ask happy customers for a Google review after the job"],
    },
    demo: { label: "See the plumber demo website", href: "https://plumber.buildrweb.com/", note: DEMO_NOTE },
    faqs: [
      ...commonFaqs("plumber", "plumbers"),
      { q: "Can the website show my Gas Safe registration?", a: "Yes. We place your registration number, insurance and any trade body badges in the header area and on the contact page, so customers can check them." },
    ],
  },
  {
    slug: "websites-for-electricians",
    plural: "electricians",
    singular: "electrician",
    label: "Electricians",
    title: "Websites, AI Voice Agents & Automation for Electricians UK | BuildrWeb",
    description:
      "Professional websites for UK electricians that show your NICEIC or NAPIT registration and rank locally, plus AI voice agents and automations that capture every enquiry.",
    h1: ["Websites for", "electricians."],
    intro:
      "Homeowners and landlords want an electrician they can trust, not just the cheapest. A clear, fast website that shows your qualifications and the work you do helps you win the jobs you want. BuildrWeb builds these for UK electricians, and adds AI voice agents and automations so enquiries are answered and followed up, even when you are on site.",
    searches: ["electrician near me", "EICR certificate", "fuse board upgrade", "EV charger installation", "rewire quote"],
    searchNote: "Landlords search for EICR, homeowners for rewires and EV chargers. A dedicated page for each type of job lets you rank for all of them.",
    features: [
      { title: "Qualifications up front", body: "NICEIC, NAPIT or other scheme badges, plus insurance, placed where customers can see them without scrolling." },
      { title: "Pages for your best-paying jobs", body: "EICRs, consumer unit upgrades, rewires and EV chargers each get a clear page and a quote button." },
      { title: "Landlord and homeowner paths", body: "Different customers want different things. The site speaks to both without getting confusing." },
      { title: "Local SEO foundations", body: "Service-area wording, page titles, schema and Google Business Profile guidance set up properly." },
      { title: "Quote form that works", body: "Enquiries land in your inbox with the job type and postcode already filled in." },
      { title: "Fast on mobile", body: "Lightweight pages built to target 95+ PageSpeed, since most searches happen on a phone." },
    ],
    ai: {
      voice: "When you are up a ladder or working in a consumer unit, you cannot take calls. An AI voice agent answers, finds out what the job is, and captures the caller's details so nothing is lost.",
      automations: ["Send landlords an automatic reminder when an EICR is due for renewal", "Confirm quote requests by text or email within seconds", "Chase quotes that have not had a reply", "Add every new enquiry to a simple tracker so you can see the pipeline"],
    },
    demo: { label: "See the electrician demo website", href: "https://electrician.buildrweb.com/", note: DEMO_NOTE },
    faqs: [
      ...commonFaqs("electrician", "electricians"),
      { q: "Can you add my NICEIC or NAPIT badge?", a: "Yes, as long as you are registered. Send us your registration details and we will add the badge and a link where customers can verify it." },
    ],
  },
  {
    slug: "websites-for-roofers",
    plural: "roofers",
    singular: "roofer",
    label: "Roofers",
    title: "Websites, AI Voice Agents & Automation for Roofers UK | BuildrWeb",
    description:
      "Photo-led websites for UK roofers that rank locally and bring in quote requests, plus AI voice agents and automations that answer calls and chase enquiries.",
    h1: ["Websites for", "roofers."],
    intro:
      "Roofing is a high-trust, high-value job. Customers want to see real work before they let someone on their roof. BuildrWeb builds photo-led, fast websites for UK roofers, and adds AI voice agents and automations so every call is answered and every quote request is followed up.",
    searches: ["roof repair near me", "flat roof replacement", "leaking roof emergency", "re-roofing cost", "chimney and lead flashing repair"],
    searchNote: "Roof problems are urgent and expensive, so people compare several roofers online. A strong site gets you onto the shortlist.",
    features: [
      { title: "Before and after galleries", body: "Real photos of your jobs, organised by type of work, because proof beats promises." },
      { title: "Pages for each roofing service", body: "Repairs, flat roofs, re-roofing, guttering and fascias each get a page, so you can rank for each search." },
      { title: "Trust signals", body: "Insurance, guarantees, trade body membership and customer reviews placed next to the quote button." },
      { title: "Area pages", body: "Pages for the towns you cover, written for real local searches rather than keyword stuffing." },
      { title: "Quote form that works", body: "Customers describe the problem so you can reply with a proper idea of the job before you drive out." },
      { title: "Fast on mobile", body: "Lightweight pages that target 95+ PageSpeed, even with photo galleries." },
    ],
    ai: {
      voice: "You cannot answer the phone on a roof. An AI voice agent takes the call, asks whether it is a leak, a repair or a full re-roof, and records the address so you can plan your day.",
      automations: ["Reply to every quote request within seconds", "Follow up with customers who have not answered your quote", "Send a quick message the day before a survey or visit", "Request a review once the job is finished"],
    },
    demo: { label: "See the roofing demo website", href: "https://roofing.buildrweb.com/", note: DEMO_NOTE },
    faqs: [
      ...commonFaqs("roofer", "roofers"),
      { q: "Can I show lots of project photos without slowing the site down?", a: "Yes. We compress and size images properly, so galleries stay quick on a phone." },
    ],
  },
  {
    slug: "websites-for-locksmiths",
    plural: "locksmiths",
    singular: "locksmith",
    label: "Locksmiths",
    title: "Websites, AI Voice Agents & Automation for Locksmiths UK | BuildrWeb",
    description:
      "Trusted local websites for UK locksmiths that stand out from rogue adverts and rank for emergency locksmith searches, plus AI voice agents that answer every call.",
    h1: ["Websites for", "locksmiths."],
    intro:
      "People locked out of their home are stressed and wary of rogue locksmiths. A genuine local website with a real address and proper credentials helps you stand out from the advert-heavy results. BuildrWeb builds these for UK locksmiths, and adds AI voice agents so a missed call does not become a lost job.",
    searches: ["emergency locksmith near me", "locked out of house", "lock change after break-in", "uPVC door lock repair", "24 hour locksmith"],
    searchNote: "Most emergency searches go to paid adverts and directory listings. A well-built local site and Google Business Profile bring in customers without paying for every click.",
    features: [
      { title: "Tap-to-call everywhere", body: "A call button on every page so a locked-out customer reaches you in one tap." },
      { title: "Look genuine, not like a directory", body: "Your real name, local area, photos, insurance and credentials, so customers can tell you are a local business." },
      { title: "Clear pricing guidance", body: "Explaining what affects the price builds trust and filters out time-wasters." },
      { title: "Pages for each service", body: "Emergency lockouts, lock changes, uPVC and garage doors, and commercial work each get their own page." },
      { title: "Local SEO foundations", body: "Service-area wording, schema and Google Business Profile guidance set up properly." },
      { title: "Fast on mobile", body: "Lightweight pages that target 95+ PageSpeed for emergency searches on a phone." },
    ],
    ai: {
      voice: "A locked-out customer will call the next locksmith if you do not answer. An AI voice agent picks up straight away, takes the location and the type of lock, and passes you the details.",
      automations: ["Text an immediate acknowledgement to every caller", "Alert you the moment an emergency enquiry arrives", "Send a follow-up message after the job", "Ask for a Google review once the customer is back indoors"],
    },
    demo: { label: "See the locksmith demo website", href: "https://locksmith.buildrweb.com/", note: DEMO_NOTE },
    faqs: [
      ...commonFaqs("locksmith", "locksmiths"),
      { q: "How do I stand out from fake locksmith adverts?", a: "Show a real local address, real photos, your insurance and any accreditation, and keep your Google Business Profile accurate. Customers and Google both reward a genuine local presence." },
    ],
  },
  {
    slug: "websites-for-garden-designers",
    plural: "garden designers",
    singular: "garden designer",
    label: "Garden designers",
    title: "Websites, AI Voice Agents & Automation for Garden Designers UK | BuildrWeb",
    description:
      "Image-led websites for UK garden designers and landscapers that show your projects and rank locally, plus AI voice agents and automations that handle enquiries and bookings.",
    h1: ["Websites for", "garden designers."],
    intro:
      "Garden design is a visual business. People choose a designer by the gardens they have seen. BuildrWeb builds beautiful, fast websites for UK garden designers and landscapers that put your projects first, and adds AI voice agents and automations so enquiries are answered and consultations are booked while you are on site.",
    searches: ["garden designer near me", "garden design [your town]", "landscaping company", "patio and decking installation", "garden redesign"],
    searchNote: "Most people start by searching for a designer in their area and then browse images. A site that is quick to load and full of your best work wins the enquiry.",
    features: [
      { title: "Project galleries that sell", body: "Large, fast-loading photos of finished gardens, grouped by style so visitors find work like theirs." },
      { title: "Pages for each service", body: "Garden design, landscaping, patios, planting and maintenance each get their own page." },
      { title: "Your process explained", body: "A simple step-by-step from first consultation to finished garden, so customers know what to expect." },
      { title: "Local SEO foundations", body: "Area wording, page titles, schema and Google Business Profile guidance set up properly." },
      { title: "Consultation request form", body: "Visitors share their garden size, ideas and postcode so your first call is productive." },
      { title: "Fast with lots of images", body: "Images sized and compressed properly, so pages stay quick on a phone." },
    ],
    ai: {
      voice: "While you are measuring a plot or planting, an AI voice agent answers the phone, asks about the garden and what the caller wants, and can book a consultation slot for you to confirm.",
      automations: ["Send a confirmation and a short questionnaire after a consultation is booked", "Remind clients before a site visit", "Follow up on quotes after a week", "Ask for a review and permission to feature the finished garden"],
    },
    demo: { label: "See the garden design demo website", href: "https://garden-design.buildrweb.com/", note: DEMO_NOTE },
    faqs: [
      ...commonFaqs("garden designer", "garden designers"),
      { q: "Can I show lots of project photos without slowing the site down?", a: "Yes. We size and compress images properly, so galleries stay quick even on mobile data." },
    ],
  },
  {
    slug: "websites-for-dentists",
    plural: "dentists",
    singular: "dentist",
    label: "Dentists",
    title: "Websites, AI Voice Agents & Automation for Dentists UK | BuildrWeb",
    description:
      "Clean, trustworthy websites for UK dental practices that rank locally and make booking easy, plus AI voice agents and automations that answer calls and reduce missed appointments.",
    h1: ["Websites for", "dentists."],
    intro:
      "Patients choose a dentist on trust and convenience. A calm, clear website that explains your treatments and makes booking simple helps a new patient pick your practice. BuildrWeb builds these for UK dental practices, and adds AI voice agents and automations so phones are answered when reception is busy and appointments are confirmed.",
    searches: ["dentist near me", "emergency dentist", "teeth whitening", "dental implants", "private dentist in [your town]"],
    searchNote: "New patients compare practices online before they ring. Treatment pages and clear information help you appear for the specific treatments they want.",
    features: [
      { title: "Treatment pages", body: "Check-ups, whitening, implants, orthodontics and emergency care each get a clear page patients can understand." },
      { title: "Meet the team", body: "Photos and short bios of your dentists, hygienists and reception, because people want to know who they will see." },
      { title: "Easy booking", body: "A clear way to request an appointment, with details of new patient and emergency appointments." },
      { title: "Registration and trust details", body: "GDC registration numbers, accreditations and patient reviews placed where visitors look for reassurance." },
      { title: "Local SEO foundations", body: "Area wording, page titles, schema and Google Business Profile guidance set up properly." },
      { title: "Accessible and fast", body: "Clear text, good contrast and quick loading on phones, so every patient can use the site." },
    ],
    ai: {
      voice: "When reception is busy with patients, an AI voice agent can answer routine calls, share opening hours, take new patient details and request appointment slots for your team to confirm. It does not give clinical advice.",
      automations: ["Send appointment reminders to reduce missed appointments", "Send new patient forms before a first visit", "Prompt patients when a check-up is due", "Ask for a review after a visit"],
    },
    demo: { label: "See the dentist demo website", href: "https://dentist.buildrweb.com/", note: DEMO_NOTE },
    faqs: [
      ...commonFaqs("dentist", "dentists"),
      { q: "Does the AI voice agent give medical advice?", a: "No. It handles routine tasks such as opening hours, new patient details and appointment requests, and passes anything clinical or urgent to your team. You set its limits." },
    ],
  },
  {
    slug: "websites-for-builders",
    plural: "builders",
    singular: "builder",
    label: "Builders",
    title: "Websites, AI Voice Agents & Automation for Builders UK | BuildrWeb",
    description:
      "Professional websites for UK builders and building contractors that show your projects and rank for extensions, loft conversions and renovations, plus AI voice agents and automations.",
    h1: ["Websites for", "builders."],
    intro:
      "Customers spend a lot on building work, so they check a builder carefully before getting in touch. A solid website with real projects, clear services and proof you are reliable helps you win bigger jobs. BuildrWeb builds these for UK builders, and adds AI voice agents and automations so enquiries are answered and followed up while you are on site.",
    searches: ["builders near me", "house extension builders", "loft conversion", "kitchen extension cost", "home renovation contractor"],
    searchNote: "Big projects mean long searches. People compare several builders, so a site with detailed project pages stands out from a Facebook page and a phone number.",
    features: [
      { title: "Project case studies", body: "Each major job gets a page with photos, what was done and the area, which helps you rank and shows your standards." },
      { title: "Pages for each type of work", body: "Extensions, lofts, renovations, new builds and refurbishments each get a clear page." },
      { title: "Trust signals", body: "Insurance, accreditations, guarantees and customer reviews placed beside the enquiry button." },
      { title: "How a project runs", body: "A simple outline from quote to completion, so customers know what working with you is like." },
      { title: "Local SEO foundations", body: "Area wording, page titles, schema and Google Business Profile guidance set up properly." },
      { title: "Enquiry form for bigger jobs", body: "Visitors describe the project, location and rough timing so you can qualify leads quickly." },
    ],
    ai: {
      voice: "You cannot answer the phone on a busy site. An AI voice agent picks up, asks what the project is, where it is and when the customer wants to start, and passes you a clear summary.",
      automations: ["Send an instant acknowledgement to every enquiry", "Follow up on quotes that have gone quiet", "Remind customers about site visits and meetings", "Collect reviews and testimonials after completion"],
    },
    demo: { label: "See the builder demo website", href: "https://builder.buildrweb.com/", note: DEMO_NOTE },
    faqs: [
      ...commonFaqs("builder", "builders"),
      { q: "Can the website show my past projects?", a: "Yes. Each major project can have its own page with photos and a short description, which also helps your local search visibility." },
    ],
  },
];

export const getTrade = (slug: string) => TRADES.find((t) => t.slug === slug)!;
