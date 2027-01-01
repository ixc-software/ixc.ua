import type { Translations } from '../translations';

const locale: Translations = {
  nav: {
    home: 'Home',
    products: 'Products',
    aboutUs: 'About Us',
    contactUs: 'Contact Us',
    privacyPolicy: 'Privacy Policy',
    blog: 'Blog',
    getFreeDemo: 'Get free demo',
    bannerAnnouncement: 'IXC Recording — foundation for AI call analysis, FAS & voicemail detection'
  },
  privacyPolicy: {
    title: 'Privacy Policy',
    subtitle:
      'How IXC Software Distribution Corp. collects, uses, and protects personal information on ixc.ua.',
    lastUpdated: 'Last updated',
  },
  hero: {
    title: 'Carrier-style VoIP infrastructure—proven in production since 1999',
    subtitle:
      'Run wholesale and retail voice on a single high-capacity stack: advanced LCR and policy routing, automated billing, route testing and FAS detection, APIs and alerts—backed by 24/7 multilingual NOC support.',
    aiStamp: 'Recording',
    exploreProducts: 'Explore IXC Recording',
    contactSales: 'Contact Sales'
  },
  trust: {
    since: 'Building Trust Since',
    clients: 'clients globally in the wholesale VoIP business.'
  },
  showcase: {
    title: 'See IXC in real carrier situations',
    subtitle:
      'Short films. Carrier situations, the IXC screens that deal with them, and notes from the company.',
    play: 'Play',
    pause: 'Pause',
    mute: 'Mute',
    unmute: 'Unmute',
    enterFullscreen: 'Full screen',
    exitFullscreen: 'Exit full screen',
    seek: 'Seek',
    volume: 'Volume',
    quality: 'Quality',
    qualityHd: 'HD',
    qualitySd: 'SD',
    bookDemo: 'Book a demo',
    buffering: 'Loading video',
    playbackError: 'This film could not be played. Try again.',
    filmsLabel: 'Films',
    filmLabel: 'Film',
    comingSoon: 'Coming soon',
    close: 'Close',
    copyLink: 'Copy link',
    linkCopied: 'Link copied',
    nextFilm: 'Next film',
    playNow: 'Play now',
    cancelNext: 'Cancel',
    films: {
      ny2027: {
        title: 'Merry Christmas and 2027',
        description:
          'A holiday greeting from the founder: what changed at IXC in 2026, and what comes next.',
      },
      trafficDrop: {
        title: 'The traffic drop',
        description:
          'Traffic drops, the margin goes with it, and finance finds out three months later. See the report that shows minutes, margin, and profit per route.',
      },
      routeTests: {
        title: 'The route that looks fine',
        description: 'Test calls catch FAS and a bad route before the traffic does.',
      },
      callRecording: {
        title: 'What the call actually said',
        description: 'Recording, voice quality, and the reason a route should be dropped.',
      },
    },
  },
  aiIntegration: {
    title: 'AI Automation for Voice & SMS Carriers',
    subtitle:
      'A carrier manager tops out at 5–10 accounts when routing, rate checks, partner chats, and spreadsheets all run on copy‑paste and manual analysis. AI scales that to 100+ on the same payroll—up to 10× profit from the same salary budget and a lasting edge over competitors still doing it by hand.',
    footer:
      'Managers still read and write email and messengers, click through the softswitch for every route and rate, and copy‑paste between both. Ask in your native language — add destinations to carriers 1–3, change Cuba Mobile routing, or work out how to fill a commitment with carrier X from a 30‑line Excel — and IXC changes land in batch without multi‑step UI, while AI runs deep analysis. Teams and messengers get the reply; the switch is already updated.',
    partnership: 'IXC ↔ DealoAgent',
    oldApproach: 'OLD APPROACH',
    newApproach: 'NEW APPROACH',
    oldApproachCaption: 'Max 5–10 accounts per manager',
    newApproachCaption: '100+ accounts per manager, same payroll',
    learnMore: 'Learn more →',
  },
  products: {
    title: 'Our Core Products',
    subtitle: 'Explore our suite of highly tuned telecommunication solutions built directly for modern wholesale and retail VoIP businesses.',
    learnMore: 'Learn more →',
    cards: [
      { title: 'Softswitch', description: 'A Class 4/5 VoIP platform designed for maximum throughput, detailed billing, and advanced routing intelligence.' },
      { title: 'IXC Recording', description: 'Softswitch captures call media; Billing 7 organises the archive — plus AI call analysis, traffic profiles, voice quality, FAS/voicemail detect and drop, and personalised SMS post-call campaigns.' },
      { title: 'AI Automation', description: 'IXC ↔ DealoAgent: native-language commands, batch softswitch updates, and messenger dispatch—scale from 5–10 to 100+ accounts per manager.' },
      { title: 'White/Black List', description: 'Dynamic protection and flexible routing rules to ensure unparalleled security and spam call prevention.' },
      { title: 'Monitoring Tool', description: 'Real-time analytics and dynamic graphs allowing you to trace SIP data for immediate troubleshooting.' },
      { title: 'Autotester', description: 'Ensure route quality by proactively generating automated test calls and analyzing the results.' },
      { title: 'SMS Platform', description: 'Wholesale SMS routing, billing, and SMPP 3.4 — plus AI analysis and real-time reject of casino, scam, and blocked A2P before carriers drop your routes.' },
      { title: 'Google API Integration', description: 'Enhance your operations with extended integration points mapping to leading enterprise services.' },
      { title: 'ixcSIP', description: 'Free SIP softphone for Windows, macOS, Linux, and Android. Download and call through any SIP provider or PBX.' },
      { title: 'Product Technical Specifications', description: 'Protocols, capacity, routing, security, codecs, billing, reporting, and 24/7 NOC—consolidated in one reference.' },
    ]
  },
  ixcClub: {
    title: 'IXC Club',
    subtitle: 'Business development for IXC clients — curated telecom introductions that turn into new voice and SMS interconnections.',
    learnMore: 'How IXC Club works',
    joinCta: 'Join IXC Club',
    pageTitle: 'IXC Club',
    pageSubtitle: 'Curated carrier introductions for IXC clients — new interconnections, direct deals, growing profit.',
    problemTitle: 'Why finding new telecom contacts is expensive',
    problemIntro:
      'Wholesale voice and SMS growth means constantly meeting new operators. When you build that pipeline yourself, the bill adds up fast:',
    problemCosts: [
      {
        title: 'Exhibition and trade-show fees',
        description: 'Booth space, sponsorships, and event packages at ITW, Capacity, and regional telecom shows.',
      },
      {
        title: 'Flights and accommodation',
        description: 'Travel for your sales and BD team to meet prospects face to face across regions.',
      },
      {
        title: 'Business development salaries',
        description: 'Full-time managers hunting leads, following up, and qualifying interconnect partners.',
      },
      {
        title: 'The real cost of growth',
        description: 'Months of spend before one signed route — growth can cost more than the margin it brings.',
      },
    ],
    problemFooter: 'For many carriers, building a contact network from scratch is one of the largest hidden costs in the business.',
    solutionTitle: 'IXC already built the network — grow without the huge expense',
    solutionText:
      'IXC sales managers maintain thousands of live relationships with operators open to voice and SMS interconnection. IXC Club gives eligible clients curated, profile-matched introductions — the exhibitions, travel, and outreach are already done. You talk to qualified partners, sign agreements, and grow profit while IXC helps your business development without a separate club fee.',
    flowTitle: 'How IXC Club works',
    flowSubtitle: 'From membership to new routes — a simple flow built around your business profile.',
    flowSteps: [
      {
        title: 'You are an IXC client on an eligible tier',
        description:
          'Active IXC Softswitch customers on qualifying service tiers are automatically part of IXC Club — no separate subscription.',
      },
      {
        title: 'We map your business profile',
        description:
          'Voice or SMS, wholesale or retail, regions, originator/terminator focus, and capacity needs — so introductions fit how you actually trade.',
      },
      {
        title: '3–5 curated contacts per week via Microsoft Teams',
        description:
          'Our team selects hot prospects from thousands of live relationships and delivers introductions to you on Teams — typically three to five times per week.',
      },
      {
        title: 'You talk, sign, and interconnect directly',
        description:
          'You hold the commercial conversation, negotiate terms, and sign agreements. IXC does not sit in the middle of your deal — we open the door.',
      },
      {
        title: 'New routes, more profit — IXC supports growth for free',
        description:
          'Successful interconnections increase your traffic and margin. IXC Club is part of how we help clients grow — business development included with your IXC partnership.',
      },
    ],
    highlightTitle: 'Why IXC runs the club',
    highlightText:
      'When our clients grow, the network gets stronger for everyone. IXC Club connects your switch and operations to real commercial opportunity — without charging a separate introduction fee.',
    ctaTitle: 'Ready to join?',
    ctaText: 'Contact us to confirm your tier, update your business profile, and start receiving curated introductions.',
    benefits: [
      {
        title: 'Thousands of live contacts',
        description: 'IXC sales managers maintain an active network of voice and SMS operators worldwide.',
      },
      {
        title: 'Voice & SMS interconnection',
        description: 'Introductions aimed at operators who want to set up new wholesale or retail routes with you.',
      },
      {
        title: '3–5 hot leads weekly',
        description: 'Curated prospects matched to your profile — not a static directory dump.',
      },
      {
        title: 'Growth support, no club fee',
        description: 'IXC invests in your business development so you can focus on signing and scaling interconnections.',
      },
    ],
  },
  features: {
    title: 'Platform Features',
    subtitle: 'A comprehensive set of capabilities engineered for the demands of modern wholesale and retail VoIP operations.',
    learnMore: 'Learn more',
    items: [
      { title: 'High Capacity', desc: '4,000+ VoIP channels per server, CPS 800+, unlimited horizontal scalability.' },
      { title: 'Intelligent Routing', desc: 'LCR, ASR/ACD, PDD, priority, percentage-based, A/B-number, time-based, and inheriting routing.' },
      { title: 'Protocol Flexibility', desc: 'SIP & H.323 with protocol transcoding. SMS (SMPP 3.4) support built-in.' },
      { title: 'Access List', desc: 'Built-in allow/deny number lists with auto-adding and auto-resetting features.' },
      { title: 'Route Quality Control', desc: 'Automatic route tester with live voice recordings to monitor quality and detect FAS.' },
      { title: 'Codec Support', desc: 'All major VoIP and GSM codecs with real-time transcoding.' },
      { title: 'Integrated Security', desc: 'Proprietary SIP firewall, 2FA, and automatic backup system.' },
      { title: 'Extensive API', desc: 'JSON API for external applications with Telegram bot support.' },
      { title: 'Flexible SIP Profiles', desc: 'Customizable profiles for any SIP RFC call scenario.' },
      { title: 'CPS Limitation', desc: 'Reject unnecessary SIP attempts during overloads without affecting real traffic.' },
      { title: 'Automated Billing', desc: 'Financial invoices and bills generated automatically in customer time zones.' },
      { title: 'Modern Web Interface', desc: 'Intuitive UI with detailed reports, dark/light theme, and real-time dashboards.' },
      { title: 'Auto Rate Management', desc: 'Automatic rate upload from IMAP with Telegram confirmation for rate increases.' },
      { title: 'Traffic Monitoring', desc: 'Continuous traffic quality monitoring, alerting, and auto-blocking.' },
      { title: 'Call Routing History', desc: 'Full callpath analysis at CDRs report with all routing attempts and disconnect codes.' },
      { title: 'IXC Recording', desc: 'Softswitch captures call media; Billing 7 browses, searches, plays, and manages recordings by hour — with one-click access from Originator and Terminator call reports.' },
      { title: 'Customer Portal', desc: 'Real-time active calls and reports overview for your clients.' },
      { title: 'Testing Tools', desc: 'Built-in SIP generation utility for testing any kind of scenario.' },
      { title: 'Data Protection', desc: 'Automatic backup system and two-factor authentication for enhanced security.' },
      { title: '24/7 NOC Support', desc: 'Live multilingual support (EN, RU) available around the clock for over 25 years.' },
    ]
  },
  testimonials: {
    title: 'What Our Clients Say',
    subtitle: 'Trusted by leading telecom operators and wholesale VoIP providers worldwide.',
    items: [
      { quote: 'Our company is going and henceforth actively to introduce the hi-tech program complexes adequate to the highest international standards owing to which efficiency of our operational activity as a whole will be considerably raised.', author: 'Igor Litovchenko', role: 'President, Joint-Stock Company "Kyivstar G.S.M."' },
      { quote: 'Switching to IXC gave us carrier-grade routing and billing in one solution. The monitoring tools and Telegram integration keep us on top of traffic quality 24/7.', author: 'Gilbert Abboud', role: 'CTO - VoIP | Messaging · NGN Telecom' },
      { quote: 'We put IXC Softswitch V7 into production from day one — no staging phase, straight into live traffic. The platform has carried our wholesale operations reliably since the first call.', author: 'Andrew Lujansky', role: 'Sales · Valor DBA Lukovitel' },
    ]
  },
  blog: {
    title: 'Blog',
    subtitle: 'Practical guides on VoIP softswitch technology — routing, billing, monitoring, and security.',
    readMore: 'Read article',
    viewAll: 'View all articles',
    backToBlog: 'Back to Blog',
    minRead: 'min read',
    faqTitle: 'Frequently asked questions',
    ctaTitle: 'See IXC Softswitch on your own traffic',
    ctaText: 'Carrier-grade Class 4/5 routing, real-time billing, monitoring, and anti-fraud — proven in production since 1999.',
    ctaButton: 'Explore the softswitch',
    notFoundTitle: 'Article not found',
    notFoundText: "The article you're looking for doesn't exist or may have been moved."
  },
  news: {
    title: 'Latest Updates',
    subtitle: 'Product updates, releases, and announcements from IXC.',
    readMore: 'Read More',
    breadcrumb: 'News',
    backToNews: 'Back to News',
    notFoundTitle: 'News not found',
    notFoundText: "The article you're looking for doesn't exist.",
    previous: 'Previous news',
    next: 'Next news'
  },
  contactSection: {
    title: 'Get in Touch',
    subtitle:
      "Have questions about IXC Softswitch? Looking for a demo or pricing details? Drop us a message and we'll get back to you shortly."
  },
  contactForm: {
    name: 'Name',
    namePlaceholder: 'Your name',
    email: 'Email',
    company: 'Company',
    optional: '(optional)',
    companyPlaceholder: 'Your company name',
    message: 'Message',
    messagePlaceholder: 'Tell us about your project or ask a question...',
    send: 'Send Message',
    sending: 'Sending...',
    successTitle: 'Message Sent!',
    successText: "Thank you for reaching out. We'll get back to you within 24 hours.",
    sendAnother: 'Send Another Message',
    emailUs: 'Email Us',
    errorGeneric: 'Something went wrong. Please try again.',
    errorNetwork: 'Network error. Please check your connection and try again.'
  },
  common: {
    email: 'Email',
    telegram: 'Telegram',
    whatsapp: 'WhatsApp',
    teams: 'Teams',
    office: 'Office',
    sales: 'Sales',
    changeLanguage: 'Change language',
    toggleTheme: 'Toggle theme',
    menu: 'Menu',
    contactUs: 'Contact us',
    needHelp: 'Need help?',
    previousTestimonial: 'Previous testimonial',
    nextTestimonial: 'Next testimonial'
  },
  team: {
    title: 'Our Team',
    founderRole: 'Founder & CEO',
    founderBio: 'With over 30 years of experience in the telecommunications industry, Oleksii leads the development of IXC Softswitch. His vision drives our commitment to delivering top-tier Softswitch and billing solutions for wholesale and retail VoIP providers worldwide, ensuring unparalleled performance and reliability.',
    connectLinkedIn: 'Connect on LinkedIn'
  },
  footer: {
    description: 'High-performance all-in-one solution for your VoIP business operations.',
    productsTitle: 'Products',
    companyTitle: 'Company',
    contactTitle: 'Contact',
    contactText: 'Got questions? Get in touch with our team.',
    copyright: 'All rights Reserved.',
    salesLabel: 'Sales'
  },
  about: {
    title: 'About IXC Softswitch',
    subtitle: "IXC builds carrier-grade software and services for voice and telecom operators. Since 1999, we've helped carriers, service providers, and enterprises launch, scale, and optimize reliable voice networks with transparent billing and rock-solid routing.",
    missionTitle: 'Our Mission',
    missionText: 'Enable operators of all sizes to deliver trustworthy voice services — profitably, securely, and at scale.',
    whatWeDoTitle: 'What We Do',
    whatWeDoSubtitle: 'End-to-end solutions that cover every aspect of modern voice network operations.',
    whyTitle: 'Why IXC',
    whySubtitle: 'The advantages that set us apart from the competition.',
    ctaTitle: 'Get in Touch',
    ctaText: "Whether you're launching a new network, consolidating platforms, or tightening revenue controls, IXC can help.",
    ctaContactSales: 'Contact Sales',
    ctaExploreProducts: 'Explore Products',
    capabilities: [
      { title: 'Softswitch & Routing', description: 'High-performance SIP routing, LCR, and policy control designed for uptime and efficiency.' },
      { title: 'Billing & Mediation', description: 'Accurate CDR processing, rating, invoicing, and revenue assurance for wholesale and retail.' },
      { title: 'Analytics & Reporting', description: 'Real-time dashboards and historical insights to manage margin, quality, and traffic flows.' },
      { title: 'Security & Compliance', description: 'Tools to mitigate fraud, enforce spend limits, and support regulatory requirements.' },
      { title: 'Automation & Integration', description: 'Open APIs and connectors to fit IXC into your OSS/BSS, CRM, and payment workflows.' },
    ],
    strengths: [
      { title: 'Proven Since 1999', description: 'Decades of telecom expertise distilled into mature, battle-tested products.' },
      { title: 'Carrier-Grade Reliability', description: 'Architected for high availability, scalability, and predictable performance.' },
      { title: 'Fast Time-to-Value', description: 'Practical features, sensible defaults, and a team that understands real-world operations.' },
      { title: 'Support That Cares 24/7', description: 'Over 25 years of live multilingual support (EN, RU). Our experienced team stays with you from design to day-two operations.' },
    ],
    certificatesTitle: 'Certificates & Trademarks',
    certificatesSubtitle: 'Official registrations of IXC brands and software with the State Department of Intellectual Property of Ukraine.',
    certificatesNoLabel: 'Certificate No.',
    certificatesDateLabel: 'Registered',
    certificatesPageLabel: 'Page {n}',
    certificatesViewFull: 'View full size',
    certificatesDocuments: [
      {
        title: 'Trademark: IXC',
        description: 'Ukrainian trademark registration for the IXC brand (Nice classes 9, 38, 42).',
        certificateNo: '44583',
        registeredDate: '15.11.2004',
      },
      {
        title: 'Trademark: InterExchange Carrier',
        description: 'Ukrainian trademark registration for InterExchange Carrier telecommunications products (Class 9).',
        certificateNo: '43606',
        registeredDate: '15.09.2004',
      },
      {
        title: 'Copyright: IXC Billing Center',
        description: 'State registration of copyright for the IXC Billing Center software suite (Softswitch Plus, Prepaid platform, Dialer, Switch Statistics, Softswitch Super).',
        certificateNo: '9378',
        registeredDate: '18.02.2004',
      },
    ],
  },
  productPage: {
    overview: 'Overview',
    keyFeatures: 'Key Features',
    realTimeReporting: 'Real Time Reporting',
    callRoutingDepending: 'Call Routing Depending on:',
    requestDemo: 'Request a Demo',
    contactSales: 'Contact Sales',
    downloadSpecPdf: 'Download PDF specification',
    previous: 'Previous',
    next: 'Next',
    notFoundTitle: 'Product Not Found',
    notFoundText: "The product you're looking for doesn't exist.",
    backHome: 'Back to Home'
  }
};

// ============================================================
// RUSSIAN
// ============================================================;

export default locale;
