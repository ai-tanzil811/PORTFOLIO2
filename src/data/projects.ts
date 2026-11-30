import { links } from "./links";

export type ArchiveProject = {
  title: string;
  role: string;
  group: "build" | "research";
  summary: string;
  technologies: string[];
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  link: string;
  linkLabel: string;
};

export const moreProjects: ArchiveProject[] = [
  {
    title: "Chest X-ray model comparison",
    role: "Experiments and model comparison",
    group: "research",
    summary:
      "Compared CNN, Vision Transformer, and medical foundation-model backbones for multi-label thoracic disease classification.",
    technologies: ["PyTorch", "DenseNet-121", "RAD-DINO", "BioViL-T"],
    image: {
      src: "/images/work/chest-xray-distillation.webp",
      alt: "Chest X-ray knowledge-distillation pipeline with ConvNeXt-Tiny and RAD-DINO teachers, a calibrated student model, and multi-label findings",
      width: 480,
      height: 282,
    },
    link: links.kaggle,
    linkLabel: "Kaggle profile",
  },
  {
    title: "Nirapod",
    role: "UX research and prototype contributor",
    group: "build",
    summary:
      "An adaptive emergency-alert concept for stressful, low-connectivity situations, developed through HCI research and interaction prototyping.",
    technologies: ["HCI", "Figma", "UX research"],
    image: {
      src: "/images/work/nirapod-dashboard.webp",
      alt: "Nirapod safety dashboard showing active shield status, safe-route navigation, safe-haven location, and instant SOS controls",
      width: 344,
      height: 765,
    },
    link: "https://nirapod-hci.netlify.app/",
    linkLabel: "Survey portal",
  },
  {
    title: "SecureVoice",
    role: "Database and web contributor",
    group: "build",
    summary:
      "A civic reporting platform with geotagged reports, a Bangladesh incident map, status tracking, and an administrative dashboard.",
    technologies: ["Node.js", "Express", "MySQL", "Leaflet"],
    image: {
      src: "/images/work/securevoice-map.webp",
      alt: "SecureVoice map of Bangladesh with incident pins and anonymous-report controls",
      width: 720,
      height: 360,
    },
    link: "https://github.com/ai-tanzil811/DBMS-Project-Spring-25",
    linkLabel: "Repository",
  },
  {
    title: "MediVault",
    role: "Application and database builder",
    group: "build",
    summary:
      "A pharmacy inventory and ordering system with stock and expiry tracking, reservations, and a normalized relational schema.",
    technologies: ["MySQL", "JavaScript", "Inventory systems"],
    image: {
      src: "/images/work/medivault.webp",
      alt: "MediVault clinical medication-management landing page with user and administrator entry points",
      width: 630,
      height: 352,
    },
    link: "https://github.com/ai-tanzil811/MediVault",
    linkLabel: "Repository",
  },
  {
    title: "tanzil: Terminal Portfolio",
    role: "Creator",
    group: "build",
    summary:
      "An interactive command-line portfolio with mini-games, distributed on PyPI with zero third-party runtime dependencies.",
    technologies: ["Python", "CLI", "PyPI"],
    image: {
      src: "/images/work/terminal-portfolio.webp",
      alt: "AI Tanzil terminal portfolio showing command-line navigation for about, projects, skills, contact, games, and quit",
      width: 544,
      height: 308,
    },
    link: "https://pypi.org/project/tanzil/",
    linkLabel: "PyPI package",
  },
  {
    title: "EarnNLearn",
    role: "System design and Figma contributor",
    group: "build",
    summary:
      "A campus micro-job marketplace explored through system workflows, database planning, and interface prototypes.",
    technologies: ["System design", "Figma", "Database modeling"],
    image: {
      src: "/images/work/earnnlearn.webp",
      alt: "EarnNLearn student micro-job platform landing page with the message Earn and Learn, Grow Together",
      width: 490,
      height: 341,
    },
    link: "https://github.com/pawpaw64/EarnNLearn-System-Design",
    linkLabel: "Repository",
  },
];
