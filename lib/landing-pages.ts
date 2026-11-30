export type LandingLink = { href: string; label: string };

export type LandingItem = {
  title: string;
  text: string;
  link?: LandingLink;
  // Phrases inside `text` that link out
  textLinks?: PhraseLink[];
};

export type PhraseLink = { phrase: string; href: string };

export type LandingFaq = { question: string; answer: string; links?: PhraseLink[] };

export type LandingBullet = { lead?: string; text: string };

export type LandingPage = {
  slug: string;
  // Set false to keep a page out of search: it controls both the robots meta
  // tag and whether the page appears in the sitemap.
  indexable: boolean;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  // schema.org serviceType, when it should differ from the H1
  serviceType?: string;
  hook: string;
  // Primary hero button, defaults to "Start with a free chat" -> /contact
  cta?: LandingLink;
  intro: string[];
  needs: { title: string; intro?: string; items: LandingItem[] };
  build: { title: string; intro?: string; items?: LandingItem[]; bullets?: LandingBullet[] };
  audience?: { title: string; bullets: LandingBullet[] };
  platforms?: { title: string; paragraphs: string[]; links: LandingLink[] };
  proof?: { text: string; points: string[]; note?: string };
  // Overrides the shared "How it works" steps
  steps?: { number: string; title: string; text: string }[];
  pricing?: { title: string; paragraphs: string[]; link: LandingLink };
  // Closing call to action shown under the FAQs
  closing?: { title: string; text: string; cta: LandingLink; outro?: string; outroLinks?: PhraseLink[] };
  // Extra cross-links listed under Further reading
  alsoSee?: { question: string; link: LandingLink }[];
  faqs: LandingFaq[];
  furtherReading: string[];
  sibling: { question: string; text: string; link: LandingLink };
  // Photo beside the Further reading list, with the sibling link overlaid
  image: { src: string; alt: string };
};

