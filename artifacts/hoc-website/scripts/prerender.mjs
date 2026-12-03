// Post-build static prerender: writes dist/<route>/index.html per route with
// route-specific title, description, canonical, OG/Twitter tags, JSON-LD and a
// static h1, so non-JS crawlers (Google, AI crawlers) see real content.
// Keep ROUTES in sync with the useSeo() calls in src/pages/*.tsx.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";

const SITE = "Hands On Creatives";
const ORIGIN = "https://www.handsoncreatives.co.za";
const OG_IMAGE = `${ORIGIN}/og-image.jpg`;
const HOME_DESC =
  "We design systems that integrate South African Sign Language into institutions at scale. SASL & Cultural Lead on Sign Your Clan (Castle Milk Stout x Retroviral), iPendoring Awards 2026.";

const full = (t) => (t.includes(SITE) ? t : `${t} | ${SITE}`);

const ROUTES = [
  {
    path: "/",
    title: full("Hands On Creatives | SASL-Led Strategy Consulting"),
    description: HOME_DESC,
    h1: "Inclusion that works. Strategy that grows. SASL that transforms.",
  },
  {
    path: "/services",
    title: full("Services - SASL Integration, Sign Language Training & Inclusion Strategy"),
    description:
      "Hands On Creatives services: South African Sign Language (SASL) integration, Deaf cultural training and inclusive communication strategy for institutions across South Africa.",
    h1: "We build inclusion into systems. Not around them.",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "ItemList",
      itemListElement: [
        ["SASL-Inclusive Brand Strategy", "We help brands integrate South African Sign Language meaningfully into campaigns, advertising, social media, events, storytelling, customer experience, and brand culture."],
        ["Accessibility, Inclusivity & Creative Integration", "We assess organisational accessibility across customer experience, communication systems, digital platforms, campaigns, events, and institutional culture, while also collaborating on inclusive, culturally relevant, and impactful experiences."],
        ["Institutional & Curriculum Development", "We provide Deaf education strategy, literacy development, curriculum alignment, academic consultation, teacher development, and educational resource design."],
        ["SASL Training & Cultural Competency", "We offer training for corporate teams, customer-facing staff, hospitality environments, retail spaces, universities, and public institutions."],
      ].map(([t, b], i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Service",
          name: t,
          description: b,
          provider: { "@type": "Organization", name: SITE, url: ORIGIN },
          areaServed: "South Africa",
        },
      })),
    },
  },
  {
    path: "/case-study",
    title: full("Case Study - Hands On Kidz, SASL Reading Tools for Deaf Children"),
    description:
      "Hands On Kidz: a Hands On Creatives case study. Deaf children deserve reading tools built for them - SASL-first learning, not adapted from hearing models.",
    h1: "Hands On Kidz",
  },
  {
    path: "/projects",
    title: full("Projects - Sign Your Clan, iPendoring Awards 2026"),
    description:
      "Hands On Creatives projects: Sign Your Clan, the most awarded campaign at the iPendoring Awards 2026 (Pendoring Awards 2026) - SASL and cultural direction for Castle Milk Stout with Retroviral, and more.",
    h1: "Sign Your Clan and the work around it.",
  },
  {
    path: "/projects/sign-your-clan",
    title: full("Sign Your Clan - The Most Awarded Campaign at the iPendoring Awards 2026."),
    description:
      "Sign Your Clan - the most awarded campaign at the iPendoring Awards 2026 (Pendoring Awards 2026): 10 awards for Retroviral and Castle Milk Stout, with Hands On Creatives as SASL & Cultural Lead. The first-ever SASL signs for African clan names.",
    h1: "Sign Your Clan",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CreativeWork",
          name: "Sign Your Clan",
          url: `${ORIGIN}/projects/sign-your-clan`,
          about: "South African Sign Language (SASL) and cultural direction",
          client: { "@type": "Brand", name: "Castle Milk Stout" },
          creator: [
            { "@type": "Organization", name: SITE, url: ORIGIN, founder: { "@type": "Person", name: "Mmatlou Moloto" } },
            { "@type": "Organization", name: "Retroviral" },
          ],
          award: "Most Awarded Campaign, iPendoring Awards 2026 - 10 awards",
        },
        {
          "@type": "FAQPage",
          mainEntity: [
            ["Who is behind Sign Your Clan?", "Sign Your Clan was created by Retroviral for Castle Milk Stout. Hands On Creatives was the SASL & Cultural Lead - the South African Sign Language expert behind the campaign."],
            ["What is Sign Your Clan?", "Sign Your Clan is the Castle Milk Stout campaign that created the first-ever SASL signs for African clan names, ensuring authentic Deaf representation and turning heritage into a language everyone could sign, feel and celebrate."],
            ["What did Sign Your Clan win at the iPendoring Awards 2026?", "Sign Your Clan took home 10 awards at the iPendoring Awards 2026 - 2 Golds, 4 Silvers, 1 Craft Gold and 3 Craft Certificates across Film, Design, Digital and Live Communications - making it the most awarded campaign of the entire night."],
            ["What was Hands On Creatives' role in Sign Your Clan?", "Hands On Creatives led the South African Sign Language and cultural direction: creating the first-ever SASL signs for African clan names, vetted and approved by the Pan South African Language Board (PanSALB)."],
          ].map(([q, a]) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        },
        {
          "@type": "VideoObject",
          name: "Sign Your Clan - campaign film",
          description: "Sign Your Clan campaign film - Castle Milk Stout by Retroviral, SASL & Cultural Lead Hands On Creatives. iPendoring Awards 2026.",
          contentUrl: `${ORIGIN}/projects/sign-your-clan-campaign.mp4`,
          uploadDate: "2026-11-26",
        },
      ],
    },
  },
  {
    path: "/gallery",
    title: full("Gallery - Sign Your Clan at the iPendoring Awards 2026"),
    description:
      "Photos and film from Sign Your Clan: awards night at the iPendoring Awards 2026 and behind the scenes on the Castle Milk Stout campaign with Retroviral and Hands On Creatives.",
    h1: "Sign Your Clan, in pictures.",
  },
  {
    path: "/request",
    title: full("Request a Review - Work With Hands On Creatives"),
    description:
      "Request a review from Hands On Creatives. We work with organisations ready to integrate South African Sign Language and inclusion into their systems.",
    h1: "This is not a contact form.",
  },
];

