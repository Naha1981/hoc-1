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
    tagline: "A Castle Milk Stout campaign by Retroviral, with SASL and cultural direction by Hands On Creatives.",
    // AWARDS TEXT - VERIFIED (bizcommunity + themediaonline, iPendoring 2026 winners,
    // 27 Nov 2026) but held OFF the live page until Hands On Creatives confirms they
    // want it shown. To restore: set tagline to
    //   "The Most Awarded Campaign at the iPendoring Awards 2026."
    // set awardLine to
    //   "10 Awards. 2 Golds. 4 Silvers. 1 Craft Gold. 3 Craft Certificates."
    // restore storyHeading to
    //   "Out of 400 entries across 69 categories, one campaign stood above them all."
    // prepend story paragraph
    //   "Sign Your Clan — created by Retroviral for Castle Milk Stout — took home 10
    //    awards across Film, Design, Digital and Live Communications, making it the
    //    most awarded campaign of the entire night at the iPendoring Awards 2026."
    // and re-add "10 awards. One unforgettable night." to the summary.
    client: "Castle Milk Stout",
    agency: "Retroviral",
    role: "Hands On Creatives",
    summary:
      "With Retroviral and Castle Milk Stout, we led the SASL and cultural direction - the first-ever SASL signs for African clan names.",
    video: {
      src: "/projects/sign-your-clan-campaign.mp4",
      caption: "Sign Your Clan - campaign film",
    },
    storyHeading: "The first-ever SASL signs for African clan names.",
    story: [
      "Hands On Creatives was the SASL expert behind Sign Your Clan — created by Retroviral for Castle Milk Stout.",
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
