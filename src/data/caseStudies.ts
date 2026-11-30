export type Figure = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  featured: boolean;
  section?: "build" | "research";
  period?: string;
  team?: string;
  role: string;
  problem: string;
  approach: string;
  contribution: string;
  result: string;
  limitations?: string;
  next: string;
  technologies: string[];
  cover?: Figure;
  gallery?: Figure[];
  artifacts: { label: string; url: string }[];
  disclaimer?: string;
  visual: "greenpeft" | "cohere" | "vlm" | "wearable" | "security" | "archive";
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "greenpeft",
    title: "GreenPEFT",
    eyebrow: "Green AI, LLM fine-tuning",
    summary:
      "A decision-support framework for choosing a fine-tuning strategy under real constraints on quality, memory, runtime, energy, carbon, and cost.",
    featured: true,
    section: "research",
    role: "Solo creator, researcher, and developer",
    problem:
      "There is no universally best PEFT method. LoRA, QLoRA, LoRA-FA, LISA, and full fine-tuning trade quality against VRAM, runtime, energy, and carbon differently, so teams working with a single GPU need recommendations that fit their actual constraints.",
    approach:
      "The framework runs controlled fine-tuning experiments on small open LLMs, records GPU telemetry and carbon estimates, audits invalid measurements, and trains Ridge surrogate models. Pareto-frontier extraction identifies non-dominated options while a Green Efficiency Index supports constraint-aware comparison.",
    contribution:
      "I independently framed the decision problem, designed and ran the experiments, built the telemetry and resource-aware evaluation pipeline, trained the surrogate models, and shipped both the web app and the green-peft Python package.",
    result:
      "Released as a live decision-support app, an installable Python package, a benchmark dataset on Kaggle, and a Ridge surrogate model on Hugging Face.",
    next:
      "Extend the benchmark to larger models and more tasks, then test whether the surrogate generalizes to unseen GPU hardware.",
    technologies: [
      "Python",
      "PyTorch",
      "Transformers",
      "PEFT",
      "scikit-learn",
      "CodeCarbon",
      "PyNVML",
    ],
    artifacts: [
      { label: "Live app", url: "https://green-peft.vercel.app/" },
      {
        label: "GitHub",
        url: "https://github.com/ai-tanzil811/Green-AI-Decision-Support-Frameworks",
      },
      { label: "PyPI", url: "https://pypi.org/project/green-peft/" },
      { label: "Hugging Face", url: "https://huggingface.co/ai-tanzil/GreenPEFT" },
      { label: "Kaggle dataset DOI", url: "https://doi.org/10.34740/KAGGLE/DSV/20178095" },
      { label: "Hugging Face DOI", url: "https://doi.org/10.57967/hf/10690" },
    ],
    visual: "greenpeft",
  },
  {
    slug: "cohere",
    title: "COHERE",
    eyebrow: "Spatial proteomics, final-year design project",
    summary:
      "Cross-cohort harmonization and representation transfer for cell-type annotation on cohorts a model has never seen.",
    featured: true,
    section: "research",
    team: "Team of 5",
    role: "Data pipelines and representation engineering",
    problem:
      "Spatial-proteomics cohorts differ in tissue, imaging platform, marker panel, and label vocabulary. Models trained on one cohort often fail on another, limiting reuse of expensive annotated data.",
    approach:
      "Seven public cancer cohorts across CODEX, IMC, and MIBI-TOF are harmonized into an approximately 6.06M-cell corpus with a 109-marker vocabulary, ABSENT tokens, and mid-rank ECDF normalization. A panel-aware set encoder and prototype classifier are evaluated with seven-fold leave-one-cohort-out testing.",
    contribution:
      "I built cohort standardization pipelines and mask-aware cell representations, implemented fold-local leakage controls so held-out cohort statistics never reach training, and produced the architecture and methodology diagrams.",
    result:
      "A reproducible harmonization pipeline and evaluation protocol spanning approximately 6.06M cells, seven cohorts, and three imaging platforms. Final metrics will accompany the team report.",
    next:
      "Add support-aware abstention analysis and test transfer when a target cohort's marker panel falls outside the training vocabulary.",
    technologies: [
      "Python",
      "PyTorch",
      "Set Transformers",
      "Representation Learning",
      "Kaggle T4",
    ],
    cover: {
      src: "/images/work/cohere-methodology.webp",
      alt: "COHERE seven-stage workflow from seven cohorts through harmonization, representation learning, leave-one-cohort-out evaluation, and cell-type output",
      width: 2000,
      height: 1496,
      caption: "Seven-stage COHERE workflow.",
    },
    artifacts: [
      {
        label: "Team repository",
        url: "https://github.com/Tabassum-Sumaiya13/transferable-celltype-representation",
      },
    ],
    visual: "cohere",
  },
  {
    slug: "vlm-hallucination",
    title: "Frequency-Aware VLM Reliability",
    eyebrow: "Multimodal LLM reliability, UIU CSE research",
    summary:
      "A training-free method for localizing where a vision-language model may hallucinate objects, using frequency-domain signals.",
    featured: true,
    section: "research",
    period: "May 2026 presentation",
    team: "Team of 3",
    role: "Problem and theory lead",
    problem:
      "Vision-language models can confidently describe objects that are not in an image. One possible cause is that visual encoders behave like low-pass filters, losing fine high-frequency detail before the language model receives the representation.",
    approach:
      "Local 2D DCT descriptors (spectral entropy, high-frequency energy ratio, and spectral flatness) produce a spatial risk map. Targeted Laplacian sharpening and Haar-wavelet preprocessing are then applied only where detail is likely to have been lost, without retraining the model.",
    contribution:
      "I developed and presented the problem framing and theory: the motivation, visual-encoder frequency loss, research gap, and project objectives.",
    result:
      "The May 2026 presentation reported a preliminary AUROC of 0.781 for hallucination localization on 2,000 MS-COCO 2017 validation images with LLaVA-1.5-7B.",
    limitations:
      "This is a preliminary presentation result on one model and one dataset. It has not yet been compared with attention-based localization baselines.",
    next:
      "Evaluate more VLMs and benchmarks, run per-descriptor ablations, and compare against attention-map baselines.",
    technologies: ["Python", "PyTorch", "LLaVA-1.5", "DCT", "Haar wavelets", "MS-COCO"],
    cover: {
      src: "/images/work/vlm-frequency-risk.webp",
      alt: "VLM hallucination-localization example comparing an original dining-table image, its frequency risk map, and the COCO ground-truth segmentation mask",
      width: 544,
      height: 207,
      caption: "Example comparison: original image, frequency-domain risk map, and COCO ground-truth mask.",
    },
    artifacts: [],
    visual: "vlm",
  },
  {
    slug: "fall-detection-wearable",
    title: "TinyML Fall-Detection Wearable",
    eyebrow: "Edge ML, IoT health monitoring",
    summary:
      "A wrist-worn prototype that detects falls on-device and streams heart rate and SpO2 readings to a caregiver dashboard.",
    featured: true,
    section: "build",
    team: "Team of 5",
    role: "ML pipeline, sensor calibration, schematics, and backend",
    problem:
      "Falls and sudden changes in vital signs are a major risk for older adults living alone. Help can arrive late when no caregiver knows an incident has happened.",
    approach:
      "An ESP32-S3 runs an Edge Impulse classifier over MPU6050 motion data. A MAX30102 measures heart rate and SpO2, an OLED provides local status, and a DS3231 timestamps events. Cloud services and a Node.js server feed a caregiver dashboard with live vitals, fall-probability history, and alerts.",
    contribution:
      "I prepared and preprocessed the motion data, trained the fall-detection model, calibrated the hardware sensors, designed the complete system schematics, and contributed to the backend that connected device readings and alerts to the caregiver interface.",
    result:
      "The team produced an enclosed wrist prototype and a working caregiver dashboard showing real-time vital readings, fall-probability trends, and alert states.",
    limitations:
      "Possible false positives and negatives, Wi-Fi dependency for remote alerts, and limited battery life. Detection performance has not been validated through a formal participant study.",
    next:
      "Add GSM and GPS fallbacks, run a structured evaluation with a documented protocol, and reduce power draw.",
    technologies: [
      "ESP32-S3",
      "Edge Impulse",
      "TinyML",
      "MPU6050",
      "MAX30102",
      "Node.js",
      "Next.js",
    ],
    cover: {
      src: "/images/work/wearable-wrist.webp",
      alt: "Fall-detection wearable prototype worn on a wrist with an OLED status display",
      width: 1280,
      height: 868,
    },
    gallery: [
      {
        src: "/images/work/wearable-circuit.webp",
        alt: "Circuit diagram connecting the ESP32-S3, motion sensor, heart-rate sensor, display, clock, battery, and alert hardware",
        width: 971,
        height: 678,
        caption: "System wiring and hardware architecture.",
      },
      {
        src: "/images/work/wearable-internals.webp",
        alt: "Internal sensor and controller wiring inside the wearable enclosure",
        width: 960,
        height: 1280,
        caption: "Prototype internals.",
      },
      {
        src: "/images/work/wearable-realtime.webp",
        alt: "Caregiver dashboard showing live heart rate and blood oxygen readings",
        width: 1280,
        height: 719,
        caption: "Real-time monitoring view.",
      },
      {
        src: "/images/work/wearable-fall-history.webp",
        alt: "Caregiver dashboard showing a fall-probability trend and alert status",
        width: 1280,
        height: 719,
        caption: "Fall-history and alert view.",
      },
    ],
    artifacts: [],
    visual: "wearable",
  },
  {
    slug: "shwapno-security-lab",
    title: "Incident Replication Lab",
    eyebrow: "Applied security, university coursework",
    summary:
      "A closed-environment retail data-leakage simulation for studying attack paths and the controls that detect them.",
    featured: true,
    section: "research",
    period: "2026",
    role: "Solo researcher, designer, and developer",
    problem:
      "Data-leakage incidents are often studied only after the fact. Defenders learn more by safely observing an attack path and testing which controls would have caught it.",
    approach:
      "A full-stack mock admin portal holds synthetic customer data. A separate Kali VM console simulates phishing delivery, SQL dump exfiltration, and file encryption. Wazuh SIEM and MyDLP rules are toggled to compare detection with and without controls.",
    contribution:
      "I completed the project independently: researching and writing the case study, designing the lab architecture, building the mock portal and attacker console, integrating monitoring controls, and documenting the full offensive and defensive workflow.",
    result:
      "A reproducible educational lab that demonstrates the attack chain and shows how enabling SIEM and DLP changes what is blocked or flagged.",
    limitations:
      "The lab uses synthetic data inside an isolated network. The case study is university coursework.",
    next:
      "Add automated attack replay and measure detection latency for each control.",
    technologies: ["React", "Node.js", "Python", "Kali Linux", "Wazuh SIEM", "MyDLP"],
    cover: {
      src: "/images/work/shwapno-lab.webp",
      alt: "Closed-environment lab with a mock retail admin portal, simulated attacker console, and SIEM and DLP status",
      width: 1600,
      height: 900,
      caption: "Closed-environment simulation using synthetic data.",
    },
    artifacts: [],
    disclaimer:
      "This is an educational lab replication built for a university security course. All data is synthetic, and no real organization's systems were accessed.",
    visual: "security",
  },
  {
    slug: "chestxray-distillation",
    title: "ChestX-ray14 Distillation",
    eyebrow: "Medical-image representation learning",
    summary:
      "Multi-label thoracic disease classification comparing CNN, Vision Transformer, and medical foundation-model backbones with knowledge distillation.",
    featured: false,
    role: "Experiments and model comparison",
    problem:
      "Chest radiograph classification requires robust multi-label models and a defensible comparison across architectures, split methodology, and teacher-student training behavior.",
    approach:
      "Implemented and evaluated DenseNet-121, ConvNeXt-Tiny, BioViL-T, and Vision Transformer variants, including XrViT and RAD-DINO, with knowledge-distillation pipelines on NIH ChestX-ray14.",
    contribution:
      "My work covered architecture implementation and evaluation, training pipelines, and comparison of distilled and direct-supervision approaches.",
    result:
      "Reproducible comparison pipelines across multiple diagnostic backbones; exact split metrics are reconciled alongside the published notebooks.",
    next:
      "Add verified split metrics, code and notebook links, and a concise error analysis.",
    technologies: ["PyTorch", "timm", "RAD-DINO", "BioViL-T", "DenseNet-121", "Vision Transformers"],
    cover: {
      src: "/images/work/chest-xray-distillation.webp",
      alt: "Chest X-ray knowledge-distillation pipeline with ConvNeXt-Tiny and RAD-DINO teachers, a calibrated student model, and multi-label findings",
      width: 480,
      height: 282,
      caption: "Teacher-student distillation workflow.",
    },
    artifacts: [{ label: "Kaggle profile", url: "https://www.kaggle.com/ashrafulislamtanzil" }],
    visual: "archive",
  },
  {
    slug: "nirapod",
    title: "Nirapod",
    eyebrow: "Human-centred emergency safety",
    summary:
      "An adaptive emergency-alert concept for stressful, low-connectivity situations with a live survey portal and interaction prototype.",
    featured: false,
    role: "UX research and prototype contributor",
    problem:
      "People need understandable, thumb-reachable emergency actions in high-stress situations across Dhaka transport and other public contexts.",
    approach:
      "Used contextual and HCI methods to explore an adaptive SOS interface, timed cancellation, offline fallback concepts, and emergency-services integration.",
    contribution:
      "I designed and developed the survey experience and contributed to the research and interaction-prototype workflow.",
    result:
      "The survey portal is deployed, while the mobile safety application remains a design prototype.",
    limitations:
      "The live deployment is a survey portal. The mobile safety app has not been built as a production mobile client.",
    next:
      "Add verified aggregate usability findings and evaluate offline alert triggers with field testing.",
    technologies: ["HCI", "Survey", "Responsive Web", "Figma", "Usability Testing"],
    cover: {
      src: "/images/work/nirapod-dashboard.webp",
      alt: "Nirapod safety dashboard showing active shield status, safe-route navigation, safe-haven location, and instant SOS controls",
      width: 344,
      height: 765,
      caption: "Nirapod interaction prototype.",
    },
    artifacts: [
      { label: "Survey portal", url: "https://nirapod-hci.netlify.app/" },
      { label: "Repository", url: "https://github.com/ai-tanzil811/HCI-PROJECT" },
      { label: "Figma profile", url: "https://www.figma.com/@aitanzil" },
      { label: "Canva prototype", url: "https://www.canva.com/d/t1-G5IUwz6KlAtv" },
    ],
    visual: "archive",
  },
  {
    slug: "sprint",
    title: "SPRINT & Spatial Verification",
    eyebrow: "Spatial bioinformatics",
    summary:
      "Spatially grounded communication inference and reproducible feature verification for multiplexed proteomics.",
    featured: false,
    role: "Pipeline and verification contributor",
    problem:
      "Spatial molecular measurements need analysis pipelines that preserve tissue structure and distinguish stable features from noise across graph construction, permutation tests, and split-half checks.",
    approach:
      "SPRINT connects imputation, spatial mapping, ligand-receptor inference, and spatial filtering. A separate verification pipeline examines Delaunay graphs, permutation checks, and split-half stability.",
    contribution:
      "I worked across the spatial analysis pipeline, reproducibility structure, feature verification, and technical reporting.",
    result:
      "Reproducible analysis and verification scripts documented in the project workspace.",
    limitations:
      "Verified summary figures remain withheld until dataset counts and method roles are fully reconciled.",
    next:
      "Document the cohort, graph construction, and stability evidence in a compact audited report.",
    technologies: ["Python", "scvi-tools", "Tangram", "CellChat", "Scanpy", "AnnData", "SciPy", "PyArrow"],
    artifacts: [
      { label: "Workspace repository", url: "https://github.com/ai-tanzil811/files" },
      { label: "Results report", url: "https://github.com/ai-tanzil811/files/blob/main/doc/RESULT_REPORT.md" },
      { label: "Spatial Proteomics Analysis", url: "https://github.com/ai-tanzil811/Spatial-Proteomics-Analysis" },
    ],
    visual: "archive",
  },
];

export const featuredCaseStudies = caseStudies.filter((study) => study.featured);

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
