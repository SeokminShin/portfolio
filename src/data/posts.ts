export interface Post {
  title: string;
  date: string;
  /** Set when the text was rewritten after publication; shown under the title. */
  updated?: string;
  excerpt: string;
  slug: string;
  category: string;
  themeColor: 'amber' | 'crimson';
  /** Compact homepage labels; full essay titles and social cards stay unchanged. */
  shortTitle?: string;
  shortExcerpt?: string;
  /**
   * Withheld from the site while true. The essay drops out of `posts`, so the
   * blog index, the homepage cards, the research page, the sitemap and the card
   * generator all skip it in one move.
   *
   * Taking it out of routing is a separate step, because the route exists as a
   * file rather than as data: move src/app/posts/<slug>/ to _<slug>/, which Next
   * excludes from routing along with everything under it. Undo both to republish.
   */
  draft?: boolean;
}

/** Every essay ever written here, drafts included. */
const allPosts: Post[] = [
  {
    title: "The Curve We Cannot Read: On the Structural Indistinguishability of Interfacial Kinetics",
    date: "September 15, 2026",
    updated: "December 29, 2026",
    excerpt: "Butler–Volmer, modified BV, MHC, and CIET become the same equation near equilibrium. Where do they start to differ, and what do we need to tell them apart?",
    slug: "kinetic-model-degeneracy",
    shortTitle: "The Curve We Cannot Read",
    shortExcerpt: "What a current–overpotential curve can and cannot tell us about interfacial kinetics.",
    category: "Core Philosophy",
    themeColor: "crimson"
  },
  {
    title: "The Number We Agree to Trust: pH and the Architecture of Convention",
    date: "July 31, 2026",
    updated: "December 29, 2026",
    excerpt: "We cannot measure the activity of a single ion, but we trust pH every day. What can battery kinetics learn from this?",
    slug: "ph-convention-architecture",
    shortTitle: "The Number We Agree to Trust",
    category: "Core Philosophy",
    themeColor: "amber"
  },
  {
    title: "The Potential We Do Not Measure",
    date: "June 27, 2026",
    updated: "December 29, 2026",
    excerpt: "What does a voltmeter actually measure? Reading voltage again with the Gibbs–Guggenheim principle.",
    slug: "potential-we-do-not-measure",
    category: "Core Philosophy",
    themeColor: "crimson"
  },
  {
    title: "The Measurement Challenge: Decoupling Intercalation Kinetics",
    date: "June 15, 2026",
    updated: "December 29, 2026",
    excerpt: "About our Viewpoint in ACS Energy Letters. We tested whether three reported methods can recover known charge-transfer kinetics.",
    slug: "measurement-challenge",
    shortTitle: "The Measurement Challenge",
    category: "Viewpoint Review",
    themeColor: "crimson"
  },
  {
    title: "Product Leaves, Product Stays: Chemical Capacitance",
    date: "April 29, 2026",
    excerpt: "Why storing the reaction product changes how we think about electrochemical measurements.",
    slug: "chemical-capacitance",
    shortTitle: "Product Leaves, Product Stays",
    shortExcerpt: "Why storing the reaction product changes how we think about electrochemical measurements.",
    category: "Core Philosophy",
    themeColor: "amber"
  },
  {
    title: "The Turning Point: From Catalysis to Fundamental Thermodynamics",
    date: "March 15, 2026",
    updated: "December 29, 2026",
    excerpt: "How I moved from making better catalysts to asking what we actually measure.",
    slug: "academic-transition",
    shortTitle: "The Turning Point",
    category: "The Turning Point",
    themeColor: "crimson"
  }
];

/**
 * The published essays, newest first. Every page and the card generator reads
 * this, so unpublishing one is a matter of setting `draft` rather than deleting
 * anything.
 */
export const posts: Post[] = allPosts.filter((entry) => !entry.draft);

/** Oldest first. The essays follow one line of thought, so this is how to read them. */
export const readingOrder: Post[] = [...posts].reverse();

/**
 * Looks up a published post by slug. Throws at build time rather than rendering
 * an empty page, so a renamed route can never ship with a silently missing entry.
 *
 * Resolving against `posts` rather than `allPosts` is deliberate: restoring a
 * route from its private folder without clearing `draft` then fails the build
 * instead of shipping a page that nothing links to.
 */
export function getPost(slug: string): Post {
  const post = posts.find((entry) => entry.slug === slug);
  if (!post) {
    throw new Error(
      `No published post for slug "${slug}" in src/data/posts.ts — ` +
        `either the entry is missing or it is still marked draft.`,
    );
  }
  return post;
}
