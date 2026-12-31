import { Award } from 'lucide-react';

const Certificates = () => {
  const certificates = [
    {
      name: "BIOS Hackathon 2.0 — 1st Place (Research Track)",
      issuer: "Department of Computer Science & Engineering, TIET with IEEE Student Branch TIET",
      date: "November 2026",
      description: "Secured 1st place in the Research Track at IEEE BIOS Hackathon 2.0 at Thapar Institute of Engineering & Technology."
    },
    {
      name: "AI for Sustainability Virtual Internship",
      issuer: "1M1B · Supported by AICTE in collaboration with IBM SkillsBuild",
      date: "September 22, 2026",
      description: "Completed virtual internship on the National Internship Portal (AICTE ID: INTERNSHIP_17828984086a44dee80acf6). Built GreenGrid AI, a grounded RAG assistant aligned with UN SDG 7."
    },
    {
      name: "IBM SkillsBuild — AI for Sustainability",
      issuer: "IBM SkillsBuild",
      date: "August 4, 2026",
      description: "Certificates of Completion (IDs: PLAN-56138075980A, PLAN-F60F1D7DADA9) covering foundational AI models, Agentic AI, responsible AI, and RAG architectures."
    },
    {
      name: "Infosys Springboard — Information Security Fundamentals",
      issuer: "Infosys Springboard",
      date: "March 27, 2026",
      description: "Completed the Information Security Fundamentals course covering core cybersecurity principles, risk management, and security best practices."
    },
    {
      name: "Cisco — Introduction to Data Science",
      issuer: "Cisco Networking Academy",
      date: "March 2026",
      description: "Credly-verified completion covering data analytics, machine learning concepts, and applied data science workflows."
    },
    {
      name: "Duolingo English Test — Score 129",
      issuer: "Duolingo",
      date: "March 2026",
      description: "Verified professional working proficiency in English (overall score: 129)."
    },
    {
      name: "McKinsey.org Forward Program",
      issuer: "McKinsey & Company",
      date: "December 10, 2025",
      description: "Credly-verified graduate of the selective global McKinsey Forward program covering structured problem-solving, data-driven thinking, and professional communication."
    },
    {
      name: "BIOS Hackathon v1.0 — 1st Place (Overclocked Mode)",
      issuer: "Department of Computer Science & Engineering, TIET with IEEE Student Branch TIET",
      date: "November 2025",
      description: "Secured 1st position in the Overclocked Mode track. Built and presented a Decentralized Community Energy Trading & Simulation Platform in 24 hours with a 3-person team."
    },
    {
      name: "HackOwasp 7.0 & Xploit(it)",
      issuer: "OWASP Student Chapter, TIET",
      date: "November 2025",
      description: "Participated in HackOwasp 7.0 and Xploit(it) organized by the OWASP Student Chapter at TIET."
    },
    {
      name: "GitHub Advanced Security & Administration Basics",
      issuer: "GitHub",
      date: "July 2025",
      description: "Completed GitHub Foundations, Administration Basics, Advanced Security, and Responsible AI modules covering repository management and security workflows."
    },
    {
      name: "Microsoft AI for Leaders in Sustainability",
      issuer: "Microsoft",
      date: "July 2025",
      description: "Completed Microsoft's learning program on applying AI to sustainability and environmental leadership."
    },
    {
      name: "Microsoft Learn — 16 Learning Paths (70 Modules, 48 hrs)",
      issuer: "Microsoft",
      date: "April 2025 – May 2026",
      description: "70 modules & 48 hr 2 min completed across 16 paths (all assessments passed): AI Concepts for Developers, Azure AI Fundamentals, Generative AI, Azure Fundamentals (Cloud Concepts), AZ-204 API Management, GitHub Foundations/Admin Basics/Advanced Security/Responsible AI, M365 Copilot Prompts, AI for Leaders (Finance & Sustainability), AI for Nonprofits, Transform Business with Microsoft AI, Early-Stage Startup, and OneNote Teacher Academy."
    },
    {
      name: "Google Developer Groups AI/ML Bootcamp",
      issuer: "Google Developer Groups TIET",
      date: "April 2025",
      description: "Completed the hands-on AI/ML Bootcamp covering ML workflows and applied AI problem-solving organized by GDG TIET."
    },
    {
      name: "Cryptic Hunt '25",
      issuer: "Thapar ACM Student Chapter",
      date: "April 2025",
      description: "Participated in Cryptic Hunt '25 organized by the Thapar ACM Student Chapter."
    },
    {
      name: "T-Sustainathon — Best Proposal",
      issuer: "Thapar Institute of Engineering and Technology",
      date: "March 2025",
      description: "Awarded Best Proposal at T-Sustainathon 2025 for a feasible, well-scoped sustainability solution."
    },
    {
      name: "SYNAPSE Ideathon — 1st Place",
      issuer: "GENE Society, TIET",
      date: "February 2025",
      description: "Won 1st place at SYNAPSE 2025 ideathon for structured problem decomposition and solution clarity."
    },
    {
      name: "Android App Development Training Program",
      issuer: "Humble Coders",
      date: "February 2025",
      description: "Completed a 5-day Android App Development workshop and built 3 functional applications while serving on the organizing team."
    },
    {
      name: "Robotic Arm (E2CO-2425EVESEM) & ELC Activities",
      issuer: "Thapar Institute of Engineering & Technology",
      date: "2025",
      description: "Completed TIET experiential hardware projects covering robotic arm design/actuation, Tinkercad, Arduino IDE, and Python."
    },
    {
      name: "De'Talk Personal & Professional Development",
      issuer: "De'Talk",
      date: "August 2024",
      description: "Completed 5 workshops covering executive skills, social intelligence, Big 5 personality traits, stress mastery, and quality-of-life optimization."
    }
  ];

  return (
    <section id="certificates" className="py-20 bg-background/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-2 text-gradient">Hackathons & Certifications</h2>
        <div className="h-1 w-20 bg-primary mb-12"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {certificates.map((cert, index) => (
            <div key={index} className="glass-card p-6 rounded-lg">
              <div className="flex items-start gap-3 mb-4">
                <Award className="text-primary flex-shrink-0 mt-1" size={20} />
                <h3 className="text-lg sm:text-xl font-semibold leading-snug">{cert.name}</h3>
              </div>
              <p className="text-primary text-sm mb-1">{cert.issuer}</p>
              <p className="text-xs text-muted-foreground mb-3">{cert.date}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{cert.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
