export const profile = {
  name: 'Zhifei Li',
  headline: 'Computer Science Ph.D. · Princeton University',
  summary:
    'I am a Ph.D. student in Computer Science at Princeton University, advised by Tri Dao and Ravi Netravali. My research centers on machine learning systems and algorithm–system co-design, with a focus on living training data for agentic RL and GPU kernels for high-fidelity simulation.',
  priorSummary:
    'Previously, I worked at the Sky Computing Lab at UC Berkeley with Ion Stoica, Matei Zaharia, and Joseph E. Gonzalez, and co-founded Cheese. B.S. in Computer Science (Turing Honors Class), Renmin University of China.',
  photo: '/images/profile.jpg',
  affiliations: [
    {
      name: 'Princeton University',
      role: 'CS Ph.D. · Since Sep 2026',
      logo: '/images/princeton-seal.svg',
      alt: 'Princeton University seal',
    },
    {
      name: 'UC Berkeley Sky Lab',
      role: 'Prev. Visiting Researcher',
      logo: '/images/berkeley-seal.svg',
      alt: 'UC Berkeley seal',
    },
    {
      name: 'Cheese',
      role: 'Co-founder · okcheese.com',
      logo: '/images/cheese-logo.svg',
      alt: 'Cheese logo',
    },
  ],
  flagship: {
    title: 'ArtRL',
    badge: 'New Release',
    logo: '/images/artrl-logo.svg',
    figure: '/images/artrl-curves.svg',
    figureAlt: 'ArtRL Terminal-Bench 2.1 scaling curves across Qwen3.5 9B, 35B-A3B, and 122B-A10B',
    slogan: 'Evolve tasks online. Watch your RL climb.',
    description:
      'ArtRL turns static RL tasks into living training data via async coding agents: Qwen3.5-9B reaches 40.2% on Terminal-Bench 2.1 (surpassing 35B Fixed RL at 39.6%) from 1,235 seeds, with gains scaling to 122B-A10B.',
    links: [
      { label: 'artrl.ai', url: 'https://artrl.ai/' },
      { label: 'Paper', url: 'https://arxiv.org/pdf/2612.21970' },
      { label: 'Code', url: 'https://github.com/facebookresearch/ArtRL' },
    ],
  },
  links: [
    {
      id: 'email',
      label: 'Email',
      url: 'mailto:andylizf@gmail.com',
    },
    {
      id: 'scholar',
      label: 'Google Scholar',
      url: 'https://scholar.google.com/citations?user=7MiEsfAAAAAJ',
    },
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/andylizf',
    },
    {
      id: 'x',
      label: 'X',
      url: 'https://x.com/andylizf',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/andylizf',
    },
    {
      id: 'orcid',
      label: 'ORCID',
      url: 'https://orcid.org/0009-0003-1488-4871',
    },
  ],
  researchInterests: [
    'Machine Learning Systems',
    'Algorithm–System Co-Design',
    'Living Training Data for RL',
    'GPU Simulation Kernels',
  ],
  ongoingResearch: [
    {
      area: 'Numerical & GPU Co-Design',
      title: 'High-Fidelity Tactile Simulation',
      detail: 'Co-designing numerical solvers with GPU kernels for robot learning',
      metric: '22–30× faster at equal error',
    },
  ],
  news: [
    {
      date: 'Dec 2026',
      isoDate: '2026-12',
      text: 'Released ArtRL, reaching 40.2% on Terminal-Bench 2.1 at 9B and surpassing 35B Fixed RL (39.6%).',
    },
    {
      date: 'Sep 2026',
      isoDate: '2026-09',
      text: 'Started a CS Ph.D. at Princeton University, advised by Tri Dao and Ravi Netravali.',
    },
    {
      date: 'Jul 2026',
      isoDate: '2026-07',
      text: 'SkyNomad accepted to NSDI 2027.',
    },
    {
      date: 'May 2026',
      isoDate: '2026-05',
      text: 'LEANN received the Best Paper Award at MLSys 2026.',
    },
    {
      date: 'Apr 2026',
      isoDate: '2026-04',
      text: 'FrontierCS accepted to ICML 2026 and EvoX accepted to COLM 2026.',
    },
    {
      date: 'Feb 2026',
      isoDate: '2026-02',
      text: 'LEANN accepted to MLSys 2026 and SkyWalker accepted to EuroSys 2026.',
    },
    {
      date: 'Nov 2025',
      isoDate: '2025-11',
      text: 'Won First Place at the National Computer System Capability Competition.',
    },
    {
      date: 'Aug 2025',
      isoDate: '2025-08',
      text: 'Received the CCF Elite Collegiate Award (<100 recipients nationally).',
    },
    {
      date: 'Jul 2025',
      isoDate: '2025-07',
      text: 'Joined UC Berkeley Sky Computing Lab as a Visiting Student Researcher.',
    },
    {
      date: 'May 2025',
      isoDate: '2025-05',
      text: "Received Dean's Scholarship, Gaoling School of AI.",
    },
  ],
  awards: [
    {
      title: 'Beijing Municipal Outstanding Graduate',
      zh: '北京市优秀毕业生',
      selectivity: 'top 5% citywide',
      date: 'Jun 2026',
      isoDate: '2026-06',
    },
    {
      title: 'Best Research Paper Award, MLSys 2026',
      zh: '',
      selectivity: 'For LEANN',
      date: 'May 2026',
      isoDate: '2026-05',
      major: true,
    },
    {
      title: 'Wu Yuzhang Scholarship',
      zh: '吴玉章奖学金',
      selectivity: "RUC's highest student honor · <10/year",
      date: 'May 2026',
      isoDate: '2026-05',
      major: true,
    },
    {
      title: 'Pioneer Medal, Renmin University',
      zh: '先锋奖章',
      selectivity: '8 of 106',
      date: 'May 2026',
      isoDate: '2026-05',
    },
    {
      title: 'First Place, National System Capability Competition',
      zh: '全国计算机系统能力大赛第一名',
      selectivity: '1st of ~10,000',
      date: 'Nov 2025',
      isoDate: '2025-11',
    },
    {
      title: 'CCF Elite Collegiate Award',
      zh: 'CCF优秀大学生奖',
      selectivity: '<100 nationally',
      date: 'Aug 2025',
      isoDate: '2025-08',
    },
    {
      title: "Dean's Scholarship, Gaoling School of AI",
      zh: '高瓴人工智能学院院长奖学金',
      selectivity: '15 of 2,000',
      date: 'May 2025',
      isoDate: '2025-05',
    },
    {
      title: 'National Scholarship',
      zh: '国家奖学金',
      selectivity: 'top 0.2% nationally',
      date: 'Sep 2024',
      isoDate: '2024-09',
    },
    {
      title: 'First-Class Scholarship for Social Service',
      zh: '社会工作一等奖学金',
      selectivity: '48 of 35,000',
      date: 'Sep 2023',
      isoDate: '2023-09',
    },
    {
      title: 'First Prize, NOIP (Beijing)',
      zh: 'NOIP 一等奖',
      selectivity: 'National Olympiad in Informatics in Provinces',
      date: 'Dec 2019',
      isoDate: '2019-12',
    },
  ],
  service: [
    {
      role: 'Journal & Workshop Reviewer',
      detail: "IEEE TPAMI · ICML '26 EMM-QA Workshop",
    },
    {
      role: 'Artifact Evaluation Committee',
      detail: "OSDI '25 · USENIX ATC '25 · ACM SIGOPS ATC '26 · MLSys '26",
    },
    {
      role: 'Head Teaching Assistant, Introduction to Computer Systems',
      detail: 'Led 6 TAs for 200+ students · Fall 2024 & Spring 2025',
    },
    {
      role: 'President, RUC Computer Association',
      detail: '100+ members across 6 departments · 2024–2025',
    },
    {
      role: 'Co-founder, Cheese (okcheese.com)',
      detail: 'Project-based learning platform with AI agents · since\u00A02023',
    },
  ],
  // `stars` is the fallback when the build-time GitHub API lookup is rate-limited or offline.
  openSource: [
    {
      id: 'leann',
      name: 'LEANN',
      repo: 'StarTrail-org/LEANN',
      url: 'https://github.com/StarTrail-org/LEANN',
      logo: '/images/leann-logo.png',
      logoType: 'wordmark',
      stars: 13873,
      role: "Co-author & release lead · MLSys '26 Best Paper",
      impact: '97% less storage · 40k+ downloads',
      summary:
        'Low-storage vector index enabling on-device personal RAG by recomputing embeddings on demand.',
    },
    {
      id: 'pixelrag',
      name: 'PixelRAG',
      repo: 'StarTrail-org/PixelRAG',
      url: 'https://github.com/StarTrail-org/PixelRAG',
      logo: '/images/pixelrag-logo.png',
      logoType: 'icon',
      stars: 11471,
      role: "Co-first author · ICML '26 EMM-QA",
      impact: '8M+ web pages · API & pip package',
      summary:
        'Retrieval over rendered web screenshots instead of parsed HTML, shipped as an API and pip package.',
    },
    {
      id: 'skypilot',
      name: 'SkyPilot',
      repo: 'skypilot-org/skypilot',
      url: 'https://github.com/skypilot-org/skypilot',
      logo: '/images/skypilot-logo.png',
      logoType: 'wordmark',
      stars: 10974,
      role: 'Top 10 contributor · 50+ PRs',
      impact: 'SkyServe HA Controller · 30k+ LOC',
      summary:
        'Built the High Availability Controller for SkyServe across multi-cloud failures, adopted in production.',
    },
  ],
} as const;

