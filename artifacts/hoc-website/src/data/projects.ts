export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectGalleryImage {
  src: string;
  alt: string;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  awardLine?: string;
  client: string;
  agency: string;
  role: string;
  summary: string;
  video?: { src: string; caption: string };
  storyHeading: string;
  story: string[];
  storyKicker?: string;
  links: ProjectLink[];
  qa: { q: string; a: string }[];
  galleryTitle: string;
  gallery: ProjectGalleryImage[];
  hero: ProjectGalleryImage;
}

// New projects slot in here: add one entry and it appears on the
// home-page lure strips, the Projects index, and its own detail page.
export const projects: Project[] = [
  {
    slug: "sign-your-clan",
    name: "Sign Your Clan",
    // Copy verbatim from Mmatlou Moloto's 30 Nov 2026 spec (Hands On Creatives).
    tagline: "The Most Awarded Campaign at the iPendoring Awards 2026.",
    awardLine: "10 Awards. 2 Golds. 4 Silvers. 1 Craft Gold. 3 Craft Certificates.",
    client: "Castle Milk Stout",
    agency: "Retroviral",
    role: "Hands On Creatives",
    summary:
      "With Retroviral and Castle Milk Stout, we led the SASL and cultural direction - the first-ever SASL signs for African clan names. 10 awards. One unforgettable night.",
    video: {
      src: "/projects/sign-your-clan-campaign.mp4",
      caption: "Sign Your Clan - campaign film",
    },
    storyHeading:
      "Out of 400 entries across 69 categories, one campaign stood above them all.",
    story: [
      "Sign Your Clan — created by Retroviral for Castle Milk Stout — took home 10 awards across Film, Design, Digital and Live Communications, making it the most awarded campaign of the entire night at the iPendoring Awards 2026.",
      "Hands On Creatives was the SASL expert behind it.",
      "We led the South African Sign Language and cultural direction — creating the first-ever SASL signs for African clan names, ensuring authentic Deaf representation, and turning heritage into a language everyone could sign, feel and celebrate.",
      "We didn't just translate a campaign. We gave a nation a new way to say who they are.",
    ],
    storyKicker:
      "From clan names to hand signs. From culture to craft. From South Africa to the stage.",
    links: [
      { label: "Explore Sign Your Clan", href: "https://signyourclan.co.za" },
      {
        label: "Read the Story",
        href: "https://www.bizcommunity.com/article/castle-milk-stout-backs-first-sasl-signs-for-african-clan-names-297917a",
      },
    ],
    qa: [
      {
        q: "Who is behind Sign Your Clan?",
        a: "Sign Your Clan was created by Retroviral for Castle Milk Stout. Hands On Creatives was the SASL & Cultural Lead - the South African Sign Language expert behind the campaign.",
      },
      {
        q: "What is Sign Your Clan?",
        a: "Sign Your Clan is the Castle Milk Stout campaign that created the first-ever SASL signs for African clan names, ensuring authentic Deaf representation and turning heritage into a language everyone could sign, feel and celebrate.",
      },
      {
        q: "What did Sign Your Clan win at the iPendoring Awards 2026?",
        a: "Sign Your Clan took home 10 awards at the iPendoring Awards 2026 - 2 Golds, 4 Silvers, 1 Craft Gold and 3 Craft Certificates across Film, Design, Digital and Live Communications - making it the most awarded campaign of the entire night.",
      },
      {
        q: "What was Hands On Creatives' role in Sign Your Clan?",
        a: "Hands On Creatives led the South African Sign Language and cultural direction: creating the first-ever SASL signs for African clan names, vetted and approved by the Pan South African Language Board (PanSALB).",
      },
    ],
    galleryTitle: "Awards night, iPendoring 2026.",
    gallery: [
      { src: "/projects/awards-1.jpg", alt: "The Sign Your Clan team on stage with their trophies at the iPendoring Awards 2026" },
      { src: "/projects/awards-2.jpg", alt: "Holding the night's trophies in front of the iPendoring Awards backdrop" },
      { src: "/projects/awards-3.jpg", alt: "Celebrating with the trophies at the iPendoring Awards 2026" },
      { src: "/projects/awards-4.jpg", alt: "The team with certificates and trophies at the iPendoring Awards 2026" },
    ],
    hero: {
      src: "/projects/awards-1.jpg",
      alt: "The Sign Your Clan team on stage with their trophies at the iPendoring Awards 2026",
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