export const pubWebsiteDesign: LandingPage = {
  slug: "pub-website-design",
  indexable: true,
  h1: "Pub Website Design",
  metaTitle: "Pub Website Design | Websites for Independent Pubs | BEVV",
  metaDescription:
    "Pub website design from specialists who know the trade. Custom sites for independent, community, country and gastro pubs, built to be found and booked.",
  hook: "Most pub websites are built by people who've never worked a Friday night.",
  intro: [
    "Pub website design is what we do, and the only thing we do. BEVV builds websites for independent pubs, community pubs, country inns, gastropubs and micropubs, built around the three things customers actually come to your site for: can I book, what's on, and what are you serving.",
    "Most pub sites are made by a general agency with a hospitality tab on its website. Ours are made by people who know why bank holidays change everything and what a quiet Tuesday does to the till. You get a site that's easy to find, easy to use on a phone in a beer garden, and easy for your team to keep up to date.",
  ],
  needs: {
    title: "What a pub website needs to do",
    intro:
      "Strip away the clever bits and a pub website has a handful of jobs. Get these right and the rest is decoration.",
    items: [
      {
        title: "Opening hours and directions, above the fold",
        text: "Someone standing outside the wrong pub on a Saturday wants one thing: where you are and whether you're open. Hours, address, a map link and a phone number belong at the top of the page, with bank holiday and special hours handled properly.",
      },
      {
        title: "Menus as real web pages",
        text: "A PDF menu is slow on a phone, hard for search engines to read and out of date by Thursday. Your food and drink menus should be proper pages that load fast and are easy to edit.",
        link: {
          href: "/blog/pdf-menu-costing-you-customers",
          label: "Why your PDF menu is costing you customers",
        },
      },
      {
        title: "Table booking that takes a few taps",
        text: "Booking shouldn't mean a phone call in the middle of a rush. We connect your site to the booking system you already use, or help you choose one that fits.",
      },
      {
        title: "What's on and events",
        text: "Quiz nights, live music, food trucks, the Sunday roast. A clear diary that your team can update in minutes gives people a reason to come back.",
      },
      {
        title: "Functions and private hire",
        text: "Christenings, birthdays, wakes and Christmas parties are some of the most valuable bookings a pub takes. A dedicated page with a simple enquiry form makes them easy to ask for.",
      },
      {
        title: "Being found for \"pub near me\"",
        text: "Most people don't search for your pub by name. They search for what's close and what's good. Local SEO, a properly set up Google Business Profile and structured data are what put you in front of them.",
        link: {
          href: "/blog/pub-near-me-local-seo-guide",
          label: "The \"Pub Near Me\" local SEO guide for independent pubs",
        },
      },
    ],
  },
  build: {
    title: "What we build",
    intro:
      "Every pub site is designed and built around your venue. No templates, no bloated packages and no paying for things you don't need.",
    items: [
      {
        title: "Custom design",
        text: "A look that feels like your pub, not a theme with your logo dropped on it. Warm and characterful for a village local, sharp for a city gastropub.",
      },
      {
        title: "Booking and EPOS integrations",
        text: "We connect your site to the tools behind the bar, so bookings land in one place and nothing needs doing twice.",
      },
      {
        title: "Menus and events your team can update",
        text: "An editor that makes sense, with a walkthrough on handover. Add an event, swap a menu or post a closure notice without calling us.",
      },
      {
        title: "Local SEO and structured data",
        text: "Your opening hours, address and menus labelled in a way search engines can read, plus the groundwork to rank for local searches.",
        link: { href: "/services/digital-marketing", label: "Digital marketing for pubs" },
      },
      {
        title: "AI search readiness",
        text: "People now ask ChatGPT and Google's AI Overviews where to drink. We make sure your pub is clear, consistent and easy for those tools to recommend.",
        link: { href: "/services/geo-for-hospitality", label: "GEO for hospitality: getting found by AI" },
      },
    ],
  },
  proof: {
    text: "The Bell & Bear is a community-owned village pub in Emberton, Buckinghamshire, and the first site we rebuilt. It replaced a slow, plugin-heavy WordPress site with a fast custom theme that the pub's team can run themselves.",
    points: [
      "A What's On diary with filters by type and month, list and calendar views, and a next-up card on the homepage.",
      "Live opening status in the header, such as \"Open until 10pm\", that handles after-midnight closing, bank holidays and special hours automatically.",
      "Mobile performance up from 61 to 97 on Google Lighthouse, measured before and after the rebuild.",
    ],
  },
  pricing: {
    title: "What does a pub website cost?",
    paragraphs: [
      "It depends on what your pub needs, so we don't have a price list. As a rough guide, our cost guide puts a custom site from a specialist at around £3,000 to £12,000 for most small hospitality businesses, with simpler options below that and more complex builds above.",
      "You get a clear, fixed quote before any work starts, so there are no surprises after.",
    ],
    link: {
      href: "/blog/what-should-a-pub-website-cost",
      label: "What should a pub website cost in 2026?",
    },
  },
  faqs: [
    {
      question: "How much does a pub website cost?",
      answer:
        "Most custom pub websites from a specialist cost around £3,000 to £12,000, depending on what's included. We give you a fixed quote before we start. Our pub website cost guide goes through each level, from DIY builders to fully custom builds.",
    },
    {
      question: "How long does it take?",
      answer:
        "Most builds take between six and twelve weeks from kick-off to launch, depending on the size of the site and how quickly content comes together. We plan around your busy periods rather than through them.",
    },
    {
      question: "Can my staff update the menu and events?",
      answer:
        "Yes. Every site comes with an easy editor and a walkthrough, so your team can change menus, events and opening hours without touching any code.",
    },
    {
      question: "Will it work with my booking system?",
      answer:
        "In most cases, yes. We connect to the booking platform you already use, or recommend one that suits your pub if you're starting fresh. Ask on the free call and we'll check it before you commit.",
    },
    {
      question: "Do you do the Google Business Profile too?",
      answer:
        "Yes. We can set up and look after your Google Business Profile as part of our digital marketing service, so your listing, your website and your opening hours all say the same thing.",
    },
  ],
  furtherReading: [
    "what-should-a-pub-website-cost",
    "pdf-menu-costing-you-customers",
    "pub-near-me-local-seo-guide",
    "squarespace-wix-or-custom-pub-website",
  ],
  alsoSee: [
    {
      question: "Food-led pub?",
      link: {
        href: "/services/web-development/restaurant-website-design",
        label: "See gastropub & restaurant website design",
      },
    },
    {
      question: "Pub with rooms?",
      link: {
        href: "/services/web-development/hotel-website-design",
        label: "See inn & small hotel website design",
      },
    },
  ],
  sibling: {
    question: "Running a brewery or taproom?",
    text: "Breweries have a different set of jobs to do: telling the story, selling the beer and filling the taproom.",
    link: {
      href: "/services/web-development/brewery-website-design",
      label: "Brewery website design",
    },
  },
  image: {
    src: "/images/pub-front.jpg",
    alt: "The brick front of a traditional pub with hanging flower baskets and a sign reading Food Served Daily, Beer Garden, Fine Selection of Ales",
  },
};

