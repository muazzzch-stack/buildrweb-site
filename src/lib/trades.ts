export type Trade = {
  slug: string;
  plural: string; // "plumbers"
  singular: string; // "plumber"
  title: string;
  description: string;
  h1: [string, string];
  intro: string;
  searches: string[];
  searchNote: string;
  features: { title: string; body: string }[];
  demo: { label: string; href: string; note: string };
  faqs: { q: string; a: string }[];
};

const COMMON_FAQS = (singular: string): Trade["faqs"] => [
  {
    q: `How much does a ${singular} website cost?`,
    a: "The standard WordPress build is £350 setup plus £39 a month, which covers hosting, maintenance and small edits. A premium animated build is available from £850 setup plus £39 a month. You get a fixed price before we start.",
  },
  {
    q: "Will my website show up on Google straight away?",
    a: "No honest agency can promise that. A new site usually takes weeks to start appearing and months to build up. We set up the local SEO foundations (page titles, service pages, speed, schema and Google Business Profile guidance) so you are in the best position to rank.",
  },
  {
    q: `I already have a Facebook page. Do I still need a website?`,
    a: `Yes. A Facebook page is easy to find only if people already know your name. A website ranks for searches like "${singular} near me", shows your services and prices clearly, and gives customers a call or enquiry button that works.`,
  },
];

export const TRADES: Trade[] = [
  {
    slug: "websites-for-plumbers",
    plural: "plumbers",
    singular: "plumber",
    title: "Websites for Plumbers UK | Fast, Local, Built to Get Calls | BuildrWeb",
    description:
      "Websites for UK plumbers and heating engineers from £350 setup. Fast, mobile-first sites built to rank locally and turn searches like emergency plumber near me into phone calls.",
    h1: ["Websites for", "plumbers."],
    intro:
      "When a pipe bursts or a boiler stops working, people search on their phone and call the first plumber that looks trustworthy. BuildrWeb builds fast, mobile-first websites for UK plumbers and heating engineers that show up locally and make calling you a one-tap job.",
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
    demo: { label: "See the plumbing demo website", href: "https://plumbing-demo.buildrweb.com/", note: "A sample plumbing site. It is a concept, not a real company." },
    faqs: [
      ...COMMON_FAQS("plumber"),
      { q: "Can the website show my Gas Safe registration?", a: "Yes. We place your registration number, insurance and any trade body badges in the header area and on the contact page, so customers can check them." },
    ],
  },
  {
    slug: "websites-for-electricians",
    plural: "electricians",
    singular: "electrician",
    title: "Websites for Electricians UK | Rank Locally, Win More Jobs | BuildrWeb",
    description:
      "Professional websites for UK electricians from £350 setup. Show your NICEIC or NAPIT registration, list EICR, rewires and EV chargers, and get found for electrician near me searches.",
    h1: ["Websites for", "electricians."],
    intro:
      "Homeowners and landlords want an electrician they can trust, not just the cheapest. A clear, fast website that shows your qualifications, the work you do and how to book you helps you win the jobs you actually want. BuildrWeb builds these for UK electricians.",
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
    demo: { label: "See the electrician demo website", href: "https://electrician.buildrweb.com/", note: "Kestrel Electrical is a sample site. It is a concept, not a real company." },
    faqs: [
      ...COMMON_FAQS("electrician"),
      { q: "Can you add my NICEIC or NAPIT badge?", a: "Yes, as long as you are registered. Send us your registration details and we will add the badge and a link where customers can verify it." },
    ],
  },
  {
    slug: "websites-for-roofers",
    plural: "roofers",
    singular: "roofer",
    title: "Websites for Roofers UK | Show Your Work, Get More Enquiries | BuildrWeb",
    description:
      "Websites for UK roofers from £350 setup. Photo-led pages for roof repairs, flat roofs and re-roofing, built to rank locally and bring in quote requests.",
    h1: ["Websites for", "roofers."],
    intro:
      "Roofing is a high-trust, high-value job. Customers want to see real work before they let someone on their roof. BuildrWeb builds photo-led, fast websites for UK roofers that show your projects, explain your services and make asking for a quote easy.",
    searches: ["roof repair near me", "flat roof replacement", "leaking roof emergency", "re-roofing cost", "chimney and lead flashing repair"],
    searchNote: "Roof problems are urgent and expensive, so people compare several roofers online. A strong site gets you onto the shortlist.",
    features: [
      { title: "Before and after galleries", body: "Real photos of your jobs, organised by type of work, because proof beats promises." },
      { title: "Pages for each roofing service", body: "Repairs, flat roofs, re-roofing, guttering and fascias each get a page, so you can rank for each search." },
      { title: "Trust signals", body: "Insurance, guarantees, trade body membership and customer reviews placed next to the quote button." },
      { title: "Area pages", body: "Pages for the towns you cover, written for real local searches rather than keyword stuffing." },
      { title: "Quote form that works", body: "Customers describe the problem and you can reply with a proper idea of the job before you drive out." },
      { title: "Fast on mobile", body: "Lightweight pages that target 95+ PageSpeed, even with photo galleries." },
    ],
    demo: { label: "See the roofing demo website", href: "https://roofing.buildrweb.com/", note: "Ashdown Roofing is a sample site. It is a concept, not a real company." },
    faqs: [
      ...COMMON_FAQS("roofer"),
      { q: "Can I show lots of project photos without slowing the site down?", a: "Yes. We compress and size images properly, so galleries stay quick on a phone." },
    ],
  },
  {
    slug: "websites-for-locksmiths",
    plural: "locksmiths",
    singular: "locksmith",
    title: "Websites for Locksmiths UK | Look Trustworthy, Get More Calls | BuildrWeb",
    description:
      "Websites for UK locksmiths from £350 setup. Stand out from rogue locksmith adverts with a trusted, fast website that ranks for emergency locksmith near me and gets calls.",
    h1: ["Websites for", "locksmiths."],
    intro:
      "People locked out of their home are stressed and wary of rogue locksmiths. A genuine local website with a real address, clear pricing guidance and proper credentials helps you stand out from the advert-heavy results. BuildrWeb builds these for UK locksmiths.",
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
    demo: { label: "See our sample websites", href: "/#work", note: "Browse the sample trade websites on our homepage. They are concepts, not real companies." },
    faqs: [
      ...COMMON_FAQS("locksmith"),
      { q: "How do I stand out from fake locksmith adverts?", a: "Show a real local address, real photos, your insurance and any accreditation, and keep your Google Business Profile accurate. Customers and Google both reward a genuine local presence." },
    ],
  },
];

export const getTrade = (slug: string) => TRADES.find((t) => t.slug === slug)!;
