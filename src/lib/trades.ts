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

/** US prices, in one place so every page agrees. */
export const PRICES = {
  setup: "$799",
  monthly: "$49",
  voice: "$99",
  minutes: "200",
  extraMinute: "$0.35",
  automation: "$199",
  automationMinute: "$0.45",
};

const DEMO_NOTE = "The demo website is a concept to show what we build. It is not a real company.";

const commonFaqs = (singular: string, plural: string): Trade["faqs"] => [
  {
    q: `How much does a ${singular} website cost?`,
    a: `${PRICES.setup} once for setup, then ${PRICES.monthly} a month for hosting, maintenance and small changes. An AI receptionist is an extra ${PRICES.voice} a month with ${PRICES.minutes} minutes included, then ${PRICES.extraMinute} per extra minute. AI automations are ${PRICES.automation} a month plus a setup fee, then ${PRICES.automationMinute} per extra minute.`,
  },
  {
    q: "Will my website show up on Google right away?",
    a: "No honest agency can promise that. A new site usually takes weeks to start appearing and months to build up. We set up the local SEO basics (page titles, service pages, speed, schema and Google Business Profile guidance) so you are in a good position to rank.",
  },
  {
    q: "Do I need a website if I already have a Facebook page?",
    a: `A Facebook page mostly helps people who already know your name. A website can rank in local searches, shows your services clearly and gives customers a call button and a request form, which helps ${plural} win new customers.`,
  },
  {
    q: "What is an AI receptionist?",
    a: "It is an AI voice agent that answers your phone when you cannot. It tells the caller it is an AI, takes their details, answers common questions, and books or passes on the job. You decide what it says and what it does.",
  },
];