export const breweryWebsiteDesign: LandingPage = {
  slug: "brewery-website-design",
  indexable: true,
  h1: "Brewery Website Design",
  metaTitle: "Brewery Website Design | Webshops & Beer Clubs | BEVV",
  metaDescription:
    "Brewery website design for craft and independent brewers. Webshops, taproom pages and beer clubs, with age checks and mixed cases done properly.",
  hook: "A brewery site has three jobs: tell the story, sell the beer and fill the taproom.",
  intro: [
    "Brewery website design is a different job to building a site for a shop or a café. Yours has three jobs: tell the story, sell the beer and fill the taproom. Most brewery sites manage one of them. We build for all three, including the awkward bits like age verification, courier rules for glass, mixed cases and beer clubs.",
    "We work with independent and craft breweries, whether you have a webshop, a taproom or both. Everything is built around your beer, your customers and the way your business actually makes money.",
  ],
  needs: {
    title: "What a brewery website needs",
    intro:
      "A brewery website carries more weight than a pub's. It's a brand, a shop and a venue in one, and each part needs to work.",
    items: [
      {
        title: "The story and the about page",
        text: "People buy into the brewery as much as the beer: who you are, why you started, the brewers and the kit. We tell it in your voice, with proper photography, and structure it so search engines understand what makes you different.",
      },
      {
        title: "Your beer range and tap list",
        text: "Core range, seasonals, one-offs and what's pouring now. A site that lists a beer which ran dry last month costs you trust, so we connect it to the tools you already use and keep it in step with the cellar.",
      },
      {
        title: "The webshop",
        text: "Mixed case builders, beer club subscriptions, age checks at checkout, delivery zones and sensible shipping for glass. Selling beer online comes with rules that ordinary shops never think about, and we set them up properly.",
        link: {
          href: "/blog/selling-beer-online-uk-webshop",
          label: "Selling beer online in the UK: what your webshop needs",
        },
      },
      {
        title: "The taproom",
        text: "Opening hours (often limited), events, bookings, food trucks, your policy on kids and dogs, and how to find you. Taprooms are often tucked away on industrial estates, so clear directions matter more than you'd think.",
      },
      {
        title: "Trade and wholesale enquiries",
        text: "Pubs, bottle shops and distributors need a simple way to ask about stocking your beer. A dedicated trade page with a short form saves everyone time.",
      },
    ],
  },
  build: {
    title: "What we build",
    intro:
      "Every brewery site is designed and built from scratch. No templates, and nothing you don't need.",
    items: [
      {
        title: "Webshops and beer clubs",
        text: "Online shops that are simple to run and nice to buy from, with age verification, delivery zones, click and collect and recurring payments handled properly.",
      },
      {
        title: "Storytelling pages",
        text: "The people, the process and the reason you started, told properly and built to be found.",
      },
      {
        title: "Tap list and taproom pages",
        text: "What's pouring, when you're open and what's on, kept up to date without anyone rewriting the page every week.",
      },
      {
        title: "Integrations",
        text: "Booking systems, stock, email platforms and loyalty schemes, connected so nothing needs doing twice.",
      },
      {
        title: "Search and AI visibility",
        text: "Local SEO, structured data and the groundwork to be recommended when people ask ChatGPT where to find good beer.",
        link: { href: "/services/geo-for-hospitality", label: "GEO for hospitality: getting found by AI" },
      },
    ],
  },
  platforms: {
    title: "Shopify, WordPress or headless?",
    paragraphs: [
      "The honest answer is that it depends on what the site's main job is. If it's mostly about selling beer, Shopify is often the right call. If it's about telling your story and filling the taproom, with a shop as a useful extra, WordPress usually suits better. Bigger operations with serious online sales and serious content sometimes go headless, though most independents don't need it yet.",
      "We build on all three, so we've no reason to push you one way. We'll ask how you sell, who updates the site and where you want to be in two years, then recommend what fits.",
    ],
    links: [
      { href: "/blog/shopify-vs-wordpress-for-breweries", label: "Shopify vs WordPress for breweries" },
      { href: "/blog/what-is-a-headless-website-brewery", label: "What is a headless website?" },
    ],
  },
  proof: {
    text: "The Bell & Bear is a pub rather than a brewery, but it's the best evidence we have of how we build. It's a full rebuild of a slow, plugin-heavy WordPress site as a fast custom theme that the team can run themselves.",
    points: [
      "A spreadsheet importer that turns a food truck rota into dozens of linked events in one go, with a preview first.",
      "A What's On diary with filters, list and calendar views, so visitors can see what's happening at a glance.",
      "Mobile performance up from 61 to 97 on Google Lighthouse, measured before and after the rebuild.",
    ],
    note: "We're looking for breweries to be our next case study. If that sounds like you, we'd love to hear from you.",
  },
  pricing: {
    title: "What does a brewery website cost?",
    paragraphs: [
      "Brewery sites vary a lot, from a storytelling and taproom site to a full webshop with subscriptions. As a rough guide, our cost guide puts a custom site from a specialist at around £3,000 to £12,000 for most small hospitality businesses. Webshops typically start around £2,000 to £5,000 for a straightforward freelancer build and £5,000 to £15,000 for a standard agency build, with more for complex custom work.",
      "We don't do fixed packages. You get a clear quote built around your brewery before any work starts.",
    ],
    link: {
      href: "/blog/what-should-a-pub-website-cost",
      label: "What should a pub website cost in 2026?",
    },
  },
  faqs: [
    {
      question: "Shopify or WordPress for a brewery?",
      answer:
        "Shopify if the site's main job is selling beer, WordPress if it's telling your story and filling the taproom with a shop as a useful extra. If you need serious volume and serious storytelling, the two can be combined. Our Shopify vs WordPress guide goes through it in detail.",
    },
    {
      question: "Can you handle age verification?",
      answer:
        "Yes. We set up age checks at checkout and plan for checks on delivery too, and we point you to the licensing and record-keeping you need to have in place so the shop is set up properly from day one.",
    },
    {
      question: "Can customers build mixed cases?",
      answer:
        "Yes. Mixed case builders, bundles and gift boxes are standard parts of a brewery webshop, and we build them as part of the shop.",
    },
    {
      question: "Do you integrate with brewery management software?",
      answer:
        "Often, yes, depending on the software and what it lets us connect to. Tell us what you use on the free call and we'll say honestly what's possible, rather than promising it up front.",
    },
    {
      question: "Can you move our existing shop over?",
      answer:
        "Yes. We plan the move properly: your products, your content and redirects from the old URLs, so you don't lose the search visibility you've already built.",
    },
  ],
  furtherReading: [
    "shopify-vs-wordpress-for-breweries",
    "selling-beer-online-uk-webshop",
    "what-is-a-headless-website-brewery",
    "what-should-a-pub-website-cost",
  ],
  sibling: {
    question: "Running a pub instead?",
    text: "Pubs have a different set of jobs: booking, what's on and what you're serving.",
    link: {
      href: "/services/web-development/pub-website-design",
      label: "Pub website design",
    },
  },
  image: {
    src: "/images/cask-barrels.jpg",
    alt: "Three stacked metal beer casks with red and white painted bands",
  },
};

