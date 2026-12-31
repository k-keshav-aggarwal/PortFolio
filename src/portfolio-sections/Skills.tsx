import { Progress } from "@/portfolio-sections/ui/progress";

const Skills = () => {
  const frontendSkills = [
    { name: "React.js / Next.js", level: 85 },
    { name: "Node.js / Express.js (v5)", level: 82 },
    { name: "Java / Spring Boot / WebSockets", level: 78 },
    { name: "PostgreSQL (3NF) / PL/pgSQL", level: 82 },
    { name: "REST APIs / EJS", level: 85 },
    { name: "JavaScript / TypeScript", level: 85 },
    { name: "HTML5 / CSS3 / Tailwind CSS", level: 90 },
  ];

  const mlSkills = [
    { name: "Python", level: 90 },
    { name: "PyTorch / TensorFlow / Keras", level: 84 },
    { name: "DeepLearning4J (DL4J) / Pure NumPy DNN", level: 78 },
    { name: "Agentic AI & RAG Systems", level: 85 },
    { name: "CNNs (MobileNetV2, EfficientNet, ResNet)", level: 82 },
    { name: "Scikit-learn / Pandas / NumPy", level: 86 },
    { name: "Anomaly Detection (iForest, VAE, Diffusion, LSTM-AE)", level: 78 },
    { name: "Grad-CAM (XAI) / SHAP / RDKit", level: 76 },
  ];

  const devTools = [
    "Git",
    "GitHub",
    "Docker",
    "Linux / Bash",
    "Vercel",
    "VS Code",
    "Vite",
    "LaTeX",
    "Arduino IDE",
    "SOLIDWORKS",
    "Autodesk Tinkercad",
    "Chrome DevTools",
  ];

  const techLibraries = [
    "PyTorch",
    "TensorFlow / Keras",
    "DL4J / ND4J",
    "Scikit-learn",
    "OpenCV",
    "Agentic AI",
    "RAG Systems",
    "Grad-CAM",
    "SHAP",
    "RDKit",
    "Q-Learning / DQN",
    "SMOTE",
    "Pandas",
    "NumPy",
    "Matplotlib",
    "Seaborn",
    "PostgreSQL",
    "PL/pgSQL",
    "WebSockets",
    "REST APIs",
  ];

  const softSkills = [
    "System Design",
    "Leak-Free Cross-Validation",
    "Object-Oriented Design",
    "UML & SRS Modeling",
    "Multi-Agent Simulation",
    "Technical Presentations",
    "Research & Team Leadership",
    "Prompt Engineering",
  ];

  return (
    <section id="skills" className="py-16 sm:py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-gradient">
          Skills & Technologies
        </h2>
        <div className="h-1 w-20 bg-primary mb-8 sm:mb-12"></div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          <div>
            <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">
              Web, Backend & Systems
            </h3>
            <div className="space-y-4 sm:space-y-6">
              {frontendSkills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2 gap-2">
                    <span className="text-sm sm:text-base">{skill.name}</span>
                    <span className="text-primary text-sm sm:text-base flex-shrink-0">
                      {skill.level}%
                    </span>
                  </div>
                  <Progress value={skill.level} className="h-2" />
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 mt-8 lg:mt-0">
              AI, Data Science & Machine Learning
            </h3>
            <div className="space-y-4 sm:space-y-6">
              {mlSkills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2 gap-2">
                    <span className="text-sm sm:text-base">{skill.name}</span>
                    <span className="text-primary text-sm sm:text-base flex-shrink-0">
                      {skill.level}%
                    </span>
                  </div>
                  <Progress value={skill.level} className="h-2" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          <div>
            <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">
              Developer Tools & Hardware
            </h3>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {devTools.map((tech) => (
                <span
                  key={tech}
                  className="px-3 sm:px-4 py-1.5 sm:py-2 bg-secondary/50 rounded-full text-xs sm:text-sm border border-white/5 hover:border-primary/50 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>

            <h3 className="text-lg sm:text-xl font-semibold mt-8 mb-4 sm:mb-6">
              Technical Libraries & Frameworks
            </h3>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {techLibraries.map((tech) => (
                <span
                  key={tech}
                  className="px-3 sm:px-4 py-1.5 sm:py-2 bg-secondary/50 rounded-full text-xs sm:text-sm border border-white/5 hover:border-primary/50 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">
              Core Engineering & Research
            </h3>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {softSkills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 sm:px-4 py-1.5 sm:py-2 bg-accent/10 rounded-full text-xs sm:text-sm border border-accent/20 hover:border-accent/50 transition-colors text-accent"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
