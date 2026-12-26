import type { Service, ServiceSlug } from "./types";

const sharedFaqs = {
  reschedule: {
    q: "Can I reschedule a booking?",
    a: "Yes. Let us know at least 24 hours before the session and we'll move it to a free slot.",
  },
  pay: {
    q: "How do I pay?",
    a: "Bank transfer or cash. We send the details with your booking confirmation.",
  },
};

export const services: Service[] = [
  {
    slug: "photography",
    number: "01",
    name: "Photography",
    shortName: "Photography",
    tone: "photo",
    summary: "Portraits, events and product shoots, lit and edited to match your brand.",
    tags: ["Portraits", "Events", "Products"],
    bookLabel: "Book a shoot",
    offeringsHeading: {
      eyebrow: "What we shoot",
      title: "Three kinds of shoot,\none consistent look",
      body: "Every shoot is graded to your brand colours, so photos from different days still feel like one set.",
    },
    offerings: [
      {
        title: "Portraits",
        body: "Headshots, team photos and personal branding sessions.",
        media: { src: "/images/placeholders/portrait.jpg", alt: "Portrait of a man in a linen shirt under palm shadows", position: "50% 35%" },
      },
      {
        title: "Events",
        body: "Launches, weddings, conferences and celebrations.",
        media: { src: "/images/placeholders/wedding.jpg", alt: "A bride and groom's hands touching" },
      },
      {
        title: "Products",
        body: "Clean studio shots for your shop, menu or catalogue.",
        media: { src: "/images/brand/cards.jpg", alt: "Product shot of black crentive business cards" },
      },
    ],
    steps: [
      { title: "Book online", body: "Pick a package, a date and a time." },
      { title: "Plan the shoot", body: "We agree on the location, looks and shot list." },
      { title: "Shoot day", body: "We bring the lights and direct every frame." },
      { title: "Edit & deliver", body: "Edited photos arrive in a private online gallery." },
    ],
    packages: [
      {
        id: "photo-mini",
        name: "Mini session",
        priceFrom: null,
        blurb: "A short session for headshots or a few products.",
        features: ["[Length] hour session", "[00] edited photos", "Online gallery"],
        cta: "Book Mini",
      },
      {
        id: "photo-half",
        name: "Half day",
        priceFrom: null,
        blurb: "Enough time for a team, a space and a story.",
        features: ["[Length] hour session", "[00] edited photos", "2 locations", "Online gallery"],
        highlighted: true,
        cta: "Book Half day",
      },
      {
        id: "photo-full",
        name: "Full day / event",
        priceFrom: null,
        blurb: "Complete coverage from arrival to last dance.",
        features: ["Full day coverage", "[00]+ edited photos", "Second photographer", "Highlights within 48 hours"],
        cta: "Book Full day",
      },
    ],
    faqs: [
      { q: "How soon do I get my photos?", a: "[Your turnaround, for example: edited gallery within 7 working days.]" },
      { q: "Do you travel for shoots?", a: "[Your travel policy.]" },
      sharedFaqs.reschedule,
      sharedFaqs.pay,
    ],
  },
  {
    slug: "videography",
    number: "02",
    name: "Videography",
    shortName: "Videography",
    tone: "video",
    summary: "Short films, documentaries and event films that tell your story in seconds or minutes.",
    tags: ["Short films", "Documentaries", "Event films"],
    bookLabel: "Plan a film",
    offeringsHeading: {
      eyebrow: "What we make",
      title: "Stories that move,\nfrom 6 seconds to 6 minutes",
      body: "Scripted, shot and edited by one team, so the film and the brand speak with one voice.",
    },
    offerings: [
      {
        title: "Short films & reels",
        body: "Brand films, ads and vertical reels made for the feed.",
        media: { src: "/images/placeholders/video.jpg", alt: "A videographer filming on a beach at dawn", position: "75% 60%" },
      },
      {
        title: "Documentaries",
        body: "Longer stories about people, places and the work behind a brand.",
        media: { src: "/images/placeholders/crew.jpg", alt: "A crew of three lighting a product in a studio" },
      },
      {
        title: "Event films",
        body: "Weddings, launches and concerts, cut into films people watch again.",
        media: { src: "/images/placeholders/event.jpg", alt: "A crowd with raised hands under stage lights" },
      },
    ],
    steps: [
      { title: "Idea", body: "We shape the story, script and storyboard with you." },
      { title: "Pre-production", body: "Locations, cast, crew and a day-by-day shot plan." },
      { title: "Production", body: "We film with cinema cameras, lights and sound." },
      { title: "Post", body: "Edit, colour and sound, with two rounds of changes." },
    ],
    packages: [
      {
        id: "video-reel",
        name: "Reel",
        priceFrom: null,
        blurb: "One short vertical video for social.",
        features: ["Up to 60 seconds", "Half-day shoot", "Music and captions", "1 round of changes"],
        cta: "Book Reel",
      },
      {
        id: "video-film",
        name: "Brand film",
        priceFrom: null,
        blurb: "A 1–3 minute film that tells your story.",
        features: ["Script and storyboard", "Full-day shoot", "Colour grade and sound mix", "3 social cut-downs"],
        highlighted: true,
        cta: "Book Brand film",
      },
      {
        id: "video-doc",
        name: "Documentary",
        priceFrom: null,
        blurb: "Longer, researched stories with interviews.",
        features: ["Research and interviews", "Multi-day shoot", "Colour grade and sound mix", "A dedicated producer"],
        cta: "Talk to us",
      },
    ],
    faqs: [
      { q: "How long does a film take?", a: "[Your timeline, for example: three to five weeks from first call to final cut.]" },
      { q: "Do you provide music?", a: "Yes. We license music for every project so it's safe to post anywhere." },
      sharedFaqs.pay,
    ],
  },
  {
    slug: "motion-graphics",
    number: "03",
    name: "Motion graphics",
    shortName: "Motion graphics",
    tone: "social",
    summary: "Logo animations, explainers and titles that make a brand move.",
    tags: ["Logo animation", "Explainers", "Titles & loops"],
    bookLabel: "Get it moving",
    offeringsHeading: {
      eyebrow: "What we animate",
      title: "Still ideas,\nset in motion",
      body: "Designed and animated by the team that shapes your brand, so every movement belongs to it.",
    },
    offerings: [
      {
        title: "Logo animation",
        body: "A signature move for your logo, ready for films, reels and screens.",
        media: { src: "/images/placeholders/motion.jpg", alt: "A looping ribbon of blue light" },
      },
      {
        title: "Explainers",
        body: "Short animated films that make a product or idea easy to follow.",
        media: { alt: "", placeholder: "Explainer frame" },
      },
      {
        title: "Titles & social loops",
        body: "Openers, lower thirds and loops for videos, events and feeds.",
        media: { alt: "", placeholder: "Title frame" },
      },
    ],
    steps: [
      { title: "Script", body: "We agree on the message, length and where it will play." },
      { title: "Style frames", body: "Key frames show the look before anything moves." },
      { title: "Animate", body: "We build the motion, timing and transitions." },
      { title: "Sound & deliver", body: "Music, sound effects and files sized for every screen." },
    ],
    packages: [
      {
        id: "motion-logo",
        name: "Logo animation",
        priceFrom: null,
        blurb: "One logo, one memorable move.",
        features: ["Up to 6 seconds", "2 style directions", "Video and transparent files"],
        cta: "Book Logo animation",
      },
      {
        id: "motion-explainer",
        name: "Explainer",
        priceFrom: null,
        blurb: "One idea, explained in motion.",
        features: ["Up to 60 seconds", "Script and storyboard", "Music and sound effects", "2 rounds of changes"],
        highlighted: true,
        cta: "Book Explainer",
      },
      {
        id: "motion-kit",
        name: "Motion kit",
        priceFrom: null,
        blurb: "A full set of moving parts for your brand.",
        features: ["Logo animation", "Titles and lower thirds", "Social loops", "Editable templates"],
        cta: "Talk to us",
      },
    ],
    faqs: [
      { q: "How long does an animation take?", a: "[Your timeline, for example: one to three weeks depending on length.]" },
      { q: "Can you animate my existing logo?", a: "Yes. Send us the vector file and we'll bring it to life." },
      sharedFaqs.pay,
    ],
  },
  {
    slug: "websites",
    number: "04",
    name: "Websites",
    shortName: "Websites",
    tone: "web",
    summary: "Fast, animated websites and online shops, built to be easy for you to update.",
    tags: ["Websites", "E-commerce", "UI/UX"],
    bookLabel: "Start a website",
    offeringsHeading: {
      eyebrow: "What we build",
      title: "Sites that load fast\nand feel alive",
      body: "Designed and built in-house, with motion that adds meaning and an admin you can actually use.",
    },
    offerings: [
      {
        title: "Websites",
        body: "Portfolio, company and campaign sites with smooth, considered motion.",
        media: { src: "/images/placeholders/website.jpg", alt: "A designer laying out a website on a monitor" },
      },
      {
        title: "E-commerce",
        body: "Online shops with products, orders and local payment options.",
        media: { alt: "", placeholder: "Shop screen" },
      },
      {
        title: "UI/UX",
        body: "Research, wireframes and app screens ready for developers.",
        media: { alt: "", placeholder: "App screens" },
      },
    ],
    steps: [
      { title: "Plan", body: "Pages, features and content mapped out together." },
      { title: "Design", body: "Key screens designed and approved before any code." },
      { title: "Build", body: "Developed, animated and tested on phones and desktops." },
      { title: "Launch", body: "Hosting, domain and a walkthrough of your admin." },
    ],
    packages: [
      {
        id: "web-landing",
        name: "Landing page",
        priceFrom: null,
        blurb: "One focused page for a launch or campaign.",
        features: ["1 page, mobile-first", "Contact form", "Basic SEO", "1 month of support"],
        cta: "Book Landing",
      },
      {
        id: "web-site",
        name: "Business site",
        priceFrom: null,
        blurb: "A full website you can edit yourself.",
        features: ["Up to [00] pages", "Content admin", "Scroll animations", "3 months of support"],
        highlighted: true,
        cta: "Book Business site",
      },
      {
        id: "web-shop",
        name: "Online shop",
        priceFrom: null,
        blurb: "Products, cart, orders and payments.",
        features: ["Everything in Business site", "Product catalogue", "Order management", "Payment setup"],
        cta: "Talk to us",
      },
    ],
    faqs: [
      { q: "Can I update the site myself?", a: "Yes. Every site comes with an admin for text, images and products." },
      { q: "Do you handle hosting and domains?", a: "We can set up and manage both, or deploy to accounts you own." },
      { q: "How long does a website take?", a: "[Your timeline, for example: four to eight weeks depending on size.]" },
      sharedFaqs.pay,
    ],
  },
  {
    slug: "event-management",
    number: "05",
    name: "Event management",
    shortName: "Event management",
    tone: "design",
    summary: "Launches, weddings and live shows planned, run and captured by one crew.",
    tags: ["Launches", "Weddings", "Live shows"],
    bookLabel: "Plan an event",
    offeringsHeading: {
      eyebrow: "What we run",
      title: "From guest list\nto last light",
      body: "One team plans the day, runs it on site and captures it, so nothing gets lost between suppliers.",
    },
    offerings: [
      {
        title: "Launches & corporate",
        body: "Product launches, conferences and company evenings.",
        media: { src: "/images/placeholders/event.jpg", alt: "A crowd with raised hands under stage lights" },
      },
      {
        title: "Weddings & private",
        body: "Celebrations planned around you, from venue to timeline.",
        media: { src: "/images/placeholders/wedding.jpg", alt: "A bride and groom's hands touching" },
      },
      {
        title: "Live shows",
        body: "Stage, sound, lighting and artist coordination.",
        media: { alt: "", placeholder: "Stage photo" },
      },
    ],
    steps: [
      { title: "Meet", body: "We learn the occasion, guest count, date and budget." },
      { title: "Plan", body: "Venue, suppliers, timeline and one clear cost sheet." },
      { title: "Run", body: "Our crew is on site from set-up to pack-down." },
      { title: "Wrap up", body: "Photos, films and a full handover after the event." },
    ],
    packages: [
      {
        id: "event-day",
        name: "On the day",
        priceFrom: null,
        blurb: "You planned it. We run it.",
        features: ["Timeline and supplier calls", "On-site coordinator", "Set-up and pack-down"],
        cta: "Book On the day",
      },
      {
        id: "event-full",
        name: "Full planning",
        priceFrom: null,
        blurb: "Everything from first idea to last guest.",
        features: ["Venue and supplier sourcing", "Budget and timeline", "Invitations and event design", "On-site crew"],
        highlighted: true,
        cta: "Book Full planning",
      },
      {
        id: "event-covered",
        name: "Planned & captured",
        priceFrom: null,
        blurb: "Full planning with our own photo and film crew.",
        features: ["Everything in Full planning", "Event photography", "Highlight film", "Social posts on the day"],
        cta: "Talk to us",
      },
    ],
    faqs: [
      { q: "How early should we book?", a: "[Your lead time, for example: at least six weeks before the date.]" },
      { q: "Do you work outside your city?", a: "[Your travel policy.]" },
      sharedFaqs.pay,
    ],
  },
  {
    slug: "digital-marketing",
    number: "06",
    name: "Digital marketing",
    shortName: "Digital marketing",
    tone: "web",
    summary: "Search, ads and email that bring the right people to you.",
    tags: ["Search", "Paid ads", "Email"],
    bookLabel: "Plan a campaign",
    offeringsHeading: {
      eyebrow: "What we run",
      title: "Reach the people\nwho matter",
      body: "Campaigns planned around your goals, with creative made in-house and results you can read.",
    },
    offerings: [
      {
        title: "Paid ads",
        body: "Search and social ads with clear targets and in-house creative.",
        media: { src: "/images/placeholders/marketing.jpg", alt: "A blank billboard over a rainy street with a tuk-tuk passing", position: "42% 30%" },
      },
      {
        title: "Search (SEO)",
        body: "Pages, words and fixes that help people find you.",
        media: { alt: "", placeholder: "Search results" },
      },
      {
        title: "Email",
        body: "Newsletters and follow-ups people actually open.",
        media: { alt: "", placeholder: "Email design" },
      },
    ],
    steps: [
      { title: "Goals", body: "We agree what success looks like and how to measure it." },
      { title: "Plan", body: "Channels, audiences, budget and a calendar." },
      { title: "Run", body: "We make the creative, launch and adjust every week." },
      { title: "Report", body: "A clear report and what we suggest next." },
    ],
    packages: [
      {
        id: "digital-audit",
        name: "Audit",
        priceFrom: null,
        blurb: "Find out what is working and what is not.",
        features: ["Website and search check", "Ad account review", "Written action plan"],
        cta: "Book Audit",
      },
      {
        id: "digital-monthly",
        name: "Monthly",
        priceFrom: null,
        blurb: "Ongoing campaigns, managed for you.",
        features: ["Search and social ads", "Creative included", "Weekly adjustments", "Monthly report"],
        highlighted: true,
        cta: "Book Monthly",
      },
      {
        id: "digital-launch",
        name: "Launch",
        priceFrom: null,
        blurb: "A push for a new product, shop or event.",
        features: ["Campaign concept", "Landing page", "Ads and email", "Results report"],
        cta: "Talk to us",
      },
    ],
    faqs: [
      { q: "How is this different from social media marketing?", a: "Social media marketing runs your pages day to day. Digital marketing brings in new people through search, ads and email." },
      { q: "Is ad spend included?", a: "No. Ad budget is paid directly to the platform; our fee covers planning and management." },
      sharedFaqs.pay,
    ],
  },
  {
    slug: "social-media",
    number: "07",
    name: "Social Media Marketing",
    shortName: "Social media",
    tone: "social",
    summary: "Content, campaigns and community management that keep people talking about you.",
    tags: ["Content", "Campaigns", "Growth"],
    bookLabel: "Grow with us",
    offeringsHeading: {
      eyebrow: "What we run",
      title: "Always on,\nalways on brand",
      body: "Planned, made and posted by the same team that shapes your brand, so every post sounds like you.",
    },
    offerings: [
      {
        title: "Content",
        body: "Monthly posts, reels and stories designed and shot in-house.",
        media: { src: "/images/placeholders/social.jpg", alt: "Hands photographing a plate of food with a phone" },
      },
      {
        title: "Campaigns",
        body: "Launches and promotions with paid ads and clear goals.",
        media: { alt: "", placeholder: "Campaign" },
      },
      {
        title: "Growth",
        body: "Community replies, reporting and steady improvements each month.",
        media: { alt: "", placeholder: "Growth report" },
      },
    ],
    steps: [
      { title: "Audit", body: "We review your pages, audience and competitors." },
      { title: "Plan", body: "A monthly calendar of posts, reels and campaigns." },
      { title: "Create & post", body: "We design, shoot, write and schedule everything." },
      { title: "Report", body: "A clear monthly report and next month's plan." },
    ],
    packages: [
      {
        id: "social-starter",
        name: "Starter",
        priceFrom: null,
        blurb: "A steady presence on one platform.",
        features: ["[00] posts a month", "1 platform", "Captions and hashtags", "Monthly report"],
        cta: "Book Starter",
      },
      {
        id: "social-growth",
        name: "Growth",
        priceFrom: null,
        blurb: "Posts, reels and community on two platforms.",
        features: ["[00] posts + [0] reels a month", "2 platforms", "Community replies", "Ad management"],
        highlighted: true,
        cta: "Book Growth",
      },
      {
        id: "social-campaign",
        name: "Campaign",
        priceFrom: null,
        blurb: "A launch or promotion from idea to results.",
        features: ["Campaign concept", "Photo and video content", "Paid ads", "Results report"],
        cta: "Talk to us",
      },
    ],
    faqs: [
      { q: "Which platforms do you manage?", a: "Instagram, Facebook, TikTok and LinkedIn." },
      { q: "Is ad spend included?", a: "No. Ad budget is paid directly to the platform; our fee covers planning and management." },
      { q: "Is there a minimum term?", a: "[Your minimum term, for example: three months.]" },
      sharedFaqs.pay,
    ],
  },
  {
    slug: "branding",
    number: "08",
    name: "Branding",
    shortName: "Branding",
    tone: "design",
    summary: "Logos, identity systems, print and packaging that make a brand recognisable at a glance.",
    tags: ["Brand identity", "Logo design", "Print & packaging"],
    bookLabel: "Start a project",
    offeringsHeading: {
      eyebrow: "What we design",
      title: "Three ways in,\none recognisable brand",
      body: "Every piece is built from the same system, so your logo, print and screens always look like they belong together.",
    },
    offerings: [
      {
        title: "Brand identity",
        body: "Logo, colour, type and the rules that hold them together.",
        media: { src: "/images/placeholders/branding.jpg", alt: "Blank white and blue stationery with a small box" },
      },
      {
        title: "Print & stationery",
        body: "Business cards, letterheads, flyers, menus and signage.",
        media: { src: "/images/brand/stationery.jpg", alt: "crentive letterhead and blue envelope" },
      },
      {
        title: "Packaging",
        body: "Labels, boxes and bags that look right on a shelf and in a photo.",
        media: { src: "/images/brand/tote.jpg", alt: "Black tote bag with the crentive mark" },
      },
    ],
    steps: [
      { title: "Brief", body: "We learn your business, audience and where the brand will appear." },
      { title: "Concepts", body: "You get two or three directions to react to." },
      { title: "Refine", body: "We develop the chosen route through rounds of changes." },
      { title: "Hand over", body: "Final files and a short guide for using them." },
    ],
    packages: [
      {
        id: "brand-starter",
        name: "Starter",
        priceFrom: null,
        blurb: "For a new business that needs a clean, simple start.",
        features: ["Logo design, 2 concepts", "Colour palette and fonts", "2 rounds of changes"],
        cta: "Book Starter",
      },
      {
        id: "brand-pro",
        name: "Pro",
        priceFrom: null,
        blurb: "A full identity your team can use everywhere.",
        features: [
          "Everything in Starter",
          "Brand guidelines",
          "Business cards and stationery",
          "Social media templates",
        ],
        highlighted: true,
        cta: "Book Pro",
      },
      {
        id: "brand-studio",
        name: "Studio",
        priceFrom: null,
        blurb: "Design, photo, video and launch handled together.",
        features: ["Everything in Pro", "Brand photo shoot", "Launch video", "A dedicated project lead"],
        cta: "Talk to us",
      },
    ],
    faqs: [
      { q: "How long does a logo take?", a: "[Your timeline, for example: two to three weeks from brief to final files.]" },
      { q: "Which files do I get?", a: "Vector (SVG, PDF), PNG and JPG versions for print and screen, in colour and one-colour." },
      { q: "Do I own the design?", a: "Yes. Full rights pass to you once the final invoice is paid." },
      sharedFaqs.pay,
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function getServiceOrThrow(slug: ServiceSlug) {
  const s = getService(slug);
  if (!s) throw new Error(`Unknown service ${slug}`);
  return s;
}

export function nextService(slug: ServiceSlug) {
  const i = services.findIndex((s) => s.slug === slug);
  return services[(i + 1) % services.length];
}