const bellAndBearOutro = {
  outro:
    "See how we rebuilt The Bell & Bear's website, or what a hospitality website should cost.",
  outroLinks: [
    { phrase: "The Bell & Bear's website", href: "/work/the-bell-and-bear" },
    { phrase: "a hospitality website should cost", href: "/blog/what-should-a-pub-website-cost" },
  ],
};

const healthCheckHref = "/contact?enquiry=website-score";

export const restaurantWebsiteDesign: LandingPage = {
  slug: "restaurant-website-design",
  indexable: true,
  h1: "Gastropub & Restaurant Website Design",
  metaTitle: "Gastropub & Restaurant Website Design | BEVV",
  metaDescription:
    "Websites for gastropubs and independent restaurants: menus that load on a phone, table booking, events and local SEO, built by hospitality specialists.",
  serviceType: "Restaurant website design",
  hook: "Websites for gastropubs, food-led pubs and independent restaurants: menus people can read on a phone, a booking button that's always in reach, and a site your team can actually keep up to date.",
  cta: { href: healthCheckHref, label: "Book a free 30-minute health check" },
  intro: [
    "Most restaurant website design starts with a template and a hero photo. Ours starts with the questions your customers ask before they book: what's on the menu tonight, can I get a table for six on Saturday, do you do gluten-free, and is there parking?",
    "BEVV builds websites for hospitality, and that's all we do. We started with pubs, taprooms and breweries, so we know what a food-led pub needs: the bar and the dining room side by side, a Sunday roast that sells out, specials that change daily, and a kitchen that closes before the bar does. The same thinking works for independent restaurants that want a site that fills tables, not just one that looks nice.",
  ],
  needs: {
    title: "What a gastropub or restaurant website needs",
    items: [
      {
        title: "Menus that work on a phone",
        text: "Your menu is the most visited page on your site. It should be a real web page, not a PDF: quick to load, easy to read on a phone, with prices, allergen and dietary labels, and sections your team can update in a minute.",
        link: {
          href: "/blog/pdf-menu-costing-you-customers",
          label: "Why PDF menus cost you customers",
        },
      },
      {
        title: "Booking that's always one tap away",
        text: "A \"Book a table\" button at the top of every page, connected to the booking system you already use. We embed it so it doesn't slow the site down, and keep a phone number in view for people who'd rather ring.",
      },
      {
        title: "Opening hours and kitchen times",
        text: "Bar hours, kitchen hours and holiday changes, on the homepage. Food-led venues lose more covers to unclear kitchen times than almost anything else.",
      },
      {
        title: "Specials, events and set menus",
        text: "Tasting menus, Sunday lunch, wine dinners, Christmas and Mother's Day: each one gets a page that can be shared, booked and found in search.",
      },
      {
        title: "Private dining and functions",
        text: "Capacity, sample menus, photos and a simple enquiry form, so group bookings come to you rather than a booking platform that takes a cut.",
      },
      {
        title: "Getting found",
        text: "Local SEO and structured data that tell Google and AI tools what you are, where you are and when you're open, so you show up for \"restaurants near me\", \"Sunday lunch in [town]\" and the questions people now ask ChatGPT. Pairs naturally with our pub and hospitality marketing and AI search work.",
        textLinks: [
          { phrase: "pub and hospitality marketing", href: "/services/digital-marketing/pub-marketing" },
          { phrase: "AI search", href: "/services/geo-for-hospitality/ai-search-for-pubs" },
        ],
      },
    ],
  },
  build: {
    title: "What we build",
    bullets: [
      { lead: "A custom design", text: "that feels like your place, not a template." },
      { lead: "Menus, specials and events your team can edit", text: "from a phone, without breaking the layout." },
      { lead: "Booking integration", text: "with your existing system, loaded so it doesn't slow the site down." },
      { lead: "Structured data", text: "for restaurants and pubs, including opening hours and menus." },
      { lead: "A fast, mobile-first build.", text: "Most of your visitors are on a phone, often outside." },
      { lead: "Training and support after launch,", text: "so the site stays accurate." },
    ],
  },
  audience: {
    title: "Who it's for",
    bullets: [
      { lead: "Gastropubs and food-led pubs", text: "where the dining room does most of the trade." },
      { lead: "Independent restaurants", text: "that want a site built around bookings and menus." },
      { lead: "Pubs with a restaurant", text: "that need the bar and the dining room on one site without confusing anyone." },
      { lead: "Small groups", text: "of two or three venues that each need a clear local page." },
    ],
  },
  steps: [
    { number: "01", title: "The first pint", text: "A free 30-minute call and a health check of your website, menus, booking flow and Google profile." },
    { number: "02", title: "The recipe", text: "A clear plan and quote, built around how you take bookings." },
    { number: "03", title: "The brew", text: "Design and build, with your menus and booking set up properly." },
    { number: "04", title: "On tap", text: "Launch, training and ongoing support if you want it." },
  ],
  faqs: [
    {
      question: "How much does a restaurant website cost?",
      answer:
        "It depends on what it needs to do. As a rough guide, a custom site from a specialist usually costs a few thousand pounds, and more for bigger builds or online ordering. We give you a clear quote after a free health check. (More in what a pub website should cost.)",
      links: [{ phrase: "what a pub website should cost", href: "/blog/what-should-a-pub-website-cost" }],
    },
    {
      question: "Can you connect our table booking system?",
      answer:
        "Yes. We work with the booking system you already use and embed it so it's quick to reach and doesn't slow the site down. If you're choosing a new one, we'll talk you through the options.",
    },
    {
      question: "Can our team update the menu themselves?",
      answer:
        "Yes. Menus, specials and events are set up so your team can change them from a phone in a minute, without touching the design.",
    },
    {
      question: "Do you only work with pubs?",
      answer:
        "We specialise in hospitality. Most of our work is with pubs, taprooms and breweries, and we also build for gastropubs, inns and independent restaurants that need the same things: menus, bookings, events and getting found locally.",
    },
    {
      question: "Do you do restaurant SEO and marketing too?",
      answer:
        "Yes. Local SEO, Google Business Profile, social media, email and AI search are all part of our hospitality marketing.",
      links: [{ phrase: "hospitality marketing", href: "/services/digital-marketing/pub-marketing" }],
    },
  ],
  closing: {
    title: "Ready to fill more tables?",
    text: "Start with a free 30-minute health check. The first pint's on us.",
    cta: { href: healthCheckHref, label: "Get in touch" },
    ...bellAndBearOutro,
  },
  furtherReading: [
    "pdf-menu-costing-you-customers",
    "what-should-a-pub-website-cost",
    "pub-near-me-local-seo-guide",
  ],
  sibling: {
    question: "Running an inn or small hotel?",
    text: "Rooms, tables and the bar on one site, without anyone getting lost.",
    link: {
      href: "/services/web-development/hotel-website-design",
      label: "Inn & small hotel website design",
    },
  },
  image: {
    src: "/images/pub-front.jpg",
    alt: "The brick front of a traditional pub with hanging flower baskets and a sign reading Food Served Daily, Beer Garden, Fine Selection of Ales",
  },
};

