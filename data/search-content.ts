import { serviceNames, type ServiceName } from "./services.ts";

export const agencyPath = "/us-agency-partner";
export const guidesPath = "/insights";
export const motionPath = "/services/video-editing-motion-graphics";
export const designPath = "/services/campaign-graphic-design";

export type Section = {
  title: string;
  paragraphs: string[];
  checklist?: string[];
};

export type ServicePage = {
  path: string;
  title: string;
  description: string;
  service?: ServiceName;
  projectIds: string[];
  links: { href: string; label: string }[];
  sections: Section[];
};

export const agencyPage: ServicePage = {
  path: agencyPath,
  title: "Creative production partner for U.S. agencies",
  description:
    "A Da Nang creative studio available for remote video editing, motion graphics, and campaign design for U.S. agencies. See the work and share a brief.",
  projectIds: ["acbs-commercial", "bonpas"],
  links: [
    { href: motionPath, label: "Video editing & motion graphics" },
    { href: designPath, label: "Campaign graphic design" },
    {
      href: "/insights/remote-motion-graphics-brief",
      label: "How to brief a remote motion team",
    },
  ],
  sections: [
    {
      title: "Production support for a defined scope",
      paragraphs: [
        "HUGs Creative is an independent studio based in Da Nang, Vietnam, available for remote projects with U.S. agencies. Bring us an approved concept, a set of brand assets, or an early brief. We can discuss the editing, motion graphics, or campaign design that needs to be produced.",
        "A typical handoff might be a supplied script and footage for a brand edit, or a campaign idea that needs a key visual and several social formats. The selected work below comes from projects in our existing portfolio in Asia.",
      ],
    },
    {
      title: "How agency handoffs work",
      paragraphs: [
        "A dedicated project lead coordinates the scope, team, and feedback. Before work starts, we agree on the files you’ll send, the formats you’ll receive, who approves the work, and how many review rounds are included.",
        "With Da Nang and the U.S. in different time zones, written feedback does much of the work. We agree on a shared review window when a call is needed and set dates for milestones in the time zone your team uses.",
      ],
      checklist: [
        "Share the campaign goal, deadline and first deliverables.",
        "Identify the files, brand guidelines and references already available.",
        "Flag any confidentiality, source-file or approval requirements before we scope the work.",
      ],
    },
  ],
};

export const motionPage: ServicePage = {
  path: motionPath,
  title: "Video editing & motion graphics",
  description:
    "Remote video editing and motion graphics for agencies and brands. Explore commercial work and scope edits, motion design, and platform versions with HUGs Creative.",
  service: serviceNames[1],
  projectIds: ["acbs-commercial", "bvbank-mascot"],
  links: [
    { href: agencyPath, label: "How we work with U.S. agencies" },
    {
      href: "/insights/remote-motion-graphics-brief",
      label: "Remote motion graphics brief checklist",
    },
    {
      href: "/insights/video-deliverables-checklist",
      label: "Video deliverables checklist",
    },
  ],
  sections: [
    {
      title: "From supplied footage to finished story",
      paragraphs: [
        "We edit existing footage and develop motion graphics for brand films, product stories, ads, and social content. The goal is to make the message clear in the time the audience has, whether that calls for a tight cut or graphics that explain a product in stages.",
        "In the ACBS commercial, recurring information cards give different investment tiers a consistent visual structure. The BVBank mascot film uses a reveal and kinetic type to shift attention from a character’s silhouette to its expression.",
      ],
    },
    {
      title: "Agree on the cut and its versions",
      paragraphs: [
        "To scope the work, we review what you already have, including footage, script, voice-over, brand guidelines, and visual references. We agree on the primary edit and confirm which adaptations need their own edit, captions, or layout pass.",
      ],
      checklist: [
        "Video length, placement and required aspect ratios.",
        "Motion graphics such as title cards, product callouts or animated typography.",
        "Review schedule, caption format, audio requirements and final delivery files.",
      ],
    },
  ],
};

export const designPage: ServicePage = {
  path: designPath,
  title: "Campaign graphic design",
  description:
    "Campaign graphic design for food, beverage, and consumer brands. See launch key visuals and promotional artwork by HUGs Creative and share your brief.",
  service: serviceNames[0],
  projectIds: ["mr-brown", "chin-su", "bonpas"],
  links: [
    { href: agencyPath, label: "Creative production for U.S. agencies" },
    {
      href: "/insights/food-beverage-key-visuals",
      label: "Design key visuals for food and beverage campaigns",
    },
  ],
  sections: [
    {
      title: "A visual idea that carries across the campaign",
      paragraphs: [
        "HUGs Creative designs campaign key visuals and promotional assets for product launches, seasonal offers, and brand milestones. We define which elements should stay consistent across the campaign, then adapt the artwork to the formats people will actually see.",
        "For a beverage launch, that can mean giving the pack a recognizable position and letting the headline or occasion change between placements. For a bakery promotion with several offers, the design needs room for pricing and dates while keeping products easy to identify.",
      ],
    },
    {
      title: "What to put in the brief",
      paragraphs: [
        "Start with the product, audience, campaign promise and placements. Share packaging artwork, approved copy, product photography and the brand guidelines you want us to work within. If a format has retailer or print specifications, include those early so we can build around them.",
      ],
      checklist: [
        "A master key visual and the formats that need adaptations.",
        "Product, offer and logo hierarchy for each placement.",
        "File specs, approval owners and any editable files needed at handoff.",
      ],
    },
  ],
};

export const servicePages = [motionPage, designPage];
export const servicePageByName = new Map(
  servicePages.map((page) => [page.service, page]),
);
