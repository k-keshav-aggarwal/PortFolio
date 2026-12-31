import { useState } from 'react';
import {
  ExternalLink,
  FolderOpen,
  Brain,
  Zap,
  Database,
  Wind,
  GraduationCap,
  Layout,
  Gamepad2,
  Leaf,
  Sparkles,
  Hand,
  TrendingUp,
  Languages,
  Eye,
  FlaskConical,
  BatteryCharging,
  ArrowUpRight,
} from 'lucide-react';
import { Button } from '@/portfolio-sections/ui/button';

const GithubIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

type Category = 'All' | 'AI / ML & Research' | 'Full-Stack & Web';

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('All');

  const categories: Category[] = ['All', 'AI / ML & Research', 'Full-Stack & Web'];

  const projects = [
    {
      title: "Coffee With Bro — Offline ASL Recognition",
      category: "AI / ML & Research" as const,
      description: "Local-inference 36-class (A–Z, 0–9) ASL fingerspelling desktop web app with dictionary autocomplete, SHA-256 artifact checks, 72/72 Java–Python parity, 11.86 ms p50 GPU latency, and 38 automated backend tests. Caught and removed random-split leakage (discarding inflated 99.97%); grouped held-out split (3,600 images) achieved 74.47% accuracy, 72.14% macro-F1, and 92.77% precision at 0.85 confidence.",
      technologies: ["React", "Spring Boot", "Java", "DL4J", "WebSockets", "PyTorch"],
      github: "https://github.com/Coffee-With-Bro/Coffee-With-Bro",
      liveDemo: "",
      icon: Hand,
      themeColor: "from-sky-500/20 via-indigo-500/10 to-purple-500/20",
      accentColor: "text-sky-400",
      badge: "Aug – Dec 2026"
    },
    {
      title: "CAISO Battery Anomaly Detection & Arbitrage",
      category: "AI / ML & Research" as const,
      description: "Two-stage anomaly detector over real CAISO day-ahead LMP and ancillary-service clearing prices with companion IEEE manuscript. Benchmarked Isolation Forest + VAE, Diffusion, and LSTM-AE across 5 seeds, fixed 3 non-causal data leaks, and evaluated tabular Q-learning and DQN profit strategies.",
      technologies: ["Python", "PyTorch", "Isolation Forest", "VAE", "Diffusion", "LSTM-AE"],
      github: "https://github.com/k-keshav-aggarwal/caiso-battery-anomaly-detection",
      liveDemo: "",
      icon: TrendingUp,
      themeColor: "from-amber-500/20 via-orange-500/10 to-rose-500/20",
      accentColor: "text-amber-400",
      badge: "IEEE Paper · 2026"
    },
    {
      title: "Haryanvi Topic & News Classification",
      category: "AI / ML & Research" as const,
      description: "7-topic Devanagari Haryanvi classifier on authentic corpora (FLORES-BGC, SIB-200, CrossSum-BGC) comparing 6 classical ML models against a pure-NumPy DNN built from scratch (grad-check error 7.33e-09). Leak-free 5-fold CV selected SVD-256: LinearSVC 64.90% acc / 0.9187 AUC, Naive Bayes 66.89%, and Scratch DNN 62.91% (12.9× faster inference).",
      technologies: ["Python", "Pure NumPy DNN", "Scikit-learn", "NLP", "SVD"],
      github: "https://github.com/k-keshav-aggarwal/haryanvi-topic-classification",
      liveDemo: "",
      icon: Languages,
      themeColor: "from-emerald-500/20 via-teal-500/10 to-cyan-500/20",
      accentColor: "text-emerald-400",
      badge: "Nov – Dec 2026"
    },
    {
      title: "GreenGrid AI — Clean-Energy RAG",
      category: "AI / ML & Research" as const,
      description: "Final project for the 1M1B × AICTE × IBM SkillsBuild internship (UN SDG 7). Offline-runnable RAG assistant answering clean-energy questions (solar subsidies, star ratings, campus audits) with exact section citations via TF-IDF cosine retrieval and optional Claude API context-only synthesis.",
      technologies: ["Python", "RAG", "TF-IDF", "Scikit-learn", "Claude API"],
      github: "https://github.com/k-keshav-aggarwal/greengrid-rag",
      liveDemo: "",
      icon: Sparkles,
      themeColor: "from-green-500/20 via-emerald-500/10 to-lime-500/20",
      accentColor: "text-green-400",
      badge: "1M1B · UN SDG 7"
    },
    {
      title: "Thapar OLX — Campus Marketplace",
      category: "Full-Stack & Web" as const,
      description: "Full-stack campus marketplace backed by a normalized 3NF PostgreSQL schema (Users, Listings, Categories, Messages, Favorites, Cart), PL/pgSQL triggers and stored procedures for validation and cart transfer, audit logging, ACID transactions, and Admin/User RBAC.",
      technologies: ["Node.js", "Express 5", "EJS", "PostgreSQL (3NF)", "PL/pgSQL"],
      github: "https://github.com/k-keshav-aggarwal/thapar-olx",
      liveDemo: "",
      icon: Database,
      themeColor: "from-blue-500/20 via-indigo-500/10 to-cyan-500/20",
      accentColor: "text-blue-400",
      badge: "Jan – Apr 2026"
    },
    {
      title: "Decentralized Energy Trading Platform",
      category: "Full-Stack & Web" as const,
      description: "Built a peer-to-peer community energy marketplace simulator from scratch in 24 hours with a 3-person team (with Parth Puri and Harshine Singh). Modeled households with solar PV, batteries, EVs, dynamic pricing, auction clearing, and grid constraints.",
      technologies: ["React", "Next.js", "System Design", "P2P Architecture"],
      github: "",
      liveDemo: "",
      icon: Zap,
      themeColor: "from-amber-500/20 via-yellow-500/10 to-orange-500/20",
      accentColor: "text-amber-400",
      badge: "🏆 1st Place — BIOS Hackathon v1.0"
    },
    {
      title: "Malaria Detection — CNN with Explainable AI",
      category: "AI / ML & Research" as const,
      description: "Transfer-learning CNNs trained on 27,558 NIH blood-smear images with class weighting and Grad-CAM saliency maps, comparing MobileNetV2, EfficientNet-B0, and EfficientNet-B2. MobileNetV2 fine-tuned reached 94.60% validation accuracy, 0.9903 AUC, 97.83% recall, and 96% test accuracy (4,134 images).",
      technologies: ["Python", "TensorFlow/Keras", "MobileNetV2", "EfficientNet", "Grad-CAM"],
      github: "https://github.com/k-keshav-aggarwal/malaria-detection-cnn-xai",
      liveDemo: "",
      icon: Brain,
      themeColor: "from-rose-500/20 via-pink-500/10 to-indigo-500/20",
      accentColor: "text-rose-400",
      badge: "Mar – Apr 2026"
    },
    {
      title: "Battery Storage Co-Optimization",
      category: "AI / ML & Research" as const,
      description: "Research codebase for anomaly-aware battery energy arbitrage and ancillary-service co-optimization on CAISO market data, combining XGBoost telemetry screening, GRU-AE and benchmarked detectors, Q-learning/DQN, and Rolling LP dispatch.",
      technologies: ["Python", "PyTorch", "XGBoost", "SciPy (HiGHS LP)", "RL"],
      github: "https://github.com/k-keshav-aggarwal/battery-storage-optimization-energy-ancillary",
      liveDemo: "",
      icon: BatteryCharging,
      themeColor: "from-cyan-500/20 via-blue-500/10 to-emerald-500/20",
      accentColor: "text-cyan-400",
      badge: "Active Research"
    },
    {
      title: "Air Quality Index Prediction Engine",
      category: "AI / ML & Research" as const,
      description: "Supervised regression pipeline predicting AQI from 6 pollutants (PM2.5, PM10, NO₂, SO₂, CO, O₃) on 10,000 samples with leak-free scaling. Verified report metrics: Linear Regression R² = 0.6949 (RMSE 14.85) and Random Forest R² = 0.6781 (RMSE 15.26, 5-fold CV 0.6594 ± 0.0085).",
      technologies: ["Python", "Random Forest", "Scikit-learn", "Pandas", "Seaborn"],
      github: "https://github.com/k-keshav-aggarwal/aqi-prediction-ml",
      liveDemo: "",
      icon: Wind,
      themeColor: "from-teal-500/20 via-emerald-500/10 to-cyan-500/20",
      accentColor: "text-teal-400",
      badge: ""
    },
    {
      title: "ELC Smart Surveillance — Crowd Behavior",
      category: "AI / ML & Research" as const,
      description: "Real-time webcam/video surveillance pipeline combining OpenCV HOG people detection with motion-region fallback, overcrowding and sudden panic-motion alerts, annotated MP4 video export, and CSV event logging.",
      technologies: ["Python", "OpenCV", "NumPy", "Anomaly Detection"],
      github: "https://github.com/k-keshav-aggarwal/crowd-behavior-analysis-cv",
      liveDemo: "",
      icon: Eye,
      themeColor: "from-indigo-500/20 via-blue-500/10 to-slate-500/20",
      accentColor: "text-indigo-400",
      badge: ""
    },
    {
      title: "Reaction Yield Prediction — Hybrid NN",
      category: "AI / ML & Research" as const,
      description: "Dual-branch Keras neural network combining engineered physicochemical features (Inv_T, Total_Conc, PCA) with RDKit Morgan fingerprints from SMILES strings; uses Huber loss, K-Fold CV, MC-Dropout uncertainty estimation, SHAP attribution, and TFLite export.",
      technologies: ["Python", "TensorFlow/Keras", "RDKit", "SHAP", "TFLite"],
      github: "https://github.com/k-keshav-aggarwal/reaction-yield-hybrid-nn",
      liveDemo: "",
      icon: FlaskConical,
      themeColor: "from-fuchsia-500/20 via-purple-500/10 to-pink-500/20",
      accentColor: "text-fuchsia-400",
      badge: ""
    },
    {
      title: "Personal Portfolio",
      category: "Full-Stack & Web" as const,
      description: "Responsive portfolio website built with React, TypeScript, and Tailwind CSS showcasing projects, research, internships, IP registration, and downloadable resume with dark-mode glassmorphism styling.",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Vite", "Vercel"],
      github: "https://github.com/k-keshav-aggarwal/PortFolio",
      liveDemo: "https://keshavaggarwal.me/",
      icon: Layout,
      themeColor: "from-cyan-500/20 via-sky-500/10 to-blue-500/20",
      accentColor: "text-cyan-400",
      badge: "✨ Live"
    },
    {
      title: "SpieleZone",
      category: "Full-Stack & Web" as const,
      description: "Open-source browser mini-games portal (fork/UI overhaul): added Memory game, fixed Snake bugs, redesigned 2048 UI/UX, migrated components to .jsx/.module.css with TypeScript, and deployed on Vercel.",
      technologies: ["React", "JavaScript", "TypeScript", "CSS Modules", "Vercel"],
      github: "https://github.com/k-keshav-aggarwal/SpieleZone",
      liveDemo: "https://spiele-zone.vercel.app",
      icon: Gamepad2,
      themeColor: "from-violet-500/20 via-purple-500/10 to-pink-500/20",
      accentColor: "text-violet-400",
      badge: "✨ Live"
    },
    {
      title: "EcoSortAI",
      category: "Full-Stack & Web" as const,
      description: "AI-powered waste sorting web application helping users and campuses categorize recyclable waste for proper disposal.",
      technologies: ["React", "JavaScript", "API Integration", "Tailwind CSS"],
      github: "https://github.com/k-keshav-aggarwal/EcoSortAI",
      liveDemo: "https://eco-sort-ai.vercel.app/",
      icon: Leaf,
      themeColor: "from-emerald-500/20 via-green-500/10 to-teal-500/20",
      accentColor: "text-emerald-400",
      badge: "✨ Live"
    },
    {
      title: "Student Performance Classification",
      category: "AI / ML & Research" as const,
      description: "ML pipeline benchmarking 4 classifiers (Logistic Regression, SVM, Random Forest, Gradient Boosting) on academic indicators with SMOTE class balancing, F1-Macro GridSearchCV tuning, and an interactive ipywidgets dashboard.",
      technologies: ["Python", "Gradient Boosting", "SMOTE", "GridSearchCV", "Scikit-learn"],
      github: "",
      liveDemo: "",
      icon: GraduationCap,
      themeColor: "from-purple-500/20 via-fuchsia-500/10 to-violet-500/20",
      accentColor: "text-purple-400",
      badge: ""
    },
    {
      title: "Education Website Template",
      category: "Full-Stack & Web" as const,
      description: "Responsive educational website template with modern design, course sections, and interactive features for academic institutions.",
      technologies: ["React", "Node.js", "MongoDB", "Express"],
      github: "https://github.com/k-keshav-aggarwal/Educational-Website-Template",
      liveDemo: "",
      icon: Sparkles,
      themeColor: "from-sky-500/20 via-blue-500/10 to-indigo-500/20",
      accentColor: "text-sky-400",
      badge: ""
    }
  ];

  const moreRepos = [
    {
      name: "weather-api-express",
      description: "Express 5 REST API (/weather/:city) integrating OpenWeatherMap with env-based key management.",
      url: "https://github.com/k-keshav-aggarwal/weather-api-express",
      tag: "Node.js · Express 5"
    },
    {
      name: "express-ejs-auth-starter",
      description: "MVC authentication pages starter routing Home, Login, SignIn, SignUp, and UserPage views.",
      url: "https://github.com/k-keshav-aggarwal/express-ejs-auth-starter",
      tag: "Express · EJS · MVC"
    },
    {
      name: "quick-quiz-web-app",
      description: "Lightweight zero-build browser quiz game with Play and High Scores screens.",
      url: "https://github.com/k-keshav-aggarwal/quick-quiz-web-app",
      tag: "HTML · CSS · JS"
    },
    {
      name: "css-svg-animations",
      description: "Static frontend demos featuring a styled 404 page and SVG clipping-mask animations.",
      url: "https://github.com/k-keshav-aggarwal/css-svg-animations",
      tag: "CSS · SVG"
    },
    {
      name: "arduino-line-gantry-robot",
      description: "Arduino firmware integrating dual IR tracking, gantry pulse detection, and ultrasonic stopping.",
      url: "https://github.com/k-keshav-aggarwal/arduino-line-gantry-robot",
      tag: "Arduino · C++"
    },
    {
      name: "DS-LAB-Sem3",
      description: "Data Structures & Algorithms coursework implementations from Semester 3.",
      url: "https://github.com/k-keshav-aggarwal/DS-LAB-Sem3",
      tag: "C++ · DSA"
    }
  ];

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="py-16 sm:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 sm:mb-12">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-gradient">Projects</h2>
            <div className="h-1 w-20 bg-primary"></div>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors border ${
                  activeCategory === category
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-secondary/40 text-muted-foreground border-white/10 hover:border-primary/40 hover:text-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {filteredProjects.map((project) => (
            <div key={project.title} className="glass-card rounded-lg overflow-hidden flex flex-col h-full hover:transform hover:scale-[1.02] transition-all duration-300">
              <div className={`h-36 sm:h-40 bg-gradient-to-br ${project.themeColor} border-b border-white/5 relative overflow-hidden flex items-center justify-center group`}>
                <div className={`p-4 rounded-2xl bg-background/60 backdrop-blur-md border border-white/10 ${project.accentColor} transform group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <project.icon size={34} />
                </div>
                {project.badge && (
                  <div className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-semibold px-2.5 py-1 rounded-full shadow-md">
                    {project.badge}
                  </div>
                )}
              </div>
              
              <div className="p-4 sm:p-6 flex-grow">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg sm:text-xl font-semibold leading-tight pr-2">{project.title}</h3>
                  <FolderOpen className="text-primary flex-shrink-0 ml-2" size={20} />
                </div>
                
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
                
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span 
                      key={tech}
                      className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full whitespace-nowrap"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="p-4 sm:p-6 pt-0 flex gap-2 sm:gap-4">
                {project.github ? (
                  <Button asChild variant="ghost" size="sm" className="flex-1 text-xs sm:text-sm hover:bg-primary/10">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1 sm:gap-2">
                      <GithubIcon size={14} />
                      <span>Code</span>
                    </a>
                  </Button>
                ) : (
                  <Button variant="ghost" size="sm" className="flex-1 text-xs sm:text-sm opacity-40 cursor-not-allowed" disabled>
                    <GithubIcon size={14} />
                    <span>No Public Repo</span>
                  </Button>
                )}
                {project.liveDemo ? (
                  <Button asChild variant="ghost" size="sm" className="flex-1 text-xs sm:text-sm hover:bg-accent/10">
                    <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1 sm:gap-2">
                      <ExternalLink size={14} />
                      <span>Demo</span>
                    </a>
                  </Button>
                ) : (
                  <Button variant="ghost" size="sm" className="flex-1 text-xs sm:text-sm opacity-40 cursor-not-allowed" disabled>
                    <ExternalLink size={14} />
                    <span>Demo</span>
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 sm:mt-16">
          <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">More Published Repositories</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {moreRepos.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card p-4 rounded-lg border border-white/10 hover:border-primary/40 transition-colors group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-sm font-medium text-foreground group-hover:text-primary transition-colors truncate">
                      {repo.name}
                    </span>
                    <ArrowUpRight size={16} className="text-muted-foreground group-hover:text-primary flex-shrink-0 transition-colors" />
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-3">{repo.description}</p>
                </div>
                <span className="text-xs text-primary/80 font-medium">{repo.tag}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