export const hotelWebsiteDesign: LandingPage = {
  slug: "hotel-website-design",
  indexable: true,
  h1: "Inn & Small Hotel Website Design",
  metaTitle: "Inn & Small Hotel Website Design | Pubs with Rooms | BEVV",
  metaDescription:
    "Websites for inns, pubs with rooms and small hotels: direct room bookings, dining and drinks in one place, and AI search that recommends your stay.",
  serviceType: "Hotel website design",
  hook: "Websites for inns, pubs with rooms and small hotels that want more direct bookings, a dining room that's as full as the bedrooms, and a stay people can find in Google and AI search.",
  cta: { href: healthCheckHref, label: "Book a free 30-minute health check" },
  intro: [
    "An inn sells a pint, a Sunday lunch and a night's sleep, often to the same person. That makes the website harder than it looks. Drinkers want the hours and what's on. Diners want the menu and a table. Guests want the rooms, the price and the \"book now\" button. Put all three on one page and nobody finds what they came for.",
    "BEVV builds websites for pubs, taprooms and breweries, and for the inns and small hotels that grew out of them. We design the site so each visitor gets to the right place in one click, and so your rooms are booked direct rather than through a travel site that takes a cut.",
  ],
  needs: {
    title: "What an inn or small hotel website needs",
    items: [
      {
        title: "Book Stay or Book Dine, from the first click",
        text: "A clear split between rooms and tables, right at the top of every page, so nobody ends up in the wrong booking system. We connect your room booking engine and your table booking system, and load them so they don't slow the site down.",
      },
      {
        title: "Rooms that sell themselves",
        text: "A page for each room type with real photos, what's included, bed sizes, accessibility, whether dogs and children are welcome, and breakfast. Clear details mean fewer emails and more confident bookings.",
      },
      {
        title: "A reason to book direct",
        text: "Booking sites are useful for being found, but they charge commission on every stay. Your own website should give people a reason to book with you instead: the best rate, a perk like a drink on arrival or late checkout, and a booking process that's as easy as the big sites'.",
      },
      {
        title: "The pub and the dining room",
        text: "Opening hours, menus as web pages, events and Sunday lunch. Many of your diners are locals who'll never stay, and many of your guests choose you because of the food. The website should sell both.",
      },
      {
        title: "What's nearby",
        text: "Walks, attractions, events and how to get there. People book a place to stay and a reason to go, and these pages help you show up when they search for both.",
      },
      {
        title: "Found in Google and AI search",
        text: "People now ask ChatGPT and Google's AI for \"a dog-friendly pub with rooms in the Peak District\" or \"a cosy inn near Hay-on-Wye\". We add the right structured data (Hotel, BedAndBreakfast or LodgingBusiness alongside your pub listing) and write the details AI tools look for.",
        link: {
          href: "/services/geo-for-hospitality/ai-search-for-pubs",
          label: "AI search for pubs, inns and breweries",
        },
      },
    ],
  },
  build: {
    title: "What we build",
    bullets: [
      { lead: "A custom design", text: "that feels like your inn, not a chain hotel template." },
      { lead: "Room and table booking integration", text: "with the systems you already use." },
      { lead: "Room pages, menus and events your team can update", text: "without a developer." },
      { lead: "Structured data", text: "for your pub and your accommodation, kept in step with your pages." },
      { lead: "A fast, mobile-first build,", text: "because most people plan a trip on their phone." },
      { lead: "Local SEO and Google Business Profile setup", text: "for both the pub and the stay." },
    ],
  },
  audience: {
    title: "Who it's for",
    bullets: [
      { lead: "Inns and pubs with rooms,", text: "from three bedrooms to thirty." },
      { lead: "Small and boutique hotels", text: "with a bar or restaurant at their heart." },
      { lead: "B&Bs and restaurants with rooms", text: "that want more direct bookings." },
      { lead: "Breweries and taprooms with accommodation,", text: "like a bunkhouse or brewery stay." },
    ],
  },
  steps: [
    { number: "01", title: "The first pint", text: "A free 30-minute call and a health check of your website, booking flow, Google profile and AI visibility." },
    { number: "02", title: "The recipe", text: "A clear plan and quote, built around how you take room and table bookings." },
    { number: "03", title: "The brew", text: "Design and build, with both booking routes set up properly." },
    { number: "04", title: "On tap", text: "Launch, training, and ongoing marketing or AI search support if you want it." },
  ],
  faqs: [
    {
      question: "How much does a small hotel or inn website cost?",
      answer:
        "It depends on the number of rooms, booking integrations and features. As a rough guide, a custom site from a specialist costs a few thousand pounds, with more for complex builds. We give you a clear quote after a free health check.",
    },
    {
      question: "Can you connect our room booking engine?",
      answer:
        "Yes. We work with the booking engine you already use, alongside your table booking system, and make sure both are easy to reach and quick to load.",
    },
    {
      question: "How can an inn get more direct bookings?",
      answer:
        "Make booking direct as easy as on the big travel sites, give people a reason to book with you (a better rate or a perk), show clear room details and real photos, and make sure your own website shows up in Google and AI search.",
    },
    {
      question: "Does AI search matter for hotels and inns?",
      answer:
        "Yes. More people ask AI tools where to stay, not just where to eat. Clear details about your rooms on your own website, consistent listings and the right structured data help AI tools describe and recommend your inn accurately.",
    },
    {
      question: "Do you work with hotels without a pub?",
      answer:
        "Our sweet spot is inns, pubs with rooms and small hotels with a bar or restaurant. If that sounds like you, we'd love to chat.",
    },
  ],
  closing: {
    title: "Ready for more direct bookings?",
    text: "Start with a free 30-minute health check. The first pint's on us.",
    cta: { href: healthCheckHref, label: "Get in touch" },
    ...bellAndBearOutro,
  },
  furtherReading: [
    "what-should-a-pub-website-cost",
    "pub-near-me-local-seo-guide",
    "will-chatgpt-recommend-your-pub",
  ],
  sibling: {
    question: "Food-led pub or restaurant?",
    text: "Menus that work on a phone and a booking button that's always in reach.",
    link: {
      href: "/services/web-development/restaurant-website-design",
      label: "Gastropub & restaurant website design",
    },
  },
  image: {
    src: "/images/pub-front.jpg",
    alt: "The brick front of a traditional pub with hanging flower baskets and a sign reading Food Served Daily, Beer Garden, Fine Selection of Ales",
  },
};

export const landingPages: LandingPage[] = [
  pubWebsiteDesign,
  breweryWebsiteDesign,
  restaurantWebsiteDesign,
  hotelWebsiteDesign,
];
