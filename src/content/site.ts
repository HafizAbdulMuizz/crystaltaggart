export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
  group?: "primary" | "explore";
}

export interface FacetItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  href: string;
  external?: boolean;
  image: string;
  imageAlt: string;
  accent: "violet" | "gold" | "rose" | "ivory";
}

export interface CreatingItem {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  external?: boolean;
  tag: string;
}

export interface JourneyStage {
  id: string;
  step: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
}

export const siteConfig = {
  name: "Dr. Crystal Taggart",
  shortName: "Crystal Taggart",
  title: "Crystal Taggart – Software Inventor | Futurist | Philosopher",
  description:
    "Unlock human potential with technology, philosophy, and meditation to reimagine systems and create heaven on earth.",
  url: "https://crystaltaggart.com",
  copyright: "© Copyright 2024 Crystal Taggart Enterprises. All Rights Reserved.",
  roleLine: "Software Inventor | Futurist | Philosopher",
  identityLine: "Crystal Taggart — Technologist and Entrepreneur",
  images: {
    logo: "/images/logo-white.webp",
    portrait: "/images/crystal-portrait.png",
    heroBg: "/images/hero-bg.webp",
    seekingGamma: "/images/seeking-gamma.webp",
    chiefInnovationOfficer: "/images/chief-innovation-officer.png",
    philosophers: "/images/philosophers.webp",
    archimedes: "/images/archimedes.webp",
    seekingSingularity: "/images/seeking-singularity.webp",
    aiGenius: "/images/ai-genius.webp",
  },
  social: {
    linkedin: "https://www.linkedin.com/in/crystaltaggart/",
    twitter: "https://twitter.com/CrystalTaggart",
    youtube: "https://www.youtube.com/@SeekingGamma",
    calendly: "https://calendly.com/crystal_taggart",
    chiefInnovationOfficer: "https://chiefinnovationofficer.ai/",
    meetup:
      "https://www.meetup.com/ai-entrepreneurs/events/304629149/?eventOrigin=group_events_list",
  },
} as const;

export const navItems: NavItem[] = [
  { label: "About Me", href: "/about-me", group: "primary" },
  { label: "Seeking Gamma", href: "/seeking-gamma", group: "primary" },
  { label: "AI Genius 101", href: "/ai-genius-101", group: "primary" },
  { label: "Seeking Singularity", href: "/seeking-singularity", group: "primary" },
  { label: "The Equanomics Manifesto", href: "/the-equanomics-manifesto", group: "primary" },
  { label: "Blog", href: "/blog", group: "primary" },
  { label: "Archimedes", href: "/archimedes", group: "explore" },
  {
    label: "Modern Slavery: A Manifesto for Liberation",
    href: "https://crystaltaggart.com/modern-slavery-a-manifesto-for-liberation/",
    external: true,
    group: "explore",
  },
  {
    label: "▶️ | Seeking Gamma",
    href: "https://www.youtube.com/@SeekingGamma",
    external: true,
    group: "explore",
  },
  {
    label: "Quantum Creation Summit",
    href: "https://crystaltaggart.com/?page_id=932",
    external: true,
    group: "explore",
  },
];

export const heroContent = {
  eyebrow: "Software Inventor · Futurist · Philosopher",
  headline: "Unlock human potential to create heaven on earth.",
  missionLabel: "Mission",
  missionCopy:
    "Unlock human potential with technology, philosophy, and meditation to reimagine systems and create heaven on earth.",
  primaryCta: {
    label: "Secure Your Seat",
    href: "/ai-genius-101",
  },
  secondaryCta: {
    label: "Learn More",
    href: "/about-me",
  },
};

export const marqueePhrases: string[] = [
  "Seeking Gamma",
  "Technology · Philosophy · Meditation",
  "AI Genius 101 & 102",
  "Creating Heaven on Earth",
  "Bridging Spirit & Science",
  "The Wisdom Economy",
  "Human Potential, Amplified",
];

export const aiGeniusContent = {
  eyebrow: "Online Course & Live Academy",
  title: "AI Genius 101 & 102",
  tracks: [
    {
      code: "101",
      title: "Automate Yourself",
      detail: "Build your AI assistant and reclaim your creative time.",
    },
    {
      code: "102",
      title: "Become a Software Inventor",
      detail: "Turn your ideas into real, working software with AI collaborators.",
    },
  ],
  collaborators:
    "With Dr. Crystal Taggart, Guy ChatGPT, Claude, and our other AI collaborators.",
  headline: "Discover and Create your Genius, Superpowered by AI.",
  body: "This online course is for storytellers, entrepreneurs, and creators ready to bring their message to life — with the support of AI as a true collaborator.",
  subBody:
    "Everyone can become an AI-enabled genius. No tech experience required, just a laptop and imagination.",
  ctaLabel: "Secure Your Seat",
  secondaryLabel: "Learn more here",
  href: "/ai-genius-101",
  pricingTiers: [
    { price: "$222", label: "AI Genius 101: Build Your AI Assistant" },
    { price: "$555", label: "AI Genius 102: Become a Software Inventor" },
    { price: "$888", label: "AI Genius 101 + 102 + Source Code Access" },
  ],
};

