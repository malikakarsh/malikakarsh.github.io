import { portfolioData, links } from "./portfolio";
import { fastInfer, selectedProjects } from "./projects";
import { engineeringToolkit } from "./skills";
import { technicalActivities } from "./activities";

// Edit content here. Reorder, hide, or add sections in homeSections below.
// Presentation lives in components/HomeSections.tsx.
export const homeContent = {
  hero: {
    id: "home",
    name: "AKARSH MALIK",
    role: "/ SOFTWARE ENGINEER · ML SYSTEMS & AGENTIC AI",
    availability: "Open to opportunities",
    headline: "ML Systems, GPU Kernels &",
    headlineAccent: "LLM Inference",
    description:
      "I’m Akarsh, a software engineer focused on GPU kernels, LLM inference, and performance-oriented ML systems, with experience building agentic AI systems and production software.",
    education: "MS Computer Science @ NYU",
    location: "New York",
    cta: { label: "Explore my work", href: "#work" },
    performance: {
      title: "FastInfer",
      subtitle: "Triton / PyTorch / GPU Kernels",
      benchmark: fastInfer.benchmark,
    },
    metrics: [
      {
        value: "2",
        suffix: "years",
        label: "Professional experience",
        href: "#experience",
      },
      {
        value: "1963",
        suffix: "",
        label: "LeetCode peak · Knight",
        href: "#algorithms",
      },
      {
        value: "NYU",
        suffix: "",
        label: "MS Computer Science",
        href: "#education",
      },
      {
        value: "GPU / ML Systems",
        suffix: "",
        label: "Triton · PyTorch · Performance",
        href: "#fastinfer",
      },
    ],
  },
  featured: {
    id: "work",
    title: "Featured Project",
    project: fastInfer,
    principles: [
      {
        title: "Kernel optimization.",
        description:
          "Implemented and benchmarked a Triton GEMV kernel for single-token inference, alongside RMSNorm, softmax, and SwiGLU kernels.",
      },
      {
        title: "Correctness.",
        description:
          "Validated GPU outputs against PyTorch and higher-precision references before performance measurement.",
      },
      {
        title: "Model integration.",
        description:
          "Integrated opt-in kernel replacements into cached Qwen decoding and measured whether isolated kernel improvements translated into lower end-to-end latency.",
      },
    ],
    cta: "Explore the repository",
  },
  experience: {
    id: "experience",
    title: "Experience",
    professionalTitle: "Professional Experience",
    entries: portfolioData.experience.map((job, index) => ({
      ...job,
      type: index === 0 ? "Full-time" : "Internship",
      location: null as string | null,
      companyUrl: null as string | null,
      bullets: [] as string[],
      technologies: [] as string[],
    })),
    studentOrganizations: technicalActivities,
  },
  projects: {
    id: "projects",
    title: "Selected Projects",
    description:
      "Inference optimization, interactive data visualization, and real-time auctions.",
    entries: selectedProjects,
    cta: { label: "More projects on GitHub", href: links.github },
  },
  algorithms: {
    id: "algorithms",
    title: "Algorithms & Problem Solving",
    description:
      "LeetCode Knight with a peak contest rating of 1963. My algorithm practice includes graphs, dynamic programming, trees, and binary search.",
    rank: "LeetCode Knight",
    rating: "1963",
    ratingLabel: "PEAK CONTEST RATING",
    ranking: "Top 3.22% worldwide",
    badge: "/knight.png",
    cta: { label: "View LeetCode profile", href: links.leetcode },
  },
  notes: {
    id: "notes",
    title: "Technical Notes",
    description: "Technical findings and benchmark methodology from FastInfer.",
    entries: [
      {
        title: "FastInfer implementation notes",
        description:
          "Kernel implementation notes and benchmark analyses are available in the FastInfer repository.",
        tags: ["Kernels", "Measurement", "Correctness"],
        cta: {
          label: "Read repository notes",
          href: `${fastInfer.link}/tree/main/notes`,
        },
      },
    ],
  },
  about: {
    id: "about",
    title: "About",
    photo: {
      src: "/profile-current.png",
      alt: "Akarsh Malik",
    },
    paragraphs: [
      "I’m pursuing my master’s in Computer Science at NYU after two years as a Data Scientist at AB InBev. My work includes agentic AI projects using LangGraph and LangChain, alongside interests in distributed systems and LLM orchestration.",
      "I’m currently working on Triton kernels and studying how kernel performance translates to LLM inference latency.",
    ],
    interests: {
      label: "Personal Interests",
      description:
        "I enjoy running and hiking. My personal best running pace is 4:50 min/km.",
      photos: [
        {
          src: "/interests/mountain-at-blue-hour.webp",
          largeSrc: "/interests/mountain-at-blue-hour-large.webp",
          alt: "A sharp, snow-streaked mountain peak beneath a deep blue sky.",
          title: "Mountain at blue hour",
        },
        {
          src: "/interests/starlit-ridge.webp",
          largeSrc: "/interests/starlit-ridge-large.webp",
          alt: "A dark mountain ridge with a snowy summit beneath a sky full of stars.",
          title: "Starlit ridge",
        },
        {
          src: "/interests/night-sky-over-peaks.webp",
          largeSrc: "/interests/night-sky-over-peaks-large.webp",
          alt: "A field of stars above overlapping mountain silhouettes.",
          title: "Night sky over the peaks",
        },
        {
          src: "/interests/tent-under-stars.webp",
          largeSrc: "/interests/tent-under-stars-large.webp",
          alt: "A tent glows orange and green below a starry sky and a dark mountain ridge.",
          title: "Tent under the stars",
        },
        {
          src: "/interests/campsite-above-the-valley.webp",
          largeSrc: "/interests/campsite-above-the-valley-large.webp",
          alt: "A small tent sits on a grassy campsite overlooking layers of mountains beneath a bright sky.",
          title: "Campsite above the valley",
        },
        {
          src: "/interests/open-ridgeline.webp",
          largeSrc: "/interests/open-ridgeline-large.webp",
          alt: "A hiker stands with arms outstretched on a golden, snow-dusted ridge.",
          title: "Open ridgeline",
        },
      ],
    },
    cta: { label: "Let's Connect", href: links.email },
  },
  education: {
    id: "education",
    title: "Education",
    education: portfolioData.education,
    skillsLabel: "Technical Skills",
    skills: engineeringToolkit,
  },
} as const;

export type HomeSectionKey = keyof typeof homeContent;
export const homeSections: { type: HomeSectionKey; enabled: boolean }[] = [
  { type: "hero", enabled: true },
  { type: "featured", enabled: true },
  { type: "projects", enabled: true },
  { type: "experience", enabled: true },
  { type: "algorithms", enabled: true },
  { type: "notes", enabled: false },
  { type: "about", enabled: true },
  { type: "education", enabled: true },
];
export const siteChrome = {
  navigation: [
    { href: "#work", label: "Work" },
    { href: "#projects", label: "Projects" },
    { href: "#experience", label: "Experience" },
    { href: "#algorithms", label: "Algorithms" },
    { href: "#about", label: "About" },
    { href: "#education", label: "Education" },
  ],
  socialLinks: [
    { label: "GitHub", href: links.github },
    { label: "LinkedIn", href: links.linkedin },
  ],
  footer: {
    tagline: "Software Engineer · New York",
    name: "Akarsh Malik",
    links: [
      { label: "Email", href: links.email },
      { label: "GitHub", href: links.github },
      { label: "LinkedIn", href: links.linkedin },
    ],
  },
  terminal: {
    enabled: false,
    prompt: "akarsh@malik:~$",
    hint: "Optional terminal",
  },
};
