import { Layers } from 'lucide-react';

const TechStack = () => {
  const techCategories = [
    {
      name: "Frontend",
      technologies: [
        { name: "HTML5 / CSS3", level: "Advanced" },
        { name: "JavaScript / TypeScript", level: "Intermediate" },
        { name: "React", level: "Intermediate" },
        { name: "Next.js", level: "Intermediate" },
        { name: "Tailwind CSS", level: "Advanced" },
        { name: "EJS", level: "Intermediate" },
      ]
    },
    {
      name: "Backend & Databases",
      technologies: [
        { name: "Node.js / Express 5", level: "Intermediate" },
        { name: "Java / Spring Boot", level: "Intermediate" },
        { name: "WebSockets / REST APIs", level: "Intermediate" },
        { name: "PostgreSQL (3NF)", level: "Intermediate" },
        { name: "PL/pgSQL", level: "Intermediate" },
        { name: "H2 Database", level: "Intermediate" },
      ]
    },
    {
      name: "AI, ML & Data Science",
      technologies: [
        { name: "Python", level: "Advanced" },
        { name: "PyTorch / TensorFlow", level: "Intermediate" },
        { name: "DeepLearning4J (DL4J)", level: "Intermediate" },
        { name: "Scikit-learn / OpenCV", level: "Intermediate" },
        { name: "RAG / Agentic AI", level: "Intermediate" },
        { name: "CNNs / Grad-CAM / SHAP", level: "Intermediate" },
      ]
    },
    {
      name: "Tools & Deployment",
      technologies: [
        { name: "Git / GitHub", level: "Intermediate" },
        { name: "Docker / Linux", level: "Intermediate" },
        { name: "Vite / Vercel", level: "Intermediate" },
        { name: "VS Code", level: "Advanced" },
        { name: "LaTeX", level: "Intermediate" },
      ]
    },
    {
      name: "Engineering & Hardware",
      technologies: [
        { name: "SOLIDWORKS", level: "Intermediate" },
        { name: "Autodesk Tinkercad", level: "Intermediate" },
        { name: "Arduino IDE (Sensors/IoT)", level: "Intermediate" },
        { name: "UML / SRS Modeling", level: "Intermediate" },
      ]
    },
  ];

  return (
    <section id="tech-stack" className="py-16 sm:py-20 bg-background/50">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-gradient">Tech Stack</h2>
        <div className="h-1 w-20 bg-primary mb-8 sm:mb-12"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
          {techCategories.map((category, index) => (
            <div key={index} className="glass-card p-4 sm:p-6 rounded-lg">
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <Layers className="text-primary flex-shrink-0" size={24} />
                <h3 className="text-lg sm:text-xl font-semibold">{category.name}</h3>
              </div>
              
              <ul className="space-y-3 sm:space-y-4">
                {category.technologies.map((tech, techIndex) => (
                  <li key={techIndex} className="flex justify-between items-center gap-2">
                    <span className="text-sm sm:text-base truncate">{tech.name}</span>
                    <span className={`text-xs px-2 py-1 rounded flex-shrink-0 ${
                      tech.level === "Advanced" ? "bg-primary/20 text-primary" :
                      tech.level === "Intermediate" ? "bg-accent/20 text-accent" :
                      "bg-white/10 text-muted-foreground"
                    }`}>
                      {tech.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
