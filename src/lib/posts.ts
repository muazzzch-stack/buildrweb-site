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
    slug: "does-a-plumber-need-a-website",
    title: "Does a Plumber Need a Website in 2026?",
    description: "Do UK plumbers and other tradespeople still need a website when they have Facebook and word of mouth? Here is what a website does that social pages cannot.",
    date: "2026-12-18",
    read: "4 min read",
    cta: { text: "See websites for plumbers", href: "/websites-for-plumbers" },
    blocks: [
      { p: ["Short answer: yes, if you want customers who do not already know you. Word of mouth and Facebook are good, but they only reach people who are already in your circle. A website reaches the person who has just searched for a plumber on their phone."] },
      { h2: "What a website does that Facebook cannot", p: ["A Facebook page is rented space. The layout is not yours, the page rarely shows up for searches like \"boiler repair near me\", and many customers will not log in to look at it. A website shows up in Google, loads without an account and works as your online shopfront."], list: ["It can rank for local searches such as \"emergency plumber in [your town]\".", "It shows your services, areas, prices guidance and credentials in one place.", "It gives customers a tap-to-call button and an enquiry form that works.", "It builds trust, because people check a business before they let it into their home."] },
      { h2: "How people actually choose a tradesperson", p: ["Even when someone is recommended a plumber, they often look them up before they call. If nothing comes up, or only a half-finished social page, some will move on to the next name. A clear website with your Gas Safe number, insurance and real photos removes that doubt."] },
      { h2: "What a good tradesperson website needs", p: ["It does not need to be complicated. It needs to be quick, clear and easy to use on a phone."], list: ["A phone number that is tappable on every page.", "A page for each main service, for example boiler repairs, leaks and bathrooms.", "The areas you cover, written for real towns and postcodes.", "Trust signals: registration numbers, insurance, reviews and photos of your work.", "A fast load time, because mobile visitors leave slow sites."] },
      { h2: "Do not forget your Google Business Profile", p: ["Your Google Business Profile is the listing that appears on the map when people search locally. Set it up properly alongside your website and keep it accurate. The two work together."] },
      { h2: "Bottom line", p: ["If you are happy with the work you have and never want more, you can skip it. If you want new customers without paying for every lead, a fast local website is one of the best investments a plumber can make."] },
    ],
  },
  {
    slug: "how-much-does-a-roofer-website-cost-uk",
    title: "How Much Does a Roofer Website Cost in the UK?",
    description: "What UK roofers and other tradespeople can expect to pay for a website: DIY builders, freelancers and agencies, plus the ongoing costs people forget.",
    date: "2026-12-18",
    read: "4 min read",
    cta: { text: "See websites for roofers", href: "/websites-for-roofers" },
    blocks: [
      { p: ["Website prices for UK tradespeople vary a lot, and it is not always clear what you are paying for. Here is a plain guide to the usual options and the costs that catch people out."] },
      { h2: "The three usual routes", p: ["Prices change, so treat these as rough guides and always ask for a fixed quote in writing."], list: ["DIY website builders: low monthly cost, but you do the writing, photos and SEO yourself, and many templates are slow or generic.", "Freelancers and small studios: usually a few hundred to a few thousand pounds, depending on the design and how many pages you need.", "Larger agencies: often more expensive, and more than a sole trader roofer needs."] },
      { h2: "Get a fixed quote", p: ["Whoever you choose, ask for a fixed quote in writing that says what is included. At BuildrWeb we quote a fixed price before we start, and we can also add an AI voice agent and automations if you want every call and enquiry handled."] },
      { h2: "The costs people forget", p: ["Setup is only part of the picture. Ask about these before you agree to anything:"], list: ["Hosting and domain name renewals.", "Who makes edits, and whether each change costs extra.", "Whether the site is built for local SEO or is just a pretty page.", "Whether you can take your site elsewhere if you leave.", "Page speed, since a slow site loses mobile visitors."] },
      { h2: "What a roofer website should include", p: ["Roofing is a high-trust job, so show your work. Aim for photos of real projects, a page for each service such as repairs and flat roofs, the areas you cover, insurance and guarantee details, and an easy way to request a quote."] },
      { h2: "How long until it pays back?", p: ["It depends on your area and how competitive it is. Roofing jobs are high value, so even a small number of extra enquiries can cover the cost. We do not promise rankings, because nobody honestly can, but we build the foundations so you are well placed."] },
    ],
  },
  {
    slug: "google-business-profile-checklist-for-tradespeople",
    title: "Google Business Profile Checklist for UK Tradespeople",
    description: "A quick checklist to set up your Google Business Profile so local customers find your trade business on Google Maps and in local search.",
    date: "2026-12-18",
    read: "3 min read",
    cta: { text: "Get a website that works with it", href: "/#contact" },
    blocks: [
      { p: ["When someone searches for \"electrician near me\", Google often shows a map with three local businesses before the normal results. Those listings come from Google Business Profiles. A complete, accurate profile is one of the most useful free things a tradesperson can do."] },
      { h2: "The checklist", p: ["Work through these in order. It takes about 30 minutes."], list: ["Claim or create your profile at business.google.com and verify it.", "Choose the right main category, for example Plumber, Electrician or Roofing contractor.", "Add every service you offer, with a short description of each.", "Set your service area to the towns you actually cover.", "Add your phone number and your website link.", "Add accurate opening hours, including emergency availability if you offer it.", "Upload real photos of your work, your van and yourself.", "Ask happy customers for reviews and reply to every review politely."] },
      { h2: "Keep it consistent", p: ["Your business name, phone number and website should match across your Google profile, your website and your social pages. Mismatched details confuse customers and can weaken your local visibility."] },
      { h2: "Why your website still matters", p: ["Your profile gets you onto the map. Your website is where customers check your services, credentials and work before they call. The two work best together."] },
    ],
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);
