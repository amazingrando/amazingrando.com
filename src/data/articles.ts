export type Article = {
  title: string;
  /** ISO date (YYYY-MM-DD), or null when the publish date is unknown */
  date: string | null;
  /** Link to the article, or null when no public URL is known */
  url: string | null;
  /** Where it was published: the blog, or the YouTube channel for videos */
  publication: string;
  /** Defaults to 'article' */
  kind?: 'article' | 'video';
  coAuthors?: string[];
};

export const articles: Article[] = [
  // Sparkbox
  {
    title: 'First Steps with Figma Code Layers, Part One',
    date: '2026-12-02',
    url: 'https://sparkbox.com/foundry/first-step-with-figma-code-layers',
    publication: 'Sparkbox',
  },
  {
    title: 'Finding and Fixing Design System Drift',
    date: '2026-08-10',
    url: 'https://sparkbox.com/foundry/finding_and_fixing_design_system_drift',
    publication: 'Sparkbox',
  },

  // Four Kitchens
  {
    title: 'askYale: How an AI chatbot improves access to information across campus',
    date: '2024-09-17',
    url: 'https://www.fourkitchens.com/blog/development/askyale-leveraging-ai-streamline-student-info-access/',
    publication: 'Four Kitchens',
  },
  {
    title: 'How to create a content strategy in 30 minutes',
    date: '2024-05-01',
    url: 'https://www.fourkitchens.com/blog/digital-strategy/content-strategy-quick-creation/',
    publication: 'Four Kitchens',
  },
  {
    title: 'Faster, more effective design and development with the Emulsify UI kit',
    date: '2023-10-20',
    url: 'https://www.fourkitchens.com/blog/design-ux/emulsify-ui-kit-design-development-efficiency/',
    publication: 'Four Kitchens',
  },
  {
    title: 'How Emulsify jumpstarts your development teams',
    date: '2023-02-03',
    url: 'https://www.fourkitchens.com/blog/design-ux/increase-digital-project-efficiency-emulsify/',
    publication: 'Four Kitchens',
  },
  {
    title: 'Bring design and development together with Emulsify and Figma',
    date: '2022-08-15',
    url: 'https://www.fourkitchens.com/blog/design-ux/unify-design-development-figma-tokens/',
    publication: 'Four Kitchens',
    coAuthors: ['Brian Lewis'],
  },
  {
    title: 'Design systems present a challenge — and a solution — for higher ed institutions',
    date: '2022-02-24',
    url: 'https://www.fourkitchens.com/blog/design-ux/design-systems-higher-ed-digital-presence',
    publication: 'Four Kitchens',
  },
  {
    title: "Draw a stronger connection with website visitors through 'comfortable personalization'",
    date: '2020-08-26',
    url: 'https://www.fourkitchens.com/blog/design-ux/website-personalization-guidance',
    publication: 'Four Kitchens',
  },
  {
    title: 'Why your institution should prioritize a design system',
    date: '2020-04-14',
    url: 'https://www.fourkitchens.com/blog/design-ux/why-your-institution-should-prioritize-a-design-system/',
    publication: 'Four Kitchens',
  },
  {
    title: 'Design systems: Start small, grow later',
    date: '2019-11-27',
    url: 'https://www.fourkitchens.com/blog/design-ux/design-systems-start-small-grow-later/',
    publication: 'Four Kitchens',
  },
  {
    title: 'The design journey of SDSU Extension',
    date: '2019-01-28',
    url: 'https://www.fourkitchens.com/blog/client-stories/design-journey-sdsu-extension/',
    publication: 'Four Kitchens',
  },
  {
    title: 'Design thinking benefits your bottom line and reduces risk',
    date: '2018-05-23',
    url: 'https://www.fourkitchens.com/blog/design-ux/design-thinking-benefits-bottom-line-reduces-risk/',
    publication: 'Four Kitchens',
  },
  {
    title: 'Designing an energetic and entrepreneurial website',
    date: '2017-07-18',
    url: 'https://www.fourkitchens.com/blog/design-ux/designing-energetic-entrepreneurial-website/',
    publication: 'Four Kitchens',
  },
  {
    title: 'Trip Report: DrupalCon 2017',
    date: '2017-05-09',
    url: null,
    publication: 'Four Kitchens',
  },
  {
    title: 'Frontend style guide miniseries, part two: KSS Node',
    date: '2016-11-10',
    url: 'https://www.fourkitchens.com/blog/design-ux/frontend-style-guide-miniseries-part-two-kss-node/',
    publication: 'Four Kitchens',
  },
  {
    title: 'Launch announcement: NYU Wagner Graduate School of Public Service',
    date: '2016-11-02',
    url: 'https://www.fourkitchens.com/blog/article/launch-announcement-nyu-wagner-graduate-school-public-service/',
    publication: 'Four Kitchens',
  },

  // Medium
  {
    title: 'Manage Big Projects Without Losing Control (or Your Sanity)',
    date: '2025-02-07',
    url: 'https://medium.com/@amazingrando/manage-big-projects-without-losing-control-or-your-sanity-eef54d07d607',
    publication: 'Medium',
  },
  {
    title: 'Three ways to make your UX portfolio more memorable',
    date: '2025-02-06',
    url: 'https://medium.com/@amazingrando/three-ways-to-make-your-ux-portfolio-more-memorable-35c98b99332f',
    publication: 'Medium',
  },
  {
    title: "The 3 proven strategies I've used as a (former) University editor to quickly and easily create content (almost no extra time needed)",
    date: '2024-08-13',
    url: 'https://medium.com/@amazingrando/the-3-proven-strategies-ive-used-as-a-former-university-editor-to-quickly-and-easily-create-c111aa3bba69',
    publication: 'Medium',
  },
  {
    title: 'Changing the UI for logged in users—Tailwind variant classes based on Drupal user roles',
    date: '2024-06-17',
    url: 'https://medium.com/@amazingrando/changing-the-ui-for-logged-in-users-tailwind-variant-classes-based-on-drupal-user-roles-20e295b33386',
    publication: 'Medium',
  },
  {
    title: 'Managing complex change—a useful chart',
    date: '2024-05-31',
    url: 'https://medium.com/@amazingrando/managing-complex-change-a-useful-chart-562e6aaa4f65',
    publication: 'Medium',
  },
  {
    title: 'SEO is more than just marketing',
    date: '2024-05-28',
    url: 'https://medium.com/@amazingrando/seo-is-more-than-just-marketing-0bb55aa56f06',
    publication: 'Medium',
  },
  {
    title: 'Every morning…',
    date: '2024-04-23',
    url: 'https://medium.com/@amazingrando/every-morning-584ba2dca4e7',
    publication: 'Medium',
  },
  {
    title: "You're in good company",
    date: '2024-04-18',
    url: 'https://medium.com/@amazingrando/youre-in-good-company-b92da0b6ac76',
    publication: 'Medium',
  },
  {
    title: 'What is basic to you may be advanced to others',
    date: '2024-04-09',
    url: 'https://medium.com/@amazingrando/what-is-basic-to-you-may-be-advanced-to-others-88a55ef532ad',
    publication: 'Medium',
  },
  {
    title: 'The offer that no one will ever take me up on',
    date: '2024-04-08',
    url: 'https://medium.com/@amazingrando/the-offer-that-no-one-will-ever-take-me-up-on-087bac8b19d4',
    publication: 'Medium',
  },
  {
    title: 'Don\'t get in the rut of needing to solve things the "right" way, because there is no single "right"…',
    date: '2023-12-06',
    url: 'https://medium.com/@amazingrando/dont-get-in-the-rut-of-needing-to-solve-things-the-right-way-because-there-is-no-single-right-1ec43427fded',
    publication: 'Medium',
  },
  {
    title: 'Designers, start your portfolio in a Google doc, every time. Your content tells your story.',
    date: '2023-12-05',
    url: 'https://medium.com/@amazingrando/designers-start-your-portfolio-in-a-google-doc-every-time-your-content-tells-your-story-19234613cdf6',
    publication: 'Medium',
  },
  {
    title: 'Three easy steps to start improving your university website',
    date: '2023-11-29',
    url: 'https://medium.com/@amazingrando/three-easy-steps-to-start-improving-your-university-website-6c1b9de85d02',
    publication: 'Medium',
  },

  // YouTube talks (playlist PL752rfJII3mLqPLfDIb8mYxB-kYHV3-1e)
  {
    title: "Moving at the Speed of Content for Decoupled Days 2025",
    date: '2025-08-18',
    url: 'https://www.youtube.com/watch?v=1F-5bZC_M7Q',
    publication: "Randy Oest",
    kind: 'video',
  },
  {
    title: "The 30 Minute Content Strategist -From Concept to Plan",
    date: '2024-05-14',
    url: 'https://www.youtube.com/watch?v=fpLzHzFAULM',
    publication: "Drupal Association",
    kind: 'video',
  },
  {
    title: "Revolutionizing Conversations -  AI Chat Integration on YaleSites",
    date: '2024-05-14',
    url: 'https://www.youtube.com/watch?v=QzMv2Z4AUx0',
    publication: "Drupal Association",
    kind: 'video',
  },
  {
    title: "Talking Drupal #375 - Being A Creative Director",
    date: '2022-11-28',
    url: 'https://www.youtube.com/watch?v=jzhgcU9UYoE',
    publication: "Talking Drupal",
    kind: 'video',
  },
  {
    title: "Frontend & Figma Magic, Building a Connected UI Kit for Emulsify • Decoupled Days 2022",
    date: '2022-08-30',
    url: 'https://www.youtube.com/watch?v=bt0CKVGkl-c',
    publication: "Four Kitchens",
    kind: 'video',
  },
  {
    title: "Randy Oest of Four Kitchens on the State of Designer and Developer Tooling",
    date: '2022-09-15',
    url: 'https://www.youtube.com/watch?v=Tnvx3L00y_A',
    publication: "Pantheon",
    kind: 'video',
  },
  {
    title: "Using a single Frontend Design System for WordPress and Drupal with Emulsify",
    date: '2020-05-01',
    url: 'https://www.youtube.com/watch?v=XHnDXxQ-cjI',
    publication: "CMS Philly",
    kind: 'video',
  },
  {
    title: "A Modern Designer's Workflow",
    date: '2019-03-22',
    url: 'https://www.youtube.com/watch?v=kzRiNBnFSP0',
    publication: "MidCamp",
    kind: 'video',
  },
  {
    title: "DrupalCon Seattle 2019: A Modern Designer's Workflow",
    date: '2019-04-12',
    url: 'https://www.youtube.com/watch?v=4iY0w8hcl9g',
    publication: "Drupal Association",
    kind: 'video',
  },
  {
    title: "DrupalCon Nashville 2018: Maintaining Design Consistency Across Every Channel",
    date: '2018-04-11',
    url: 'https://www.youtube.com/watch?v=N694kGsy2o0',
    publication: "Drupal Association",
    kind: 'video',
  },
  {
    title: "Front-end Tooling: A Panel Discussion",
    date: '2018-06-29',
    url: 'https://www.youtube.com/watch?v=1e9l1E7ED2g',
    publication: "Design 4 Drupal, Boston",
    kind: 'video',
  },
  {
    title: "Maintaining Design Consistency Across Every Channel",
    date: '2018-06-28',
    url: 'https://www.youtube.com/watch?v=EzSK0K_c4bw',
    publication: "Design 4 Drupal, Boston",
    kind: 'video',
  },
  {
    title: "Identity Crisis w/ Randy Oest | Wireframe Live",
    date: '2026-05-08',
    url: 'https://www.youtube.com/watch?v=1N56-sGFerk',
    publication: "Design Systems House",
    kind: 'video',
  },
];

/** Articles sorted newest first; undated articles go last. */
export const articlesByDate = [...articles].sort((a, b) => {
  if (!a.date) return 1;
  if (!b.date) return -1;
  return b.date.localeCompare(a.date);
});
