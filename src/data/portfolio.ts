export interface ProfileInfo {
  name: string;
  firstName: string;
  lastName: string;
  monogram: string;
  roleTag: string;
  headline: string;
  shortIntro: string;
  education: string;
  college: string;
  collegeShort: string;
  semester: string;
  cgpa: string;
  graduationYear: string;
  location: string;
  email: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
  platform: "github" | "linkedin" | "instagram" | "email";
}

export type ProjectStatus = "Live" | "In Progress" | "Concept" | "Research" | "Datathon";

export interface ProjectItem {
  id: string;
  issue: string;
  verb: string;
  name: string;
  category: string;
  status: ProjectStatus;
  summary: string;
  details?: string[];
  stack?: string[];
  metrics?: { label: string; value: string }[];
  liveUrl?: string;
  githubUrl?: string;
  note?: string;
  featured: boolean;
  spineColor?: string;
  accentLabel?: string;
}

export interface StackLayer {
  layer: string;
  title: string;
  subtitle: string;
  skills: string[];
  usedIn: string[];
}

export interface AchievementItem {
  receiptNo: string;
  event: string;
  result: string;
  stamp: string;
  kind: "award" | "placement" | "finalist" | "organizing" | "participation";
  detail?: string;
}

export interface VentureInfo {
  name: string;
  label: string;
  positioningLine: string;
  description: string;
  website: string;
  websiteLabel: string;
}

export interface ChapterItem {
  num: string;
  label: string;
  href: string;
  note: string;
}

export const PROFILE: ProfileInfo = {
  name: "Pratham Shaliya",
  firstName: "PRATHAM",
  lastName: "SHALIYA",
  monogram: "PS",
  roleTag: "CSE · Applied AI · Systems",
  headline:
    "Building intelligent systems, exploring applied AI, and turning ideas into products.",
  shortIntro:
    "I'm a Computer Science Engineering student at Ujjain Engineering College, interested in building practical software and AI-powered solutions. I enjoy working across machine learning, computer vision, full-stack development, and emerging technologies. Through hackathons and projects, I've been exploring how to turn technical ideas into useful products.",
  education: "B.Tech, Computer Science Engineering",
  college: "Ujjain Engineering College (UEC)",
  collegeShort: "UEC Ujjain",
  semester: "4th Semester",
  cgpa: "8.4",
  graduationYear: "2029",
  location: "Indore, Madhya Pradesh, India",
  email: "prathamshaliyagdg@gmail.com",
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "GitHub",
    handle: "@overhyped-pratham",
    href: "https://github.com/overhyped-pratham",
    platform: "github",
  },
  {
    label: "LinkedIn",
    handle: "in/pratham-shaliya",
    href: "https://www.linkedin.com/in/pratham-shaliya/",
    platform: "linkedin",
  },
  {
    label: "Instagram",
    handle: "@pratham_shaliya",
    href: "https://www.instagram.com/pratham_shaliya/",
    platform: "instagram",
  },
  {
    label: "Email",
    handle: "prathamshaliyagdg@gmail.com",
    href: "mailto:prathamshaliyagdg@gmail.com",
    platform: "email",
  },
];

export const CHAPTERS: ChapterItem[] = [
  { num: "01", label: "OPENING", href: "#opening", note: "Overview & status" },
  { num: "02", label: "WORK", href: "#work", note: "Featured builds & shelf" },
  { num: "03", label: "STACK", href: "#stack", note: "Working technical layers" },
  { num: "04", label: "ABOUT", href: "#about", note: "Education & interests" },
  { num: "05", label: "RECEIPTS", href: "#achievements", note: "Hackathons & awards" },
  { num: "06", label: "VENTURE", href: "#ventures", note: "Overhyped Human Solutions" },
  { num: "07", label: "GITHUB", href: "#github", note: "Activity & repositories" },
  { num: "08", label: "CONTACT", href: "#contact", note: "Direct links & email" },
];