export const TRADES: Trade[] = [
  {
    slug: "websites-for-plumbers",
    plural: "plumbers",
    singular: "plumber",
    label: "Plumbers",
    title: "Affordable Plumber Websites & AI Receptionist | BuildrWeb",
    description:
      "Affordable websites for plumbers: $799 setup, $49 a month. Add an AI receptionist that answers missed calls and takes job details for US plumbing companies.",
    h1: ["Websites for", "plumbers."],
    intro:
      "When a pipe bursts or the water heater quits, people search on their phone and call the first plumber who looks trustworthy. BuildrWeb builds fast, mobile-first websites for US plumbing companies, and can add an AI receptionist so a missed call does not become a lost job while you are under a sink.",
    searches: ["emergency plumber near me", "water heater replacement [your city]", "drain cleaning near me", "sewer line repair", "slab leak repair"],
    searchNote: "Customers search for the job and the city. Your site needs a page for each service and area you cover so Google knows when to show you.",
    features: [
      { title: "Tap-to-call on every page", body: "A call button stays on screen on phones, so a customer with a leak never has to hunt for your number." },
      { title: "A page for each service", body: "Water heaters, drain cleaning, sewer lines and repiping each get their own page, which is how you show up for specific searches." },
      { title: "Local SEO basics", body: "Page titles, service-area wording, schema markup and Google Business Profile guidance set up from day one." },
      { title: "Trust that shows", body: "License number, insurance, reviews and real photos of your work, placed where a worried customer looks first." },
      { title: "Estimate request form", body: "A short form goes straight to your email, with a confirmation message for the customer." },
      { title: "Built to be fast", body: "Lightweight pages that target 95+ PageSpeed, because slow sites lose emergency callers." },
    ],
    ai: {
      voice: "You are often on a job and cannot pick up. The AI receptionist answers, asks what the problem is and the ZIP code, and takes the caller's name and number, so you can call back the most urgent job first.",
      automations: ["Confirm every request by email, or by text where the customer agrees", "Send appointment reminders to cut no-shows", "Alert you right away when an urgent job comes in", "Ask happy customers for a Google review after the job"],
    },
    demo: { label: "See the plumber demo website", href: "https://plumber.buildrweb.com/", note: DEMO_NOTE },
    faqs: [
      ...commonFaqs("plumber", "plumbers"),
      { q: "Can the website show my plumbing license?", a: "Yes. We place your state or local license number and insurance details where customers can see and check them." },
    ],
  },
  {
    slug: "websites-for-electricians",
    plural: "electricians",
    singular: "electrician",
    label: "Electricians",
    title: "Electrician Websites & AI Receptionist | BuildrWeb",
    description:
      "Websites for US electrical contractors that show your license and bring in estimate requests: $799 setup, $49 a month. Optional AI receptionist for missed calls.",
    h1: ["Websites for", "electricians."],
    intro:
      "Homeowners want an electrician they can trust, not just the cheapest one. A clear, fast website that shows your license and your work helps you win the jobs you want. BuildrWeb builds these for US electricians, and adds an AI receptionist so calls are answered even when you are on site.",
    searches: ["electrician near me", "electrical panel upgrade", "EV charger installation [your city]", "generator hookup", "whole house rewiring"],
    searchNote: "Each type of job is its own search. A dedicated page for panels, EV chargers and generators gives you a chance to show up for all of them.",
    features: [
      { title: "License up front", body: "License number, insurance and certifications placed where customers can see them without digging." },
      { title: "Pages for your best-paying jobs", body: "Panel upgrades, rewiring, EV chargers and generators each get a clear page and an estimate button." },
      { title: "Residential and commercial paths", body: "Different customers want different things. The site speaks to both without getting confusing." },
      { title: "Local SEO basics", body: "Service-area wording, page titles, schema and Google Business Profile guidance set up properly." },
      { title: "Estimate request form", body: "Requests land in your inbox with the job type and ZIP code already filled in." },
      { title: "Fast on phones", body: "Lightweight pages built to target 95+ PageSpeed, since so many local searches happen on a phone." },
    ],
    ai: {
      voice: "When you are on a ladder or working in a panel, you cannot take calls. The AI receptionist answers, finds out what the job is, and takes the caller's details so nothing is lost.",
      automations: ["Confirm estimate requests within seconds", "Follow up on estimates that have not had a reply", "Remind customers about scheduled visits", "Add every new request to a simple tracker so you can see the pipeline"],
    },
    demo: { label: "See the electrician demo website", href: "https://electrician.buildrweb.com/", note: DEMO_NOTE },
    faqs: [
      ...commonFaqs("electrician", "electricians"),
      { q: "Can you show my electrical license?", a: "Yes. Send us your license details and we will add them, with a link to the state or local lookup page where one exists." },
    ],
  },
  {
    slug: "websites-for-roofers",
    plural: "roofers",
    singular: "roofer",
    label: "Roofers",
    title: "Website Design for Small Roofing Companies | BuildrWeb",
    description:
      "Photo-led websites for small roofing companies: $799 setup, $49 a month. Show your work, collect estimate requests and add an AI receptionist for missed calls.",
    h1: ["Websites for", "roofers."],
    intro:
      "A roof is a big, expensive decision. Homeowners want to see real work before they let someone climb up there. BuildrWeb builds photo-led, fast websites for small US roofing companies, and adds an AI receptionist so calls are answered while your crew is on a roof.",
    searches: ["roof repair near me", "roof replacement [your city]", "emergency roof tarping", "storm damage roof inspection", "metal roofing contractor"],
    searchNote: "Roof problems are urgent and costly, so people compare several companies online. A strong site helps you get onto their shortlist.",
    features: [
      { title: "Before and after galleries", body: "Real photos of your jobs, sorted by type of work, because proof beats promises." },
      { title: "Pages for each roofing service", body: "Repairs, replacement, storm damage, metal and gutters each get a page." },
      { title: "Trust signals", body: "License, insurance, warranties and customer reviews placed next to the estimate button." },
      { title: "City pages", body: "Pages for the cities you cover, written for real people rather than stuffed with keywords." },
      { title: "Estimate request form", body: "Customers describe the problem, so you have an idea of the job before you drive out." },
      { title: "Fast on phones", body: "Lightweight pages that target 95+ PageSpeed, even with photo galleries." },
    ],
    ai: {
      voice: "You cannot answer the phone on a roof. The AI receptionist takes the call, asks whether it is a leak, a repair or a replacement, and records the address so you can plan your day.",
      automations: ["Reply to every estimate request within seconds", "Follow up with homeowners who have not answered your estimate", "Send a reminder the day before an inspection", "Ask for a review once the job is finished"],
    },
    demo: { label: "See the roofing demo website", href: "https://roofing.buildrweb.com/", note: DEMO_NOTE },
    faqs: [
      ...commonFaqs("roofer", "roofers"),
      { q: "Can I show lots of project photos without slowing the site down?", a: "Yes. We compress and size images properly, so galleries stay quick on a phone." },
    ],
  },
  {
    slug: "websites-for-waterproofing-contractors",
    plural: "waterproofing contractors",
    singular: "waterproofing contractor",
    label: "Waterproofing",
    title: "Waterproofing Contractor Website Design | BuildrWeb",
    description:
      "Website design for basement waterproofing and foundation contractors: $799 setup, $49 a month. Explain the fix, collect estimate requests and catch missed calls.",
    h1: ["Websites for", "waterproofing."],
    intro:
      "A wet basement worries people, and most do not know what is causing it. A clear website that explains the problem and shows how you fix it helps them trust you. BuildrWeb builds these for US waterproofing and foundation contractors, and adds an AI receptionist so calls after a heavy rain do not go unanswered.",
    searches: ["basement waterproofing [your city]", "wet basement repair", "crawl space encapsulation", "sump pump installation", "foundation crack repair"],
    searchNote: "People often search for the symptom, such as water in the basement. Pages that answer those questions in plain words can bring in customers before they know which company to call.",
    features: [
      { title: "A page for each problem", body: "Wet basements, crawl spaces, sump pumps and foundation cracks each get their own page." },
      { title: "Explain the fix", body: "Simple steps and photos that show what you do and why, so the estimate makes sense." },
      { title: "Trust signals", body: "License, insurance, warranty terms and reviews placed beside the request button." },
      { title: "Local SEO basics", body: "Service-area wording, page titles, schema and Google Business Profile guidance set up properly." },
      { title: "Inspection request form", body: "Homeowners say where the water is and when it shows up, so your first call is useful." },
      { title: "Fast on phones", body: "Lightweight pages that target 95+ PageSpeed." },
    ],
    ai: {
      voice: "Calls often come in bunches after a storm. The AI receptionist answers, asks where the water is and how urgent it is, and passes you a short summary.",
      automations: ["Confirm every inspection request", "Remind homeowners before the visit", "Follow up on estimates that have gone quiet", "Ask for a review after the job"],
    },
    demo: { label: "See the insulation demo website", href: "https://insulation.buildrweb.com/", note: DEMO_NOTE },
    faqs: [...commonFaqs("waterproofing contractor", "waterproofing contractors")],
  },
  {
    slug: "websites-for-remodelers",
    plural: "remodelers",
    singular: "remodeler",
    label: "Remodelers",
    title: "Remodeler & Builder Website Design | BuildrWeb",
    description:
      "Websites for remodelers and home builders that show finished projects and bring in estimate requests: $799 setup, $49 a month. Optional AI receptionist.",
    h1: ["Websites for", "remodelers."],
    intro:
      "Homeowners spend a lot on remodeling, so they check a contractor carefully before getting in touch. A solid website with real projects, clear services and proof you are reliable helps you win bigger jobs. BuildrWeb builds these for US remodelers and builders, and adds an AI receptionist so calls are answered while you are on site.",
    searches: ["remodeling contractor near me", "kitchen remodel [your city]", "bathroom remodel contractor", "home addition builder", "basement finishing"],
    searchNote: "Big projects mean long research. People compare several contractors, so detailed project pages help you stand out from a Facebook page and a phone number.",
    features: [
      { title: "Project pages", body: "Each major job gets photos, what was done and the city, which shows your standards and helps local search." },
      { title: "Pages for each type of work", body: "Kitchens, bathrooms, additions, basements and decks each get a clear page." },
      { title: "Trust signals", body: "License, insurance, warranties and customer reviews placed beside the request button." },
      { title: "How a project runs", body: "A simple outline from estimate to completion, so customers know what working with you is like." },
      { title: "Local SEO basics", body: "Service-area wording, page titles, schema and Google Business Profile guidance set up properly." },
      { title: "Project request form", body: "Visitors describe the project, location and rough timing, so you can sort serious requests quickly." },
    ],
    ai: {
      voice: "You cannot answer the phone on a busy job site. The AI receptionist picks up, asks what the project is, where it is and when the customer wants to start, and passes you a clear summary.",
      automations: ["Send an instant reply to every request", "Follow up on estimates that have gone quiet", "Remind customers about site visits", "Collect reviews after completion"],
    },
    demo: { label: "See the builder demo website", href: "https://builder.buildrweb.com/", note: DEMO_NOTE },
    faqs: [
      ...commonFaqs("remodeler", "remodelers"),
      { q: "Can the website show my past projects?", a: "Yes. Each major project can have its own page with photos and a short description." },
    ],
  },
  {
    slug: "websites-for-landscapers",
    plural: "landscapers",
    singular: "landscaper",
    label: "Landscapers",
    title: "Websites for Landscapers & Landscape Designers | BuildrWeb",
    description:
      "Image-led websites for landscapers and landscape designers: $799 setup, $49 a month. Show your yards, collect estimate requests and catch missed calls.",
    h1: ["Websites for", "landscapers."],
    intro:
      "Landscaping is a visual business. People choose a company by the yards they have seen. BuildrWeb builds fast websites for US landscapers and landscape designers that put your projects first, and adds an AI receptionist so calls are answered while you are on a job.",
    searches: ["landscaper near me", "landscape design [your city]", "paver patio installation", "retaining wall contractor", "backyard renovation"],
    searchNote: "Most people start by searching in their area and then browse photos. A site that loads quickly and shows your best work helps win the request.",
    features: [
      { title: "Project galleries", body: "Large, fast-loading photos of finished yards, grouped by style so visitors find work like theirs." },
      { title: "Pages for each service", body: "Design, patios, retaining walls, planting and maintenance each get their own page." },
      { title: "Your process explained", body: "A simple step-by-step from first visit to finished yard." },
      { title: "Local SEO basics", body: "Service-area wording, page titles, schema and Google Business Profile guidance set up properly." },
      { title: "Estimate request form", body: "Visitors share their yard, ideas and ZIP code, so your first call is useful." },
      { title: "Fast with lots of photos", body: "Images sized and compressed properly, so pages stay quick on a phone." },
    ],
    ai: {
      voice: "While you are measuring a yard or running equipment, the AI receptionist answers the phone, asks what the caller wants, and notes a time for a visit for you to confirm.",
      automations: ["Send a confirmation after a visit is booked", "Remind clients before a site visit", "Follow up on estimates after a week", "Ask for a review and permission to feature the finished yard"],
    },
    demo: { label: "See the landscaping demo website", href: "https://garden-design.buildrweb.com/", note: DEMO_NOTE },
    faqs: [
      ...commonFaqs("landscaper", "landscapers"),
      { q: "Can I show lots of project photos without slowing the site down?", a: "Yes. We size and compress images properly, so galleries stay quick even on mobile data." },
    ],
  },
  {
    slug: "websites-for-locksmiths",
    plural: "locksmiths",
    singular: "locksmith",
    label: "Locksmiths",
    title: "Locksmith Website Design & AI Receptionist | BuildrWeb",
    description:
      "Websites for local locksmiths that look genuine next to lead-generation ads: $799 setup, $49 a month. Optional AI receptionist answers calls you miss.",
    h1: ["Websites for", "locksmiths."],
    intro:
      "People who are locked out are stressed and wary of scams. A genuine local website with your name, license where your state requires one, and real photos helps you stand out. BuildrWeb builds these for US locksmiths, and adds an AI receptionist so a missed call does not become a lost job.",
    searches: ["emergency locksmith near me", "locked out of house", "car key replacement [your city]", "rekey locks", "24 hour locksmith"],
    searchNote: "Many emergency searches go to paid ads and directories. A well-built local site and Google Business Profile can bring in customers without paying for every click.",
    features: [
      { title: "Tap-to-call everywhere", body: "A call button on every page, so a locked-out customer reaches you in one tap." },
      { title: "Look local and genuine", body: "Your real name, service area, photos, insurance and license details." },
      { title: "Clear pricing guidance", body: "Explaining what affects the price builds trust and filters out time-wasters." },
      { title: "Pages for each service", body: "Lockouts, rekeying, car keys and commercial work each get their own page." },
      { title: "Local SEO basics", body: "Service-area wording, schema and Google Business Profile guidance set up properly." },
      { title: "Fast on phones", body: "Lightweight pages that target 95+ PageSpeed for emergency searches." },
    ],
    ai: {
      voice: "A locked-out customer will call the next locksmith if you do not answer. The AI receptionist picks up right away, takes the location and the type of lock, and passes you the details.",
      automations: ["Acknowledge every request right away", "Alert you the moment an emergency request arrives", "Send a follow-up after the job", "Ask for a Google review"],
    },
    demo: { label: "See the locksmith demo website", href: "https://locksmith.buildrweb.com/", note: DEMO_NOTE },
    faqs: [
      ...commonFaqs("locksmith", "locksmiths"),
      { q: "How do I stand out from fake locksmith ads?", a: "Show your real business name, real photos, your insurance and any license, and keep your Google Business Profile accurate." },
    ],
  },
  {
    slug: "websites-for-dentists",
    plural: "dentists",
    singular: "dentist",
    label: "Dentists",
    title: "Dental Practice Website Design | BuildrWeb",
    description:
      "Clear, fast websites for US dental practices with simple appointment requests: $799 setup, $49 a month. Treatment pages, local SEO basics and accessible design.",
    h1: ["Websites for", "dentists."],
    intro:
      "Patients choose a dentist on trust and convenience. A calm, clear website that explains your treatments and makes it simple to ask for an appointment helps a new patient pick your practice. BuildrWeb builds these for US dental practices.",
    searches: ["dentist near me", "emergency dentist", "teeth whitening [your city]", "dental implants", "dentist accepting new patients"],
    searchNote: "New patients compare practices online before they call. Treatment pages and clear information help you appear for the specific treatments they want.",
    features: [
      { title: "Treatment pages", body: "Cleanings, whitening, implants, orthodontics and emergency care each get a clear page." },
      { title: "Meet the team", body: "Photos and short bios, because people want to know who they will see." },
      { title: "Easy appointment requests", body: "A clear way to ask for an appointment, with details for new and emergency patients." },
      { title: "Trust details", body: "License details, memberships and patient reviews placed where visitors look for reassurance." },
      { title: "Local SEO basics", body: "Service-area wording, page titles, schema and Google Business Profile guidance set up properly." },
      { title: "Accessible and fast", body: "Clear text, good contrast and quick loading on phones." },
    ],
    ai: {
      voice: "An AI receptionist can cover routine questions such as hours and directions when the front desk is busy. Anything that involves patient health information needs a signed HIPAA business associate agreement and HIPAA-eligible tools first, and we will not set it up without them. It never gives clinical advice.",
      automations: ["Remind your team about follow-ups", "Send general office information to new inquiries", "Ask for a review after a visit", "Keep patient health information inside your own HIPAA-compliant systems"],
    },
    demo: { label: "See the dentist demo website", href: "https://dentist.buildrweb.com/", note: DEMO_NOTE },
    faqs: [
      ...commonFaqs("dentist", "dentists"),
      { q: "Is the AI receptionist HIPAA compliant?", a: "Our standard setup is not offered as HIPAA compliant. If calls would involve patient health information, a signed business associate agreement and HIPAA-eligible services are needed first. Ask us before you decide." },
    ],
  },
];

export const getTrade = (slug: string) => TRADES.find((t) => t.slug === slug)!;
