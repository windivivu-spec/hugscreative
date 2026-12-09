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
    projectId: "bvbank-mascot",
    caseNote:
      "In the BVBank mascot reveal, the character and animated type both carry the story. In a vertical adaptation of a film with this layout, review the reveal and each text frame at phone size. That will show which shots need a fresh layout. The portfolio film is the reference for this example.",
    servicePath: motionPath,
    serviceLabel: "Scope your video edits and motion graphics",
    sections: [
      {
        title: "Build a delivery matrix before editing",
        paragraphs: [
          "A video delivery matrix is a list of the files that need to be approved and handed over. Give each row one placement, runtime, aspect ratio, caption treatment and owner. Ask the media or web team to supply the final technical specification for its placement.",
          "An illustrative matrix for one product launch might look like this. Each line represents a separate creative review, even when the videos share the same footage.",
        ],
        checklist: [
          "Landing page hero. 30 seconds, 16:9, with an accompanying caption file.",
          "Vertical paid social. 15 seconds, 9:16, with readable on-screen copy and an early product reveal.",
          "Vertical reminder. 6 seconds, 9:16, with one benefit and the campaign end card.",
        ],
      },
      {
        title: "Budget time for cutdowns and reframing",
        paragraphs: [
          "Choose the sentence, product moment or action each shorter version must retain. A six-second reminder may need its own opening and end card to be understandable by itself.",
          "Ask to review vertical versions separately. Cropping a wide frame can hide a product, push subtitles under interface controls, or leave too little room for the headline. Different placements also need a check of text size and safe areas.",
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
    title: "How to design a key visual for a food or beverage launch",
    description:
      "Plan a food or beverage campaign key visual around the product, one promise, and the placements it needs to fit. See how the Mr. Brown launch carried its idea across posters.",
    projectId: "mr-brown",
    caseNote:
      "The Mr. Brown iced milk coffee launch has three energy-led posters and a fourth with a more relaxed mood. The coffee and pack anchor the series while the mood changes. Look at them in sequence and see which cues tell you the posters belong to the same launch.",
    servicePath: designPath,
    serviceLabel: "Campaign graphic design for food and beverage",
    sections: [
      {
        title: "Pick one thing the audience should remember",
        paragraphs: [
          "A campaign key visual is the main composition that establishes a launch’s product hierarchy, message and visual cues. For food and beverage, decide whether that first impression should be taste, occasion, a new ingredient, or the offer itself.",
          "Write the promise in one sentence and choose which visual evidence supports it. A chilled can and condensation can cue refreshment. A cross-section of a cake can show its filling. Select images and type based on the first detail a shopper needs to notice.",
        ],
      },
      {
        title: "Separate the constants from the variables",
        paragraphs: [
          "Choose what should survive every adaptation. That might be the scale of the pack, a background color, a type treatment, or a consistent relationship between the product and the headline.",
          "Give the variable elements a job. A headline can change with the occasion. The layout can move an offer to the foreground for retail. A new image crop can suit a narrow story placement while keeping the pack identifiable.",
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