export const MARQUEE_ITEMS = [
  "PYTHON",
  "PYTORCH",
  "XGBOOST",
  "OPENCV",
  "MEDIAPIPE",
  "YOLOV8",
  "FASTAPI",
  "REACT",
  "TYPESCRIPT",
  "TAILWIND CSS",
  "WEBSOCKETS",
  "CUDA",
  "LANGCHAIN",
  "RAG",
  "FAISS",
  "CHROMA",
  "GOOGLE CLOUD RUN",
  "RENDER",
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "cybersentinel-ai",
    issue: "01",
    verb: "FORECAST.",
    name: "CyberSentinel AI",
    category: "Cybersecurity · Applied AI",
    status: "Live",
    accentLabel: "LIVE + REPO",
    summary:
      "A Temporal Cyber World Model for Network Attack Forecasting and Autoregressive Campaign Trajectory Simulation.",
    stack: ["Python", "PyTorch", "GRU", "Render"],
    metrics: [
      { label: "Top-1", value: "97.73%" },
      { label: "GRU", value: "81.82%" },
      { label: "Classifier", value: "98.96%" },
      { label: "Macro-F1", value: "0.9915" },
    ],
    liveUrl: "https://cybersentinel-ai-final.onrender.com/",
    githubUrl: "https://github.com/overhyped-pratham/cybersentinel-ai",
    note: "Model metric definitions awaiting final confirmation before formal publication.",
    featured: true,
  },
  {
    id: "abhedya-chakra",
    issue: "02",
    verb: "DEPLOY.",
    name: "Abhedya Chakra",
    category: "Hackathon Deployment · 36h Build",
    status: "Live",
    accentLabel: "LIVE DEMO",
    summary:
      "Live deployment hosted on Render from a 36-hour hackathon build. Exact purpose, feature set, and technology stack are awaiting confirmation.",
    liveUrl: "https://void-hack-hackathon-36h.onrender.com",
    note: "Purpose, features, and tech stack pending confirmation.",
    featured: true,
  },
  {
    id: "agriproof-ai",
    issue: "03",
    verb: "VERIFY.",
    name: "AgriProof AI",
    category: "AgriTech · Applied AI",
    status: "Live",
    accentLabel: "LIVE DEMO",
    summary:
      "Live AgriTech web deployment hosted on Render. Exact functionality and stack details are being verified before publishing a full write-up.",
    liveUrl: "https://agriproof-ai-1.onrender.com",
    note: "Functionality and tech stack pending confirmation.",
    featured: true,
  },
  {
    id: "computemesh",
    issue: "04",
    verb: "SCHEDULE.",
    name: "ComputeMesh",
    category: "GPU / Heterogeneous Systems",
    status: "Concept",
    accentLabel: "CONCEPT",
    summary:
      "Heterogeneous computing dashboard concept involving CPU/GPU workloads, resource monitoring, and execution prediction across Xeon, Tesla T4, RTX 3050, and a simulated NPU.",
    stack: ["CUDA", "NVIDIA GPUs", "Python"],
    featured: true,
  },
  {
    id: "farmsense",
    issue: "05",
    verb: "PREDICT.",
    name: "FarmSense",
    category: "AgriTech · Machine Learning",
    status: "Datathon",
    accentLabel: "1ST PLACE",
    summary:
      "Agriculture and market decision-support project using XGBoost, associated with the 1st Place finish at Symbiosis University Indore Datathon.",
    stack: ["Python", "XGBoost", "Scikit-learn"],
    metrics: [
      { label: "Rows", value: "1,600" },
      { label: "Features", value: "14" },
      { label: "Result", value: "1st Place" },
    ],
    featured: true,
  },
  {
    id: "focuslens",
    issue: "06",
    verb: "OBSERVE.",
    name: "FocusLens",
    category: "Computer Vision · Full-Stack",
    status: "In Progress",
    accentLabel: "CV + API",
    summary:
      "Computer-vision-based focus monitoring architecture pairing real-time vision pipelines with a live React and FastAPI WebSocket dashboard.",
    stack: [
      "React",
      "Vite",
      "Tailwind CSS",
      "FastAPI",
      "WebSockets",
      "OpenCV",
      "MediaPipe",
      "YOLOv8",
      "Google Cloud Run",
    ],
    note: "Discussed stack; repository and final feature set pending confirmation.",
    featured: true,
  },
];

