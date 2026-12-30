// What the studio can edit, and how each part is shown. Paths start with a content file: "site.contact.email".
const text = (k, label, o = {}) => ({ t: "text", k, label, ...o });
const area = (k, label, o = {}) => ({ t: "area", k, label, ...o });
const head = (k, label = "Heading", o = {}) => ({ t: "area", rows: 2, k, label, hint: "Press Enter to start a new line.", need: true, ...o });
const pic = (k, label, o = {}) => ({ t: "pic", k, label, ...o });
const items = (k, label, one, fields, o = {}) => ({ t: "items", k, label, one, fields, ...o });
const group = (title, fields, o = {}) => ({ t: "group", title, fields, ...o });
const show = (k, label) => ({ t: "check", k: "site.show." + k, label });
const steps = (k, label) => items(k, label, "step", [text("title", "Title", { need: true }), area("body", "Text")], { fixed: true });
const faqs = (k) => items(k, "Questions and answers", "question", [text("q", "Question", { need: true }), area("a", "Answer")], { fresh: { q: "", a: "" } });
const hero = (k, o = {}) => [text(k + ".eyebrow", "Small line above"), head(k + ".title"), ...(o.noIntro ? [] : [area(k + ".intro", "Text")])];

export const SOCIAL = ["Instagram", "Facebook", "TikTok", "YouTube", "LinkedIn", "WhatsApp"];