const shell = readFileSync("dist/index.html", "utf8");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function setMeta(html, selector, content) {
  const re = new RegExp(`(<meta ${selector}\\s+content=")[^"]*(")`);
  return html.replace(re, `$1${esc(content)}$2`);
}

for (const r of ROUTES) {
  let html = shell;
  const url = r.path === "/" ? `${ORIGIN}/` : `${ORIGIN}${r.path}`;
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(r.title)}</title>`);
  html = setMeta(html, 'name="description"', r.description);
  html = setMeta(html, 'property="og:title"', r.title);
  html = setMeta(html, 'property="og:description"', r.description);
  html = setMeta(html, 'property="og:url"', url);
  html = setMeta(html, 'name="twitter:title"', r.title);
  html = setMeta(html, 'name="twitter:description"', r.description);
  html = html.replace(/(<link rel="canonical"\s+href=")[^"]*(")/, `$1${url}$2`);
  if (r.jsonLd) {
    html = html.replace(
      "</head>",
      `<script type="application/ld+json">${JSON.stringify(r.jsonLd)}</script>\n</head>`
    );
  }
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root"><h1 style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0">${esc(r.h1)}</h1></div>`
  );
  const out = r.path === "/" ? "dist/index.html" : join("dist", r.path, "index.html");
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  console.log("prerendered", r.path);
}