export type PublicationItem = {
  year: number;
  title: string;
  authors: string;
  venue: string;
  venueUrl?: string;
  note?: string;
  honor?: string;
  takeaway: string;
  paperUrl?: string;
  codeUrl?: string;
  projectUrl?: string;
  featured: boolean;
};

export const publications: readonly PublicationItem[] = [
  {
    year: 2027,
    title: 'SkyNomad: On Using Multi-Region Spot Instances to Minimize AI Batch Job Cost',
    authors:
      'Zhifei Li*, Tian Xia*, Ziming Mao, Zihan Zhou, Ethan J. Jackson, Jamison Kerney, Zhanghao Wu, Pratik Mishra, Yi Xu, Yifan Qiao, Scott Shenker, Ion Stoica',
    venue: "NSDI '27",
    venueUrl: 'https://www.usenix.org/conference/nsdi27',
    note: 'To appear',
    takeaway: 'Multi-region spot scheduling that cuts AI batch job cost by over 50% compared to prior systems.',
    paperUrl: 'https://arxiv.org/abs/2601.06520',
    featured: true,
  },
  {
    year: 2026,
    title: 'ArtRL: Adaptively Rewriting Tasks Online for Agentic RL',
    authors:
      'Yichuan Wang*, Zhifei Li*, Fangzhou Zhao*, Jiacheng Zhu, Shuhua Yu, Tianyu Liu, Davide Italiano, Ravi Netravali, Tri Dao, Alex Dimakis, Ion Stoica, Matei Zaharia, Joseph E. Gonzalez',
    venue: 'arXiv',
    note: 'Preprint',
    takeaway:
      'Treats RL tasks as living training data via async coding agents; Qwen3.5-9B reaches 40.2% on Terminal-Bench 2.1 (surpassing 35B Fixed RL at 39.6%) with gains scaling to 122B-A10B.',
    paperUrl: 'https://arxiv.org/pdf/2612.21970',
    codeUrl: 'https://github.com/facebookresearch/ArtRL',
    projectUrl: 'https://artrl.ai/',
    featured: true,
  },
  {
    year: 2026,
    title: 'LEANN: A Low-Storage Vector Index for Personal Devices',
    authors:
      'Yichuan Wang, Zhifei Li, Shu Liu, Yongji Wu, Ziming Mao, Yilong Zhao, Xiao Yan, Zhiying Xu, Yang Zhou, Ion Stoica, Sewon Min, Matei Zaharia, Joseph E. Gonzalez',
    venue: "MLSys '26",
    venueUrl: 'https://mlsys.org/Conferences/2026',
    honor: 'Best Paper Award',
    takeaway: 'Graph-based vector index reducing index storage by 97% through selective on-demand recomputation.',
    paperUrl: 'https://arxiv.org/abs/2506.08276',
    codeUrl: 'https://github.com/StarTrail-org/LEANN',
    featured: true,
  },
  {
    year: 2026,
    title: 'FrontierCS: Evolving Challenges for Evolving Intelligence',
    authors:
      'Qiuyang Mang*, Wenhao Chai*, Zhifei Li*, Huanzhi Mao*, et al., Ion Stoica, Jingbo Shang, Zhuang Liu, Alvin Cheung',
    venue: "ICML '26",
    venueUrl: 'https://icml.cc/Conferences/2026',
    takeaway: 'Open-ended CS and research coding benchmark adopted in the ByteDance Seed 2.1 model card.',
    paperUrl: 'https://arxiv.org/abs/2512.15699',
    codeUrl: 'https://github.com/FrontierCS/Frontier-CS',
    projectUrl: 'https://frontier-cs.org',
    featured: true,
  },
  {
    year: 2026,
    title: 'PixelRAG: Web Screenshots Beat Text for Retrieval-Augmented Generation',
    authors:
      'Yichuan Wang*, Zhifei Li*, Zirui Wang, Paul Teiletche, Lesheng Jin, Matei Zaharia, Joseph E. Gonzalez, Sewon Min',
    venue: "ICML '26 Workshop (EMM-QA)",
    takeaway: 'Retrieves directly over visual web screenshots rather than lossy parsed HTML.',
    paperUrl: 'https://arxiv.org/abs/2606.28344',
    codeUrl: 'https://github.com/StarTrail-org/PixelRAG',
    projectUrl: 'https://pixelrag.ai',
    featured: true,
  },
  {
    year: 2026,
    title: 'EvoX: Meta-Evolution for Automated Discovery',
    authors:
      'Shu Liu, Shubham Agarwal, Monishwaran Maheswaran, Mert Cemri, Zhifei Li, Qiuyang Mang, Ashwin Naren, Ethan Boneh, Audrey Cheng, Melissa Z. Pan, Alexander Du, Kurt Keutzer, Alvin Cheung, Alexandros G. Dimakis, Koushik Sen, Matei Zaharia, Ion Stoica',
    venue: "COLM '26",
    takeaway: 'Meta-evolution framework that adapts search strategies jointly with candidate solutions.',
    paperUrl: 'https://arxiv.org/abs/2602.23413',
    featured: true,
  },
  {
    year: 2026,
    title: 'SkyWalker: A Locality-Aware Cross-Region Load Balancer for LLM Inference',
    authors:
      'Tian Xia, Ziming Mao, Jamison Kerney, Ethan J. Jackson, Zhifei Li, Jiarong Xing, Scott Shenker, Ion Stoica',
    venue: "EuroSys '26",
    venueUrl: 'https://2026.eurosys.org/',
    takeaway: 'Routes LLM inference across regions while preserving KV-cache and prefix locality.',
    paperUrl: 'https://arxiv.org/abs/2505.24095',
    featured: false,
  },
  {
    year: 2025,
    title: 'Let the Barbarians In: How AI Can Accelerate Systems Performance Research',
    authors:
      'Audrey Cheng*, Shu Liu*, Melissa Pan, Zhifei Li, Shubham Agarwal, Mert Cemri, et al., Matei Zaharia, Ion Stoica',
    venue: 'arXiv',
    note: 'SIGOPS Blog',
    takeaway: 'Applies AI-driven algorithm discovery to production systems; featured on the ACM SIGOPS blog.',
    paperUrl: 'https://arxiv.org/abs/2512.14806',
    projectUrl:
      'https://www.sigops.org/2026/let-the-barbarians-in-how-ai-can-accelerate-systems-performance-research/',
    featured: true,
  },
];
