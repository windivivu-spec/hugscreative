import { designPath, motionPath, type Section } from "./search-content.ts";

type Guide = {
  slug: string;
  title: string;
  description: string;
  projectId: string;
  caseNote: string;
  servicePath: string;
  serviceLabel: string;
  sections: Section[];
};

export const guides: Guide[] = [
  {
    slug: "remote-motion-graphics-brief",
    title: "How to brief a remote motion graphics team",
    description:
      "A practical brief for agency producers. Define the audience, source assets, review rounds, time zones, and deliverables before a remote motion project starts.",
    projectId: "acbs-commercial",
    caseNote:
      "In the ACBS commercial, the investment packages share a recurring card layout. In a brief for this kind of work, name the fields that repeat across cards and mark the copy that is still pending. A single approved frame can resolve typography and hierarchy before animation begins.",
    servicePath: motionPath,
    serviceLabel: "Video editing & motion graphics",
    sections: [
      {
        title: "Start with the message and placement",
        paragraphs: [
          "A remote motion graphics brief should tell the team what viewers need to understand, where they’ll watch, and what files the agency expects back. Start with a single sentence about the audience and the action or idea the video should leave with them.",
          "For example, an agency briefing a product video could write, “Explain the difference between the two plans to first-time buyers in a 30-second landing-page video.” That gives the editor a practical test for every shot and graphics beat.",
        ],
      },
      {
        title: "Send source assets with their status",
        paragraphs: [
          "Group the script, footage, brand files and reference links in a shared folder. Note which materials are approved, which are placeholders, and who can answer questions about each one. Include font files only when you have the rights to share them.",
          "For references, write down the feature you want to borrow. A reference for pacing can point to a ten-second section. A reference for typography can name the transition or the hierarchy you want.",
        ],
        checklist: [
          "Script or copy document with approved wording and pronunciation notes.",
          "Footage and graphics, with usage permissions and any missing assets marked.",
          "One or two references with timestamps and a note on why each is useful.",
        ],
      },
      {
        title: "Make reviews work across time zones",
        paragraphs: [
          "Choose one person to collect feedback. Put review deadlines on the calendar in time zones both teams can check. Use timestamped comments for changes to video and a shared copy document for changes to wording.",
          "Approve a storyboard or representative frame before the team animates every beat. Schedule one review for structure and another for finishing. If legal or brand approval is required, include that reviewer before final export.",
        ],
      },
      {
        title: "Define what finished means",
        paragraphs: [
          "List the primary cut, cutdowns, aspect ratios, caption files and any editable files you expect. Identify whether 9:16 needs a separate reframing pass. Send the delivery specs from your media buyer or platform owner so the team can quote the work accurately.",
        ],
      },
    ],
  },
  {
    slug: "video-deliverables-checklist",
    title: "A video deliverables checklist for campaign handoffs",
    description:
      "Plan master edits, cutdowns, aspect ratios, captions, and source-file handoffs. Includes a sample delivery matrix for agency producers.",
    projectId: "acb-commercial",
    caseNote:
      "The ACB corporate film traces the bank’s history. In the signing scene shown above, the two people and the English subtitle share one wide frame. If you were adapting this scene for a vertical cut, check whether both people need to stay in view and set the caption position for the new frame. For a short version of a film spanning several decades, choose one milestone that makes sense on its own.",
    servicePath: motionPath,
    serviceLabel: "Scope your video edits and motion graphics",
    sections: [
      {
        title: "Build a delivery matrix before editing",
        paragraphs: [
          "A video delivery matrix is a list of the files that need to be approved and handed over. Give each row one placement, runtime, aspect ratio, caption treatment and owner. Ask the media or web team to supply the final technical specification for its placement.",
          "For a corporate campaign, one sample delivery matrix might look like this. Review each version in the format its audience will see.",
        ],
        checklist: [
          "Website edit. 30 seconds, 16:9, with an accompanying caption file.",
          "Vertical social cut. 15 seconds, 9:16, with one milestone and readable captions.",
          "Vertical teaser. 6 seconds, 9:16, with one memorable shot and the campaign end card.",
        ],
      },
      {
        title: "Budget time for cutdowns and reframing",
        paragraphs: [
          "Choose the line, action, or story beat each shorter version must retain. A six-second teaser may need its own opening and end card to make sense on its own.",
          "Review vertical versions separately. Cropping a wide frame can cut someone out of a conversation or push subtitles under interface controls. Check text size and safe areas for each placement.",
        ],
      },
      {
        title: "Specify captions, audio and source files",
        paragraphs: [
          "Record whether each placement needs open captions visible in the video or a separate caption file. Decide who checks proper names and product terms. If a version needs alternate voice-over, clean audio or stems, write those down with the placement.",
          "If another team will update the video later, agree on editable files up front. A source-file handoff can include the project file, linked assets and a list of licensed fonts, music, plugins or related dependencies.",
        ],
      },
      {
        title: "Check the files the audience will see",
        paragraphs: [
          "Before sign-off, play the exported files on the devices and orientations you plan to use. Check spelling, audio, caption timing, the last frame, and whether the product remains visible with the placement’s interface. Use filenames that identify the campaign, placement, runtime and version so the buyer can select the correct export.",
        ],
      },
    ],
  },
  {
    slug: "food-beverage-key-visuals",
    title: "How to design key visuals for food and beverage campaigns",
    description:
      "Design food and beverage campaign key visuals for seasonal promotions, social posts, and offers. See how BonPas kept its bakery anniversary artwork consistent across formats.",
    projectId: "bonpas",
    caseNote:
      "BonPas Bakery & Cafe used butter yellow, soft pink, and chocolate brown across its 11th anniversary campaign. The Teacher’s Day artwork shown above leads with cake photography. The 11.11 promotions and partner vouchers shift the focus to offer details or the partner’s identity while keeping the campaign recognizable.",
    servicePath: designPath,
    serviceLabel: "Campaign graphic design for food and beverage",
    sections: [
      {
        title: "Decide what should catch the eye first",
        paragraphs: [
          "A campaign key visual establishes the main message, product hierarchy, and visual cues for a set of materials. Start by deciding what a shopper needs to recognize first, whether that’s a seasonal cake, a celebration, or a limited-time offer.",
          "Make that element the focus of the layout. A cake promotion can give the product photo most of the space and use the occasion as the headline. An offer tile might lead with the deal and show the products included underneath.",
        ],
      },
      {
        title: "Set rules for the variations",
        paragraphs: [
          "Choose two or three visual cues that should carry across the series, such as the palette, the headline treatment, or the way product photos are framed.",
          "Then decide what changes by placement. A social post can showcase the seasonal product. A retail sign may need a prominent price. A partner voucher needs space for a second logo, the redemption terms, and the end date.",
        ],
      },
      {
        title: "Design the hardest placement early",
        paragraphs: [
          "Test the master idea against a tight placement before approving it. A narrow story format, small promo tile, or retail sign with mandatory price copy often reveals the hierarchy problems first.",
          "Use the real product name, offer details and legal text in that test. Placeholder copy can hide how difficult it will be to fit the approved language when it arrives.",
        ],
        checklist: [
          "Check that the product reads at the smallest size.",
          "Confirm what belongs on every version and what changes by placement.",
          "Review color and legibility on the destination screen or a print proof.",
        ],
      },
      {
        title: "Write an asset list that everyone can approve",
        paragraphs: [
          "List the master visual, each adaptation, final dimensions and who supplies the product imagery. Add deadlines for copy approval and note which files need editable layers. A clear asset list lets a producer spot gaps before sending artwork to social, retail or a print vendor.",
        ],
      },
    ],
  },
];
