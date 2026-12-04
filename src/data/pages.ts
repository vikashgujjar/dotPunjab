/*
 * DRAFT POLICY TEXT — placeholders for layout review only. Dot Punjab TV
 * must supply the final legal text (open question Q16). These pages will be
 * editable in the Laravel CMS (pages table).
 */
export type PolicyPage = {
  title: string;
  intro: string;
  updated: string;
  sections: { heading: string; paragraphs?: string[]; list?: string[] }[];
};

export const policyPages: Record<"privacy" | "terms" | "corrections", PolicyPage> = {
  privacy: {
    title: "Privacy Policy",
    intro: "How Dot Punjab TV collects, uses and protects your information.",
    updated: "2026-12-02",
    sections: [
      {
        heading: "What we collect",
        list: [
          "Account details you give us when you join the free Dot Punjab Club: your name, email address and password.",
          "Saved stories, saved videos and your movie watchlist.",
          "Messages and stories you send through our forms.",
          "Basic usage data, such as pages viewed, measured by our analytics tool.",
        ],
      },
      {
        heading: "How we use it",
        paragraphs: [
          "We use your details to run your account, show your saved items and, only if you ask, send the weekly digest. We use usage data to understand which stories are useful to readers.",
          "We do not sell your personal information.",
        ],
      },
      {
        heading: "Your choices",
        paragraphs: [
          "You can change your newsletter preference or delete your account at any time. Deleting your account removes your saved items and watchlist.",
        ],
      },
      { heading: "Contact", paragraphs: ["Questions about privacy can be sent through our contact page."] },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    intro: "The rules for using the Dot Punjab TV website and the free Dot Punjab Club.",
    updated: "2026-12-02",
    sections: [
      {
        heading: "Using this website",
        paragraphs: [
          "Our news, charts and videos are free to read and watch. You may share links to our stories. Please do not copy whole articles or images without permission.",
        ],
      },
      {
        heading: "Membership",
        paragraphs: [
          "The Dot Punjab Club is free. There are no paid plans. We may suspend accounts that are used for spam or abuse.",
        ],
      },
      {
        heading: "Stories you send us",
        paragraphs: [
          "When you send a story, you confirm it is true to the best of your knowledge. Our editors decide whether and how to publish it, and may contact you to check details.",
        ],
      },
      {
        heading: "Advertising",
        paragraphs: [
          "Advertisements are labelled. Advertisers are responsible for their own offers; links to advertisers open their websites in a new tab.",
        ],
      },
    ],
  },
  corrections: {
    title: "Corrections Policy",
    intro: "We aim to be accurate. When we get something wrong, we fix it and tell you.",
    updated: "2026-12-02",
    sections: [
      {
        heading: "Our commitment",
        paragraphs: [
          "If a story contains a factual error, we correct it as quickly as we can and add a correction note at the end of the story explaining what changed.",
          "Small spelling or style fixes that do not change the meaning are made without a note.",
        ],
      },
      {
        heading: "How to report an error",
        paragraphs: [
          "Use our contact page and choose 'Correction request'. Please include the story link and what you believe is wrong. An editor reviews every request.",
        ],
      },
      {
        heading: "Opinion and advertising",
        paragraphs: [
          "Opinion pieces are clearly labelled. Advertising and sponsored content are always marked and are never presented as news.",
        ],
      },
    ],
  },
};
