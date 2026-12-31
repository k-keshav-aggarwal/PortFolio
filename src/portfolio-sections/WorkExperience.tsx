import { Briefcase } from 'lucide-react';

const WorkExperience = () => {
  const experiences = [
    {
      title: "Student Research Intern — Center of Excellence in Data Science and AI (CoDSAI)",
      company: "Thapar Institute of Engineering & Technology (TIET)",
      period: "September 2025 – Present",
      location: "Patiala, India",
      bullets: [
        "Selected under the CoDSAI Seed Funding Program (term through Sep 2027) for faculty-mentored research: AI-Assisted Value Proposition for Stakeholders in Community Energy Sharing.",
        "Building multi-agent decision-support models, cooperative game-theory pricing mechanisms, and payoff formulations for peer-to-peer community microgrids.",
        "Collaborating with faculty advisors on auction mechanism comparisons, simulation prototypes, and research manuscript preparation."
      ]
    },
    {
      title: "AI for Sustainability Virtual Intern",
      company: "1M1B · Supported by AICTE & IBM SkillsBuild",
      period: "July 2026 – September 2026",
      location: "Remote, India",
      bullets: [
        "Completed AICTE-supported internship listed on the National Internship Portal, Ministry of Education (ID: INTERNSHIP_17828984086a44dee80acf6).",
        "Built GreenGrid AI, a grounded Retrieval-Augmented Generation (RAG) assistant aligned with UN SDG 7 answering clean-energy queries with exact section citations via TF-IDF retrieval and optional Claude API synthesis.",
        "Completed IBM SkillsBuild curricula on foundational AI models, Agentic AI, responsible AI use, and impact-driven solution design."
      ]
    },
    {
      title: "Teaching and Lab Intern",
      company: "IECS Computer Education (Management Infotech System)",
      period: "May 2026 – July 2026",
      location: "Hisar, India",
      bullets: [
        "Conducted hands-on laboratory sessions for 160+ students across multiple cohorts in Python, C, and Java, covering OOP, memory layout, pointers, and practical implementations.",
        "Explained core programming concepts, assisted with debugging and runtime-complexity reasoning, and provided 1-on-1 mentoring and code reviews."
      ]
    },
    {
      title: "Research Development Team Lead (Apprenticeship)",
      company: "Studifysuccess Pvt. Ltd.",
      period: "April 2025 – September 2025",
      location: "Remote, India",
      bullets: [
        "Supervised 3–5 interns executing weekly market intelligence and B2B contact-mining pipelines; audited datasets and consolidated structured reports for founding executives.",
        "Facilitated daily standups, tracked milestone deliverables, and mentored interns across the research pipeline."
      ]
    },
    {
      title: "Executive Member — Microsoft Learn Student Chapter",
      company: "Microsoft Learn Student Chapter, TIET",
      period: "September 2024 – September 2025",
      location: "Patiala, India",
      bullets: [
        "Organized and co-delivered technical workshops and coding bootcamps for 200+ students across campus; handled event logistics, speaker coordination, and learning materials.",
        "Contributed to community content and student engagement initiatives throughout the academic year."
      ]
    },
    {
      title: "Freelance Web Developer",
      company: "Self-employed",
      period: "January 2025 – Present",
      location: "Remote",
      bullets: [
        "Design and develop responsive websites and portfolio systems for small businesses and individuals using React, TypeScript, and Tailwind CSS.",
        "Explore open-source frontend contributions as well as CAD/SOLIDWORKS and Tinkercad design prototypes."
      ]
    },
    {
      title: "Content Intern",
      company: "Studifysuccess Pvt. Ltd.",
      period: "December 2024 – January 2025",
      location: "Remote, India",
      bullets: [
        "Researched topics, created structured outlines, and authored engaging educational blog posts and articles for the platform's audience."
      ]
    },
  ];

  return (
    <section id="experience" className="py-20 bg-background/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-2 text-gradient">Work Experience</h2>
        <div className="h-1 w-20 bg-primary mb-12"></div>

        <div className="max-w-4xl mx-auto">
          <div className="relative border-l border-white/10 pl-8 ml-4">
            {experiences.map((exp, index) => (
              <div key={index} className="mb-12 relative">
                <div className="absolute -left-12 mt-1.5">
                  <div className="bg-primary/20 p-2 rounded-full border border-primary">
                    <Briefcase size={18} className="text-primary" />
                  </div>
                </div>
                <div className="glass-card p-6 rounded-lg">
                  <h3 className="text-xl font-semibold">{exp.title}</h3>
                  <p className="text-primary font-medium">{exp.company}</p>
                  <p className="text-sm text-muted-foreground mb-4">
                    {exp.period}
                    {exp.location && <span className="ml-2 text-muted-foreground/70">· {exp.location}</span>}
                  </p>
                  <ul className="list-disc list-inside space-y-1.5">
                    {exp.bullets.map((bullet, bi) => (
                      <li key={bi} className="text-sm leading-relaxed">{bullet}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkExperience;