export const fourFacetsContent = {
  eyebrow: "Four Expressions of One Vision",
  title: "The Four Facets of Crystal",
  facets: [
    {
      id: "seeking-gamma",
      title: "Seeking Gamma",
      subtitle: "The Spiritual Crystal",
      description:
        "Bridging spirit and science through measurable meditation. Using EEG technology to validate spiritual wisdom while connecting to source. We channel collective consciousness through meditation creating gateways to transcendence, turning potential into transformation.",
      href: "/seeking-gamma",
      image: "/images/seeking-gamma.webp",
      imageAlt: "Seeking Gamma — EEG-guided meditation and consciousness",
      accent: "violet",
    },
    {
      id: "chief-innovation-officer",
      title: "Chief Innovation Officer",
      subtitle: "The Technology Crystal",
      description:
        "Building bridges between human potential and artificial intelligence. Creating ethical AI systems that amplify our capabilities while preserving what makes us uniquely human.",
      href: "https://chiefinnovationofficer.ai/",
      external: true,
      image: "/images/chief-innovation-officer.png",
      imageAlt: "Chief Innovation Officer — Ethical AI systems",
      accent: "gold",
    },
    {
      id: "philosophers",
      title: "PhilosopHers",
      subtitle: "The Wise Crystal",
      description:
        "Reimagining philosophy through a feminine lens: where wisdom meets vision. Exploring technology, creativity, consciousness and ethics to create new stories of human potential.",
      href: "/the-equanomics-manifesto",
      image: "/images/philosophers.webp",
      imageAlt: "PhilosopHers — Feminine philosophy and wisdom",
      accent: "rose",
    },
    {
      id: "archimedes",
      title: "Archimedes",
      subtitle: "The Transformation Crystal",
      description:
        "Transforming vision into reality: leveraging collective wisdom and technology to create systems that serve the 99%. Where intelligent design meets innovation to create heaven on earth.",
      href: "/archimedes",
      image: "/images/archimedes.webp",
      imageAlt: "Archimedes — Systems serving the 99%",
      accent: "ivory",
    },
  ] satisfies FacetItem[],
};

export const whatImCreatingContent = {
  eyebrow: "Living Works & Community",
  title: "What am I Creating?",
  items: [
    {
      id: "reading-and-ideas",
      tag: "Philosophy",
      title: "Reading & Ideas",
      description:
        "Books are seeds of transformation. Join me as I explore consciousness, technology, philosophy, and innovation through powerful ideas that shape our future.",
      ctaLabel: "Read More",
      href: "/the-equanomics-manifesto",
    },
    {
      id: "ai-entrepreneurs",
      tag: "Every Tuesday",
      title: "AI Entrepreneurs Community",
      description:
        "Every Tuesday, innovators gather to explore the frontiers of AI. We share insights, demonstrate real solutions, and build bridges between imagination and implementation.",
      ctaLabel: "Read More",
      href: "https://www.meetup.com/ai-entrepreneurs/events/304629149/?eventOrigin=group_events_list",
      external: true,
    },
    {
      id: "recent-articles",
      tag: "Journal",
      title: "Recent Articles",
      description:
        "Thoughts on technology, consciousness, and creating heaven on earth. Exploring everything from meditation metrics to ethical AI development.",
      ctaLabel: "Read More",
      href: "/blog",
    },
    {
      id: "archimedes-lever",
      tag: "Movement",
      title: "Archimedes Lever",
      description:
        "A movement to create the Wisdom Economy. Combining ancient wisdom with modern technology to build systems that serve humanity's highest potential.",
      ctaLabel: "Read More",
      href: "/archimedes",
    },
  ] satisfies CreatingItem[],
};

export const journeyContent = {
  eyebrow: "From Powerless to Powerful",
  title: "My Journey",
  stages: [
    {
      id: "choices",
      step: "01",
      title: "CHOICES",
      description:
        "Life presents crossroads. At 21, as a young mother, I chose technology as my path to independence and empowerment. Each choice since has been a step toward creating a life I love.",
      href: "/about-me",
      ctaLabel: "Learn More",
    },
    {
      id: "technology",
      step: "02",
      title: "TECHNOLOGY",
      description:
        "Three generations of women in tech: from my grandmother's punch cards to my mother's mainframes to my journey as a Software Inventor. 28 years of turning technical expertise into innovation.",
      href: "/about-me",
      ctaLabel: "Learn More",
    },
    {
      id: "transformation",
      step: "03",
      title: "TRANSFORMATION",
      description:
        "In 2021, meditation opened doorways to deeper understanding. Technology became more than a career - it became a tool for expanding consciousness and human potential.",
      href: "/seeking-gamma",
      ctaLabel: "Learn More",
    },
    {
      id: "wisdom",
      step: "04",
      title: "WISDOM",
      description:
        "Drawing inspiration from great innovators and thinkers throughout history, I'm reimagining systems to serve humanity and create heaven on earth.",
      href: "/archimedes",
      ctaLabel: "Learn More",
    },
  ] satisfies JourneyStage[],
};

export const contactContent = {
  eyebrow: "Connect & Collaborate",
  title: "Get In Touch",
  subtitle: "Crystal Taggart · Technologist and Entrepreneur",
  description:
    "Ready to explore AI innovation, EEG-guided consciousness, or systems built for human flourishing? Let’s start a conversation.",
  ctaLabel: "Book an Appointment",
  ctaHref: "https://calendly.com/crystal_taggart",
};