export const MORE_PROJECTS: ProjectItem[] = [
  {
    id: "cropsense",
    issue: "A1",
    verb: "ALERT.",
    name: "CropSense",
    category: "AgriTech · AI",
    status: "In Progress",
    summary:
      "AI-based agriculture project with discussed Hugging Face model integration and automated SOS call/message concept. Implementation status awaiting confirmation.",
    stack: ["Python", "Hugging Face"],
    spineColor: "#1a221c",
    featured: false,
  },
  {
    id: "kiranaos",
    issue: "A2",
    verb: "SHIP.",
    name: "KiranaOS",
    category: "Repository",
    status: "In Progress",
    summary:
      "Project repository under overhyped-pratham/kiranaos. Detailed feature description will be added once confirmed.",
    githubUrl: "https://github.com/overhyped-pratham/kiranaos",
    spineColor: "#263022",
    featured: false,
  },
  {
    id: "liss-4-diffcr",
    issue: "A3",
    verb: "TRAIN.",
    name: "LISS-4 DiffCR",
    category: "Deep Learning · Imaging",
    status: "Research",
    summary:
      "Deep-learning image-processing project using a Conditional U-Net (~49M parameters, 200 epochs, validation loss around 0.0096).",
    stack: ["PyTorch", "Conditional U-Net"],
    metrics: [
      { label: "Params", value: "~49M" },
      { label: "Epochs", value: "200" },
      { label: "Val Loss", value: "~0.0096" },
    ],
    spineColor: "#111612",
    featured: false,
  },
  {
    id: "complyscan",
    issue: "A4",
    verb: "AUDIT.",
    name: "ComplyScan",
    category: "Compliance · Security",
    status: "Concept",
    summary:
      "Compliance and cybersecurity-oriented project discussed in the SquidHack context. More implementation details needed.",
    spineColor: "#2b2f28",
    featured: false,
  },
  {
    id: "workflow-manager",
    issue: "A5",
    verb: "MANAGE.",
    name: "Workflow Manager",
    category: "Datathon Role",
    status: "Datathon",
    summary:
      "Project associated with Datathon participation, contributing as Workflow Manager and ML Engineer.",
    stack: ["Python", "ML Engineering"],
    spineColor: "#1c2618",
    featured: false,
  },
];

