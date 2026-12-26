export type PrivacySection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  /** two-column reference rows: [label, explanation] */
  table?: [string, string][];
  closing?: string[];
};

export const LAST_UPDATED = "December 27, 2026";

export const SECTIONS: PrivacySection[] = [
  {
    title: "Who We Are",
    paragraphs: [
      "BuildrWeb (“we”, “us”, “our”) is a remote-first studio that designs, builds and maintains websites, AI receptionists and business automations for US contractors and local service businesses, including plumbers, electricians, roofers, waterproofing contractors, remodelers, landscapers, locksmiths, dentists, restaurants and real estate agents. BuildrWeb is operated by its founder, Muaz.",
      "We are a remote company, not a local one. We do not operate a physical office, shop front or studio that clients can visit. All of our work, including discovery, design, development, configuration of voice agents and automations, testing, handover and ongoing support, is carried out online and delivered remotely to clients in the United States. We are based in Lahore, Pakistan, outside the United States. Section 14 explains where personal information is processed.",
      "We decide how personal information is used for our own website, inquiries, clients and marketing. When we handle information for a client through a website, voice agent or automation we build, we act on that client's behalf as its service provider (see sections 2 and 8). Our privacy contact is:",
    ],
    bullets: ["Email: hello@buildrweb.com", "WhatsApp: +44 7916 999893", "Website: https://buildrweb.com"],
  },
  {
    title: "Scope and Who Is Responsible for What",
    paragraphs: [
      "This policy covers personal information collected through buildrweb.com, our contact form, email, WhatsApp and social media, and information we handle while building and running websites, AI voice agents and automations. The table below shows our role in each situation.",
    ],
    table: [
      ["You visit buildrweb.com or contact us", "We are responsible for your information. This policy is your privacy notice."],
      ["You are a prospective or current client", "We are responsible for your business and contact information, project files, invoices and messages."],
      ["You are a business we contact about our services", "We are responsible for that information. See section 15 for where it comes from and how to opt out."],
      ["You call, message or book through a client's website, voice agent or automation", "The client (the business you contacted) is responsible. We act as its service provider on its written instructions. The client's own privacy notice applies to you."],
      ["You administer a website, phone line or automation we build", "We are responsible for your account and access details, and a service provider for any customer information stored in those systems."],
    ],
    closing: [
      "If you are unsure whose privacy notice applies, ask the business you dealt with, or email hello@buildrweb.com and we will point you to it.",
    ],
  },
  {
    title: "Data We Collect: Website Visitors and Inquiries",
    paragraphs: ["We collect only what we need to answer inquiries and run our own business. Depending on how you interact with us, this may include:"],
    bullets: [
      "Contact form data: your full name, email address, phone number (optional), what you need (website, AI voice agent, automation or all), your trade or business type, and the message you write. These are sent to us by Formspree.",
      "Direct communications: the content and metadata of emails, WhatsApp messages, Instagram or Facebook messages, calls and video meetings you have with us, including attachments, screenshots and links you send.",
      "Technical data: IP address, browser and device type, operating system, referring page, pages requested and timestamps, recorded in server and CDN logs by our hosting provider and used for security, reliability and abuse prevention.",
      "Business information you volunteer: trading name, service area, existing website address, branding, Google Business Profile details and the services you offer.",
    ],
    closing: ["We do not use advertising pixels, cross-site trackers, behavioural profiling or fingerprinting on buildrweb.com, and we do not sell personal data."],
  },
  {
    title: "Data We Collect: Website Design and Development Projects",
    paragraphs: ["To design, build, host, migrate and maintain a website we may need the following, depending on the project:"],
    bullets: [
      "Identity and contact data for you and your team: names, job titles, business email addresses, phone numbers and preferred contact times.",
      "Business data: legal and trading name, company number, tax ID, registered and trading address, service areas, opening hours, licenses and certifications, insurance details and pricing.",
      "Content you supply: text, logos, photos and videos of your work, team photos, testimonials and reviews, case studies, brochures, price lists, FAQs and downloadable documents. Where this includes images of identifiable people, you confirm you have the right to use them.",
      "Website content migrated from your current site, including page text, blog posts, images, redirects and SEO metadata, and, where we migrate or integrate forms, the form entries stored on the old site.",
      "Website administration data: WordPress users and roles, plugin and theme license keys, hosting and domain details, DNS records, SSL certificates, backups, uptime and performance logs.",
      "Inquiry data from forms we build for you: names, email addresses, phone numbers, addresses or ZIP codes, job details, photos uploaded by customers and the message text, held in the website, the form service or your inbox as agreed.",
      "Search and analytics data from tools such as Google Search Console, Google Analytics, Google Business Profile and Google Tag Manager where you ask us to set them up or review them.",
      "Billing data: quotes, invoices, payment status and bank or payment-platform references. We never ask for or store full card numbers.",
    ],
  },
  {
    title: "Data We Collect: AI Voice Agents",
    paragraphs: [
      "An AI voice agent answers a phone number for the business, holds a spoken conversation with the caller, and can book appointments, take messages, answer common questions and pass details to the right person. Setting up and running one involves the following personal data, which we process as the client’s processor unless stated otherwise:",
    ],
    bullets: [
      "Call audio and, where recording is switched on, call recordings.",
      "Call transcripts, summaries and structured fields extracted from the conversation, such as name, reason for calling, urgency, requested service, preferred date and time, and outcome.",
      "Caller details: the calling phone number, any name, email address, home or site address or ZIP code and property or vehicle details the caller chooses to give, and any booking reference.",
      "Call metadata: date, time, duration, call direction, call status, forwarding or transfer events, voicemail, and technical quality logs.",
      "Inferred or derived data created by the agent, such as intent, sentiment, a lead score or a “hot / warm / cold” label, and tags used to route the call. These are business notes, not decisions about legal rights (see section 10).",
      "Configuration data supplied by the client: opening hours, service areas, price guides, call scripts, FAQs, staff names and numbers for transfers, and calendar availability.",
      "Test calls made by us and the client during setup, which may include staff voices and test names.",
    ],
    closing: [
      "We do not build voice agents to identify callers by their voice (voice biometrics), to take payment card numbers by voice, or to handle emergency calls. Where a caller says something that sounds like an emergency, the agent is configured to tell them to hang up and call 911, or to transfer to a human where the client has set that up.",
    ],
  },
  {
    title: "Data We Collect: Business Automations",
    paragraphs: ["Automations connect forms, calls, email, calendars, spreadsheets and other business tools so that follow-up happens without manual work. Depending on the automation, the following data passes through or is stored by the workflow, again usually as the client’s processor:"],
    bullets: [
      "Trigger data: the contents of the webhook, form submission, call result, booking or message that starts the workflow, for example a patient booking, table reservation or property inquiry.",
      "Record data written to systems the client controls: rows in Google Sheets, events in Google Calendar, contacts and deals in a CRM, tickets, tasks and notes.",
      "Messages sent by the workflow: confirmation emails, reminders, alerts to staff, thank-you or nurture emails and, where enabled, SMS or WhatsApp messages. These contain the recipient’s name, contact details and the booking or inquiry details.",
      "Routing and scoring data: tags, categories and scores used to decide who is alerted or what happens next, for example allergy alert, large group, special occasion, hot, warm or cold lead.",
      "Workflow run logs held by the automation platform: timestamps, step results, error messages and, for a limited time, the input and output of each step. These can contain the personal data listed above.",
      "Credentials and tokens needed to let the workflow act in your accounts (see section 7). These are secrets, not personal data about your customers, but they are treated with the highest care.",
    ],
  },
  {
    title: "Access We May Request to Your Accounts and Systems",
    paragraphs: [
      "To build or connect things for you we may need access to some of your accounts. We ask only for the minimum access needed for the agreed work, and only for as long as we need it. Depending on the project, this can include the items below, and we handle all access under the principles that follow the table.",
    ],
    table: [
      ["Website and hosting", "WordPress administrator or editor user, hosting control panel, SFTP or SSH, a Netlify, Vercel or similar team invitation, a GitHub or GitLab repository, backups and staging environments."],
      ["Domain, DNS and email", "Domain registrar or DNS (for example Cloudflare) so we can point the domain, add SSL and set SPF, DKIM and DMARC records, and mailbox or Google Workspace admin access when we configure business email or sending."],
      ["Search and marketing", "Google Search Console, Google Analytics, Google Tag Manager and Google Business Profile manager or owner roles; Meta Business Suite for Facebook and Instagram when you ask us to connect them."],
      ["Phone and voice", "Your business phone number or a new number we provide, call-forwarding or porting authorization, the telephony carrier or SIP account, caller-ID settings, business hours, and the voice agent platform account where the agent is run."],
      ["Calendars and bookings", "Google Calendar or Microsoft 365 calendar permissions to read availability and create events, and access to your booking, practice-management, table-reservation or estate-agency systems where an integration is needed."],
      ["Email and spreadsheets", "Permission to send email from a named business mailbox, and to read or write specific Google Sheets, so confirmations, alerts and logs can be sent and saved."],
      ["CRM and accounting", "API keys or user access for your CRM or job-management tool so records can be created and updated, and, only if asked, read-only access to accounting or payment tools to match invoices."],
      ["Automation and messaging", "API keys, webhook URLs and OAuth connections for the automation platform, SMS or WhatsApp Business providers, and any other app your workflow needs."],
    ],
    bullets: [
      "Least privilege: we ask for the lowest role that lets us do the job (for example an Editor or Manager role instead of Owner, or a named sheet instead of your whole Drive).",
      "Named accounts, not shared passwords: wherever possible you invite us as a separate user. If a credential must be shared it is sent through a password manager or secure link, never in plain text over chat or email.",
      "Two-factor authentication is used on our own accounts, and we ask you to keep it enabled on yours.",
      "OAuth and API tokens are stored in the encrypted credential vault of the relevant platform, not in code or documents. Where we connect to Google services, our use and transfer of information received from Google APIs adheres to the Google API Services User Data Policy, including its Limited Use requirements.",
      "We only look at the content of mailboxes, sheets, calendars and recordings to the extent needed to build, test, fix or support the agreed workflow.",
      "When the project ends, or at your request, we remove our users, revoke tokens and API keys, and ask you to rotate any credentials we held. We aim to do this within 30 days.",
    ],
  },
  {
    title: "Data From Callers and Customers of Our Clients",
    paragraphs: [
      "When a member of the public calls, messages or books through a client’s voice agent, website or automation, the client is the controller and we are its processor. In that role:",
    ],
    bullets: [
      "We process the data only on the client’s documented instructions, set out in our written agreement and the configuration of the system.",
      "We keep the data confidential, restrict access to people who need it, and apply the security measures in section 18.",
      "We use sub-processors only as listed in section 13 and flow the same data protection obligations down to them.",
      "We help the client respond to access, deletion, correction and objection requests, and we tell the client promptly if we receive one directly. We will not respond on the client’s behalf unless instructed.",
      "We notify the client without undue delay, and in any event within 48 hours of confirmation, of a personal data breach affecting its data.",
      "At the end of the engagement we delete or return the data at the client’s choice, unless the law requires us to keep it.",
    ],
    closing: ["If you are a customer of one of our clients and want to exercise your rights, please contact that business directly. If you cannot identify it, email us and we will help."],
  },
  {
    title: "How We Use Personal Information",
    paragraphs: [
      "We use the information we control only for these purposes:",
    ],
    table: [
      ["Answering your inquiry and discussing a project", "To reply to you and prepare an estimate."],
      ["Building, hosting and supporting your website, voice agent or automation", "To deliver what you hired us to do."],
      ["Invoices, payments and records", "To bill you and meet tax and accounting rules."],
      ["Security and abuse prevention", "To protect our systems and logs."],
      ["Improving buildrweb.com and our services", "Using aggregated or minimal technical information."],
      ["Contacting businesses that may want our services", "Subject to the rules in section 15."],
      ["Privacy requests and complaints", "To respond and meet our legal duties."],
    ],
    closing: [
      "We do not sell personal information, and we do not share it for cross-context behavioral advertising.",
    ],
  },
  {
    title: "AI, Automated Processing and Decision-Making",
    paragraphs: [
      "Our voice agents and automations use artificial intelligence, including speech recognition, speech generation and large language models, to understand callers, reply, summarise conversations and, where configured, score leads. We want you to understand how this works:",
    ],
    bullets: [
      "Disclosure: voice agents are set up to tell callers at the start of the call that they are speaking with an AI assistant, and, where recording or transcription is on, that the call may be recorded. A caller can ask to speak to a person or to leave a message for one.",
      "Purpose limits: AI output is used to book, route, remind and summarise. It is not used for decisions that produce legal or similarly significant effects on someone, such as refusing a service on its own, credit, employment or insurance decisions.",
      "Lead scoring: where an automation labels an inquiry hot, warm or cold, the label only decides who is alerted first and how quickly the business follows up. A person at the business reviews and decides what to do.",
      "Human oversight: clients receive transcripts, summaries and alerts so that people review what the AI captured. We test every agent and workflow before go-live.",
      "Accuracy: speech recognition and language models can make mistakes, mishear names or numbers and misunderstand context. Agents are configured to confirm key details (for example phone numbers, dates and addresses) back to the caller.",
      "Model providers: transcripts and prompts are sent to the AI providers listed in section 13 to produce replies. Where the provider offers the setting, we choose options that do not use your data to train its general models. Providers’ own terms apply to what they do.",
      "We do not put customer personal data into general-purpose AI chat assistants for convenience. AI-assisted tools we use for design and code work are given project content and configuration, not your customers’ records.",
    ],
  },
  {
    title: "Call Recording, Transcription and Caller Notices",
    paragraphs: [
      "US federal law and most states allow recording when one person on the call agrees, but several states, including California, Florida and Washington, require everyone on the call to agree. We configure the voice agent to say at the start of every call that an AI is answering and, if recording is on, that the call is recorded. The business we build the agent for decides whether recording is switched on, why (for example to confirm what was agreed, resolve disputes, train staff or improve the service), and how long recordings are kept within the limits in section 17.",
    ],
    bullets: [
      "Recordings and transcripts are accessible only to the people at the client who need them, and to us for support and troubleshooting.",
      "Callers can ask the business, or us, what has been recorded and ask for it to be deleted, subject to any legal duty to keep it.",
      "Where a client does not want recordings, we switch recording off and keep only the structured booking or message data and a short summary.",
      "Calls are not used to build voiceprints or to identify callers by voice.",
    ],
  },
  {
    title: "Special Category and Sensitive Data",
    paragraphs: [
      "Some of the businesses we work for handle information that US state and federal laws treat as sensitive, and a caller may volunteer it even when not asked:",
    ],
    bullets: [
      "Dental and other healthcare clients: patient information may be protected by HIPAA and by state health privacy laws such as Washington's My Health My Data Act. Our standard services are not offered as HIPAA compliant. We will not handle protected health information unless a business associate agreement is signed and HIPAA-eligible services are in place. Voice agents never give clinical advice.",
      "Restaurant clients: dietary requirements and allergies are health data. Allergy alert automations exist to protect guests, and the restaurant is responsible for handling this information lawfully.",
      "Real estate agents and contractors: callers may mention personal circumstances, security arrangements, access details or vulnerability. We configure agents not to ask for these unless the client requires them.",
    ],
    closing: [
      "We do not knowingly collect special category data for our own purposes, and we ask you not to send it to us unless it is necessary for a project. Where it is unavoidable, we treat it as confidential, limit access and apply the shorter retention periods in section 17.",
    ],
  },
  {
    title: "Apps and Service Providers We Use",
    paragraphs: [
      "We use a small number of reputable online services to operate. Each acts as our service provider or as a sub-processor for the client, under its own data protection terms, and handles personal data only to provide its service. The list below shows what we currently use or may use depending on the project. It is not a promise that every service is used for every client, and we update it when it changes.",
    ],
    table: [
      ["Formspree", "Receives contact-form submissions on buildrweb.com (name, email, phone, service needed, trade, message, IP address, time) and emails them to us."],
      ["Netlify", "Hosts and delivers buildrweb.com and some client websites, and keeps standard request logs (IP address, user agent, URLs, time)."],
      ["WordPress, Elementor, plugins and the client’s chosen web host", "Run client websites built on WordPress. Store site content, user accounts and any form entries. The client holds the hosting account."],
      ["Domain registrars and DNS or CDN providers (for example Cloudflare)", "Resolve the domain, issue SSL and deliver the site. Process visitor IP addresses and request logs."],
      ["Activepieces", "Automation platform. Receives webhooks, runs workflow steps, delays and routing, and keeps run logs that may contain the data passing through a workflow."],
      ["Vapi and similar voice-agent platforms", "Run the AI voice agent: handle the live call, manage speech recognition and generation, store call audio, recordings, transcripts and structured results."],
      ["Telephony carriers and number providers (for example Twilio, Vonage, Telnyx or the carrier supplying a US number)", "Provide the phone number, route calls and SMS, and keep call detail records (numbers, time, duration)."],
      ["Speech-to-text and text-to-speech providers", "Convert the caller’s speech to text and the agent’s replies to speech in real time. Audio is processed to provide the service."],
      ["AI model providers (for example OpenAI, Anthropic and Google)", "Receive transcripts and prompts so the agent can reply, summarise conversations and classify or score inquiries."],
      ["Google Workspace: Gmail, Google Sheets, Google Calendar, Google Drive and Docs", "Send confirmation and reminder emails, store bookings and leads in spreadsheets, create calendar events and share project files."],
      ["Google Search Console, Analytics, Tag Manager and Business Profile", "Used only where a client asks us to set up or review search visibility, tracking or local listings."],
      ["Zoho Mail", "Business email for hello@buildrweb.com, including message content and contact details."],
      ["WhatsApp, Instagram and Facebook (Meta)", "Messaging and social inboxes used to talk to clients and prospects, and, where the client requests, WhatsApp Business messaging in an automation."],
      ["Notion and similar workspace, CRM or project tools", "Hold our project notes, client records and outreach tracking, and client CRM records where we maintain them."],
      ["Apollo.io and similar business-data providers", "Provide publicly sourced business contact data used for our outreach (see section 15)."],
      ["Payment and invoicing services (bank transfer, PayPal, Stripe, Fiverr)", "Take or record payments and issue invoices. They process payment details under their own policies; we do not see or store card numbers."],
      ["AI-assisted design and development tools", "Used by us for layouts, code and copy. They are given project content and configuration, not your customers’ personal data."],
    ],
    closing: [
      "Fonts on buildrweb.com are served from our own server, not from Google Fonts. Social, WhatsApp and Instagram buttons are plain links and set no tracking of their own until you click through.",
    ],
  },
  {
    title: "Where Information Is Processed",
    paragraphs: [
      "We are based in Pakistan and use online services that store or process information mainly in the United States and Europe. If you are in the United States, this means your information can be accessed from and stored outside your state and country, where privacy laws may differ.",
    ],
    bullets: [
      "We send only the information needed for the service and avoid storing it on our own devices. Where practical we work inside the client's or provider's system through a named login.",
      "Information is encrypted in transit and, where the provider offers it, at rest, with access limited to people who need it.",
    ],
  },
  {
    title: "Business Outreach and Marketing",
    paragraphs: [
      "We find businesses that may benefit from our services and contact them. This section applies to people whose details we get from other sources.",
    ],
    bullets: [
      "Who we contact: owners and managers of US contractors and local service businesses.",
      "Where we get details: public business information such as company websites, Google Business Profile and Google Maps listings, directories and licensing listings, and business data providers such as Apollo.io.",
      "What we hold: business name, your name and role if available, business email and phone, website, location, type of work, and a note of what we sent and any reply.",
      "Email: our outreach follows the US CAN-SPAM Act. Every email says who we are, includes a postal address and gives a clear way to opt out. Reply \"no\", \"stop\" or \"unsubscribe\", or email hello@buildrweb.com, and we stop.",
      "Calls and texts: we do not make automated or AI-voice marketing calls or send marketing texts without the prior consent the law requires.",
      "Retention: prospect records are deleted twelve months after our last contact if there has been no reply, apart from a record that keeps you opted out.",
    ],
  },
  {
    title: "Cookies, Tracking and Do Not Track",
    paragraphs: [
      "buildrweb.com is light on tracking. We do not set advertising or analytics cookies, use social media pixels or track you across other websites.",
    ],
    bullets: [
      "Only minimal technical items needed for the site to work are stored.",
      "Fonts are hosted on our own server.",
      "Links to WhatsApp, Instagram and Facebook do not load their trackers until you click them.",
      "Do Not Track and Global Privacy Control: because we do not track you across sites or sell or share your information for advertising, the site behaves the same whether or not your browser sends these signals.",
      "If we later add analytics, we will update this policy and follow any consent or opt-out rules that apply.",
    ],
  },
  {
    title: "How Long We Keep Data",
    paragraphs: ["We keep personal data only as long as needed for the purpose it was collected, then securely delete or anonymize it. Where a client controls the data, the client’s instruction on retention prevails, within these default limits:"],
    table: [
      ["Inquiries that do not become projects", "Up to 12 months, so we can follow up if you return, then deleted."],
      ["Client project data (correspondence, files, deliverables)", "For the project, then up to 7 years to meet record-keeping rules and handle warranty or dispute matters."],
      ["Invoices and billing records", "As long as tax and accounting rules require, up to 7 years."],
      ["Voice agent call recordings", "30 days by default, up to a maximum of 90 days unless the client instructs otherwise in writing and the law allows it."],
      ["Voice agent transcripts, summaries and call metadata", "Up to 12 months, or the client’s shorter instruction."],
      ["Calls that touch health or allergy information", "Recordings 30 days or less where possible; transcripts only as long as the booking or safety purpose needs."],
      ["Automation run logs", "Up to 30 days in the automation platform. Business records written to sheets, calendars and CRMs stay under the client’s control."],
      ["Credentials, API keys and tokens we hold for a project", "Removed and revoked within 30 days after the engagement ends, or sooner if you ask."],
      ["Backups", "Up to 35 days before they are overwritten."],
      ["Server and CDN logs", "Typically 30 days or less, held by the hosting provider for security."],
      ["Outreach prospect records", "12 months after last contact if no reply. Opt-out suppression records are kept so we honour your request."],
      ["Marketing consent records", "Until you withdraw consent, plus a short suppression period."],
    ],
  },
  {
    title: "How We Protect Data",
    paragraphs: ["Operating remotely means security is central to how we work rather than something handled at an office door:"],
    bullets: [
      "Access to project data is limited to the people working on the project and the client’s own users.",
      "Devices used for client work use strong passwords, full-disk encryption, a lock screen and up-to-date security patches.",
      "We use password managers, two-factor authentication and unique credentials for each service.",
      "We use reputable cloud services with encryption in transit and at rest, and with access logging.",
      "Customer data is kept inside the client’s or provider’s systems wherever possible rather than being copied to local files or email attachments.",
      "Voice agents and automations are tested with dummy data before they go live, and we keep run logs only as long as needed to fix problems.",
      "We review our tools and access lists regularly and remove access that is no longer needed.",
      "If a security breach affects your personal information, we will notify you and any authority as the law requires.",
    ],
  },
  {
    title: "Our Clients’ Responsibilities",
    paragraphs: [
      "When we build something for you, you remain responsible for how your business uses it. In particular, you agree to:",
    ],
    bullets: [
      "Publish your own privacy notice covering your website, forms, calls, recordings and automated messages.",
      "Make sure callers are told about AI answering and call recording, follow the consent law of every state you take calls from, and agree recording and retention settings with us in writing.",
      "Follow the Telephone Consumer Protection Act, the CAN-SPAM Act, carrier texting rules and state laws for any email, text or call sent from systems we build, including getting consent where required.",
      "Tell us before we build if your business handles patient health information or other regulated data.",
      "Give us only the access and data needed, tell us promptly when someone leaves your business, and keep your own accounts secure.",
      "Tell us if you receive a privacy request, complaint or breach that involves a system we built.",
    ],
  },
  {
    title: "Children",
    paragraphs: ["Our services are for businesses. We do not knowingly collect personal data from anyone under 16 for our own purposes. If a child’s data reaches us through a client’s system, for example a family booking, we process it only on the client’s instructions. If you think a child has given us data directly, email hello@buildrweb.com and we will delete it."],
  },
  {
    title: "Your US Privacy Rights",
    paragraphs: [
      "Several states, including California, Colorado, Connecticut, Texas and Virginia, give residents privacy rights. Some of these laws only apply to larger businesses, but we accept these requests from anyone in the United States about information we control:",
    ],
    bullets: [
      "Know and access: ask what we hold about you and get a copy.",
      "Correct: fix information that is wrong.",
      "Delete: ask us to erase it, unless we must keep it.",
      "Portability: get information you gave us in a common electronic format.",
      "Opt out: stop marketing at any time. We do not sell or share personal information for targeted advertising.",
      "No discrimination: we will not treat you worse for using these rights.",
      "Appeal: if we decline a request, reply and ask us to review it.",
    ],
    closing: [
      "Email hello@buildrweb.com. We will verify your identity where needed and respond within 45 days, or tell you if the law allows more time. An authorized agent may ask for you with your written permission. If your request concerns a client's system, we will refer you to that client.",
    ],
  },
  {
    title: "Data Breaches",
    paragraphs: [
      "We keep a record of security incidents involving personal information. If a breach affects information we control, we will notify affected people and any authority as the law requires. If it affects a client's data, we will tell the client without undue delay, and within 48 hours of confirming it, so it can meet its own duties.",
    ],
  },
  {
    title: "Visitors From the UK and Europe",
    paragraphs: [
      "We now focus on US businesses. If you are in the UK or the European Economic Area and we hold information about you, you still have your rights under UK GDPR or EU GDPR, including access, correction, deletion and objection. We rely on contract, legal duty, consent or our legitimate interest in running our business.",
      "Email hello@buildrweb.com. You can also complain to your data protection authority. In the UK that is the Information Commissioner's Office at https://ico.org.uk/make-a-complaint.",
    ],
  },
  {
    title: "Changes to This Policy",
    paragraphs: ["We may update this policy as our services, tools or legal obligations change, for example when we add a new app or provider. The “last updated” date at the top of this page always shows the current version, and material changes will be highlighted here. Earlier versions are available on request."],
  },
  {
    title: "Contacting Us",
    paragraphs: ["For any question about this policy, your data, or to exercise your rights, contact us:"],
    bullets: ["Email: hello@buildrweb.com", "Phone: +44 7916 999893", "Web: https://buildrweb.com"],
    closing: ["Because we are a remote business, all contact and service delivery is handled digitally. We do not accept visitors at any premises."],
  },
];