export const sections = [
  { id: "start", title: "Overview" },
  { id: "contact", title: "Contact & links", page: "contact/", intro: "Shown in the footer on every page and on the Contact page.", fields: [
    group("Contact details", [
      text("site.contact.email", "Email", { need: true, kind: "email" }), text("site.contact.phone", "Phone and WhatsApp", { need: true }),
      text("site.contact.location", "Location"), text("site.contact.hours", "Opening hours"),
      text("site.contact.nextFree", "Next free date", { hint: "On the card beside the photo at the top of the home page." }),
    ]),
    group("Social links", [items("site.social", "", "link", [
      { t: "select", k: "label", label: "Where", from: "social" }, text("href", "Link", { kind: "url", need: true, place: "https://" })], { fresh: { label: "Instagram", href: "" }, name: "label" })]),
    group("Footer", [head("site.footer.title"), area("site.footer.text", "Text")]),
  ] },
  { id: "home", title: "Home page", page: "", intro: "Everything on the first page people see.", fields: [
    group("Top of the page", [head("pages.home.title"), area("pages.home.intro", "Text"), text("pages.home.button", "First button", { need: true }), text("pages.home.button2", "Second button", { need: true }),
      pic("home.portrait", "Person in the middle", { ratio: "4 / 5", contain: true, fixed: true, hint: "Use a cut-out with a see-through background (PNG or WebP). An ordinary photo shows as a rectangle." })]),
    group("Cards beside the photo", [head("pages.home.note", "Left card heading"), text("pages.home.noteText", "Left card text"), head("pages.home.open", "Right card heading")]),
    group("Services section", [show("crafts", "Show this section"), head("pages.home.crafts.title"), area("pages.home.crafts.body", "Text")]),
    group("Work gallery", [show("work", "Show this section"), head("pages.home.work.title"), area("pages.home.work.body", "Text")]),
    group("Pictures for each service", [items("home.crafts", "", "service", [text("label", "Name in the lists", { need: true }), pic("tile", "Service picture", { fixed: true }),
      text("work.title", "Gallery title", { need: true }), { t: "select", k: "work.href", label: "Opens", from: "work" }, pic("work.media", "Gallery picture", { ratio: "4 / 5", fixed: true })], { fixed: true, name: "label", fold: true })]),
    group("Websites section", [show("websites", "Show this section"), head("pages.home.websites.title"), area("pages.home.websites.body", "Text"), text("pages.home.websites.button", "Button", { need: true }),
      pic("home.concepts.event", "First card", { fixed: true }), pic("home.concepts.wedding", "Second card", { fixed: true }), pic("home.concepts.shop", "Third card", { fixed: true }), pic("home.concepts.portfolio", "Fourth card", { fixed: true })], { fold: true }),
    group("Client quotes section", [show("quotes", "Show this section"), head("pages.home.quotes.title"), { t: "arch", k: "home.arch", label: "Arch of photos" }], { fold: true }),
    group("Dark banner", [head("pages.cta.title", "Heading", { rows: 1, hint: "On the home page and at the end of most pages." }), area("pages.cta.body", "Text"), pic("pages.cta.photo", "Background", { ratio: "2 / 1", fixed: true, noAlt: true })]),
  ] },
  { id: "work", title: "Work", page: "work/", list: "projects", one: "project", intro: "Your portfolio, in the order visitors see it. Drag a project to move it, or choose one to edit it.",
    cover: (p) => p.cover, name: (p) => p.title, meta: (p) => [p.discipline, p.year].filter(Boolean).join(" · "), min: 1,
    page1: (p) => `work/${p.slug}/`,
    fresh: () => ({ slug: "", title: "", client: "", service: "photography", alsoIn: [], discipline: "", year: String(new Date().getFullYear()), summary: "", body: [""], cover: { alt: "", placeholder: "Photo" }, gallery: [] }),
    fields: [
      group("Project", [text("title", "Title", { need: true }), text("client", "Client"), { t: "select", k: "service", label: "Service", from: "services" }, { t: "many", k: "alsoIn", label: "Also show under", from: "services" },
        text("discipline", "Kind of work", { place: "Photography · Portrait" }), text("year", "Year"), area("summary", "Short summary")]),
      group("Main picture", [pic("cover", "", { })]),
      group("Story", [{ t: "paras", k: "body", label: "Text", hint: "Leave an empty line between paragraphs." }]),
      group("Gallery", [{ t: "pics", k: "gallery", label: "" }]),
    ] },
  { id: "albums", title: "Albums", page: "albums/", list: "albums", one: "album", min: 0, intro: "Photo albums people can view and download on your website. The files stay in your Google Drive: put an album’s photos in one folder and paste its link here. Photos you add to that folder later show up by themselves.",
    cover: (a) => a.cover, name: (a) => a.title, meta: (a) => [a.date, a.listed ? "" : "Only with the link"].filter(Boolean).join(" · "), page1: (a) => `albums/${a.slug}/`,
    fresh: () => ({ slug: "", title: "", date: "", summary: "", folder: "", cover: { alt: "" }, listed: true, download: true }),
    fields: [
      group("Album", [text("title", "Title", { need: true }), text("folder", "Google Drive folder link", { need: true, kind: "drive", place: "https://drive.google.com/drive/folders/…", hint: "In Google Drive, press Share on the folder, set General access to “Anyone with the link” and Viewer, then Copy link. Folders inside it become chapters of the album." }),
        text("date", "Date", { place: "12 December 2026" }), area("summary", "Short text")]),
      group("Who sees it", [{ t: "check", k: "listed", label: "Show on the Albums page" }, { t: "check", k: "download", label: "Let people download the photos" },
        { t: "note", text: "Switch the first one off to share an album only by its link. That keeps it out of sight, but it isn’t locked: anyone who has the link can open it, and your website’s files on GitHub are public. Don’t use it for photos that must stay private." }]),
      group("Cover", [pic("cover", "", { ratio: "4 / 5", noAlt: true, optional: true, hint: "Leave this empty to use the first photo in the folder." })]),
    ] },
  { id: "services", title: "Services & prices", page: "services/", list: "services", one: "service", fixed: true, intro: "Drag a service to change the order everywhere on the site, or choose one to edit its page, packages and prices.",
    cover: (s) => s.offerings[0].media, name: (s) => s.name, meta: (s, i) => `Service ${String(i + 1).padStart(2, "0")}`, page1: (s) => `services/${s.slug}/`,
    fields: [
      group("Service", [text("name", "Name", { need: true }), text("shortName", "Short name", { need: true, hint: "Used in the footer and on buttons." }), area("summary", "Summary"), { t: "lines", k: "tags", label: "Tags", hint: "One on each line." }, text("bookLabel", "Button", { need: true })]),
      group("Packages and prices", [items("packages", "", "package", [text("name", "Name", { need: true }), { t: "price", k: "priceFrom", label: "Price (LKR)", hint: "Numbers only. Leave empty to show “Ask for a quote”." }, area("blurb", "Who it’s for"),
        { t: "lines", k: "features", label: "What’s included", hint: "One on each line." }, { t: "check", k: "highlighted", label: "Most popular" }, text("cta", "Button", { need: true })], { fixed: true })]),
      group("What you offer", [text("offeringsHeading.eyebrow", "Small line above"), head("offeringsHeading.title"), area("offeringsHeading.body", "Text"),
        items("offerings", "Offers", "offer", [text("title", "Title", { need: true }), area("body", "Text"), pic("media", "Picture")], { fixed: true, hint: "The first picture is also the main picture of this service." })]),
      group("How it works", [steps("steps", "")], { fold: true }),
      group("Questions", [faqs("faqs")], { fold: true }),
    ] },
  { id: "shop", title: "Shop", page: "shop/", list: "products", one: "product", intro: "Your products, in the order visitors see them.",
    cover: (p) => p.images[0], name: (p) => p.name, meta: (p) => (p.price == null ? "No price yet" : `LKR ${p.price.toLocaleString("en-LK")}`), min: 1, page1: (p) => `shop/${p.slug}/`,
    before: [group("Shop", [show("shop", "Show Shop in the menu and footer")])],
    fresh: () => ({ slug: "", name: "", type: "PHYSICAL", price: null, description: "", details: [], images: [{ alt: "", placeholder: "Photo" }] }),
    fields: [
      group("Product", [text("name", "Name", { need: true }), { t: "select", k: "type", label: "Kind", options: [["PHYSICAL", "Physical item"], ["DIGITAL", "Digital download"]] }, { t: "price", k: "price", label: "Price (LKR)", hint: "Numbers only. Leave empty until you decide." },
        area("description", "Description"), { t: "lines", k: "details", label: "Details", hint: "One on each line." }]),
      group("Pictures", [{ t: "pics", k: "images", label: "", min: 1, hint: "The first one is the main picture." }]),
    ] },
  { id: "people", title: "Team & quotes", page: "about/", intro: "Your team is on the About page. Client quotes are on the home page.", fields: [
    group("Team", [show("team", "Show the team on the About page"), head("pages.about.teamTitle"), area("pages.about.teamBody", "Text"),
      items("people.team", "People", "person", [text("name", "Name", { need: true }), text("role", "Role"), pic("photo", "Photo", { ratio: "3 / 4" })], { fresh: { name: "", role: "", photo: { alt: "", placeholder: "Team photo" } }, name: "name" })]),
    group("Client quotes", [show("quotes", "Show quotes on the home page"),
      items("people.testimonials", "", "quote", [area("quote", "What they said", { need: true }), text("name", "Name", { need: true }), text("role", "Role and company")], { fresh: { quote: "", name: "", role: "" }, name: "name", hint: "Three fit best side by side. Only use words your clients really said." })]),
  ] },
  { id: "about", title: "About page", page: "about/", fields: [
    group("Top of the page", [...hero("pages.about", { noIntro: true }), area("site.description", "Text", { hint: "Also the description that search engines show." }), pic("pages.about.photo", "Photo", { fixed: true })]),
    group("Your story", [area("pages.about.lead", "Opening"), { t: "paras", k: "pages.about.story", label: "Story", hint: "Leave an empty line between paragraphs." }]),
    group("What you stand for", [show("values", "Show this section"), head("pages.about.valuesTitle"), steps("pages.about.values", "Cards")]),
    group("Photos", [show("photos", "Show the three photos"), { t: "pics", k: "pages.about.photos", label: "", fixed: true, ratio: "3 / 4" }]),
    group("Banner", [head("pages.about.ctaTitle", "Heading", { rows: 1, hint: "" })]),
  ] },
  { id: "pages", title: "Other pages", intro: "Headings and text at the top of the remaining pages.", fields: [
    group("Services page", [...hero("pages.services"), head("pages.services.stepsTitle", "Heading above the steps"), steps("pages.services.steps", "Steps")], { fold: true }),
    group("Work page", [...hero("pages.work"), text("pages.work.ctaEyebrow", "Line above the banner"), head("pages.work.ctaTitle", "Banner heading", { rows: 1, hint: "" })], { fold: true }),
    group("Albums page", hero("pages.albums"), { fold: true }),
    group("Packages page", [...hero("pages.packages"), faqs("pages.packages.faqs"), text("pages.packages.ctaEyebrow", "Line above the banner"), head("pages.packages.ctaTitle", "Banner heading", { rows: 1, hint: "" })], { fold: true }),
    group("Concert campaign packages", [...hero("pages.campaign"),
      items("pages.campaign.packages", "Packages", "package", [text("name", "Name", { need: true }), { t: "price", k: "price", label: "Price (LKR)", need: true }, { t: "price", k: "was", label: "Crossed-out price (LKR)", hint: "Leave empty to hide it and the saving." }, area("blurb", "Who it’s for"),
        items("features", "What’s included", "line", [text("title", "Line", { need: true }), text("note", "Small text")], { fresh: { title: "", note: "" }, name: "title" }), { t: "check", k: "highlighted", label: "Recommended" }, text("cta", "Button", { need: true })], { fixed: true }),
      { t: "lines", k: "pages.campaign.included", label: "Included in every package", hint: "One on each line." },
      text("pages.campaign.pricesTitle", "Price list heading"), area("pages.campaign.pricesIntro", "Price list text"),
      items("pages.campaign.prices", "Price list", "price", [text("name", "Name", { need: true }), text("note", "Small text"), text("price", "Price", { need: true, place: "LKR 3,000" })], { fresh: { name: "", note: "", price: "" }, name: "name" }),
      { t: "lines", k: "pages.campaign.terms", label: "Terms", hint: "One on each line." }], { fold: true }),
    group("Shop page", [...hero("pages.shop"), steps("pages.shop.steps", "Steps")], { fold: true }),
    group("Contact page", hero("pages.contact"), { fold: true }),
    group("Booking page", [...hero("pages.book"), steps("pages.book.steps", "Steps")], { fold: true }),
    ...["privacy", "terms"].map((k) => group(k === "privacy" ? "Privacy page" : "Terms page", [text(`pages.${k}.updated`, "Date line"),
      items(`pages.${k}.sections`, "Sections", "section", [text("heading", "Heading", { need: true }), area("body", "Text", { rows: 4 })], { fresh: { heading: "", body: "" }, name: "heading", min: 1 })], { fold: true })),
  ] },
];