export const STACK_LAYERS: StackLayer[] = [
  {
    layer: "00",
    title: "What I write in",
    subtitle: "Languages & Core Tools",
    skills: ["Python", "Java", "Git", "GitHub", "VS Code", "Google Colab"],
    usedIn: ["CyberSentinel AI", "FarmSense", "LISS-4 DiffCR"],
  },
  {
    layer: "01",
    title: "What people touch",
    subtitle: "Frontend & Interfaces",
    skills: ["React", "Vite", "TypeScript", "Tailwind CSS"],
    usedIn: ["FocusLens", "Portfolio Vol. 01"],
  },
  {
    layer: "02",
    title: "What answers",
    subtitle: "Backend & Real-Time APIs",
    skills: ["FastAPI", "Python APIs", "WebSockets"],
    usedIn: ["FocusLens"],
  },
  {
    layer: "03",
    title: "What learns & sees",
    subtitle: "ML, Deep Learning & Computer Vision",
    skills: [
      "Scikit-learn",
      "XGBoost",
      "Model Evaluation",
      "Data Preprocessing",
      "PyTorch",
      "Neural Networks",
      "GRU",
      "Conditional U-Net",
      "OpenCV",
      "MediaPipe",
      "YOLOv8",
    ],
    usedIn: ["CyberSentinel AI", "FarmSense", "FocusLens", "LISS-4 DiffCR"],
  },
  {
    layer: "04",
    title: "What retrieves & recalls",
    subtitle: "AI Ecosystem & Vector Storage",
    skills: ["Hugging Face", "LangChain", "RAG", "Chroma", "FAISS"],
    usedIn: ["CropSense"],
  },
  {
    layer: "05",
    title: "What computes & ships",
    subtitle: "GPU Computing & Deployment",
    skills: ["CUDA", "NVIDIA GPUs", "Google Cloud Run", "Render"],
    usedIn: ["ComputeMesh", "CyberSentinel AI", "Abhedya Chakra", "AgriProof AI"],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    receiptNo: "RCPT-001",
    event: "Summer of Code — Acropolis",
    result: "1st Place",
    stamp: "1ST PLACE",
    kind: "placement",
  },
  {
    receiptNo: "RCPT-002",
    event: "Symbiosis University Indore Datathon",
    result: "1st Place",
    stamp: "1ST PLACE",
    kind: "placement",
    detail: "Associated with FarmSense (XGBoost, 1,600 rows, 14 features).",
  },
  {
    receiptNo: "RCPT-003",
    event: "Nexathon",
    result: "2nd Place",
    stamp: "2ND PLACE",
    kind: "placement",
  },
  {
    receiptNo: "RCPT-004",
    event: "Prestige ITR ML Competition",
    result: "2nd Runner-up",
    stamp: "PODIUM",
    kind: "placement",
  },
  {
    receiptNo: "RCPT-005",
    event: "Qiskit Fall Fest 2026 / QISBIT",
    result: "4th Position",
    stamp: "4TH POS",
    kind: "placement",
  },
  {
    receiptNo: "RCPT-006",
    event: "SAGE",
    result: "Best Social Award",
    stamp: "AWARDED",
    kind: "award",
  },
  {
    receiptNo: "RCPT-007",
    event: "SquidHack",
    result: "Top 20",
    stamp: "TOP 20",
    kind: "placement",
  },
  {
    receiptNo: "RCPT-008",
    event: "SquidHack",
    result: "Best Social Impact Player",
    stamp: "RECOGNIZED",
    kind: "award",
    detail: "Separate recognition from the SAGE Best Social Award.",
  },
  {
    receiptNo: "RCPT-009",
    event: "IBM SkillUp 2026",
    result: "National Finale",
    stamp: "FINALIST",
    kind: "finalist",
    detail: "Qualified through the Pune regional round.",
  },
  {
    receiptNo: "RCPT-010",
    event: "UEC Internal SIH 2026",
    result: "Coordinated Event",
    stamp: "ORGANIZED",
    kind: "organizing",
    detail: "Coordinated 54 teams and 324 participants; 20 teams selected.",
  },
  {
    receiptNo: "RCPT-011",
    event: "Void Hack 8.0 — SVVV",
    result: "Participation",
    stamp: "SHIPPED",
    kind: "participation",
  },
];

export const VENTURE: VentureInfo = {
  name: "Overhyped Human Solutions",
  label: "VENTURE",
  positioningLine: "You run the business, we make it frictionless.",
  description:
    "A separate entrepreneurship project focused on making services and business operations more accessible and frictionless through technology.",
  website: "https://overhyped-human-solutions.onrender.com",
  websiteLabel: "overhyped-human-solutions.onrender.com",
};

export const HIGHLIGHTED_REPOS = [
  {
    name: "overhyped-pratham/cybersentinel-ai",
    label: "CyberSentinel AI",
    description:
      "Temporal Cyber World Model for Network Attack Forecasting and Autoregressive Campaign Trajectory Simulation.",
    href: "https://github.com/overhyped-pratham/cybersentinel-ai",
    tag: "AI / Security",
  },
  {
    name: "overhyped-pratham/kiranaos",
    label: "KiranaOS",
    description:
      "Public repository tracked in the portfolio index. Feature summary pending confirmation.",
    href: "https://github.com/overhyped-pratham/kiranaos",
    tag: "Repository",
  },
];

export const THEMES = [
  { id: "nvidia", label: "Signal Green", color: "#76b900" },
  { id: "crimson", label: "Blood Red", color: "#c81e1e" },
  { id: "cobalt", label: "Cobalt", color: "#1d4ed8" },
  { id: "amber", label: "Aged Rust", color: "#c2410c" },
] as const;
