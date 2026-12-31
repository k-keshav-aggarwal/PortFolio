import { Button } from '@/portfolio-sections/ui/button';
import { Coffee, BookOpen, Code, Award, ShieldCheck } from 'lucide-react';

const Introduction = () => {
  return (
    <section id="about" className="py-20 bg-background relative scroll-mt-16">
      <div id="introduction" className="absolute -top-16"></div>
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-2 text-gradient">About Me</h2>
        <div className="h-1 w-20 bg-primary mb-12"></div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-lg mb-6">
              Hello! I'm Keshav Aggarwal, a B.E. Computer Engineering (COE) undergraduate at <strong className="text-foreground">Thapar Institute of Engineering and Technology (TIET)</strong>, Patiala (Class of 2028) and a Student Research Intern at TIET's Center of Excellence in Data Science and AI (CoDSAI). My work spans leak-free AI/ML research, explainable computer vision, grounded RAG systems, pure-NumPy deep learning, normalized PostgreSQL backends, and React/Spring Boot web apps.
            </p>
            <p className="text-lg mb-6">
              Seeking Summer 2027 internships in Software Engineering, AI/ML, Research, or Full-Stack/Backend Development. When I'm not shipping code or running experiments, you'll find me exploring technical books, building at hackathons, or working on practical side projects.
            </p>
            <Button asChild variant="outline" className="mt-4">
              <a href="#contact">Get In Touch</a>
            </Button>
          </div>

          <div className="glass-card p-8 rounded-lg">
            <h3 className="text-xl font-semibold mb-4">Quick Facts</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="bg-primary/20 p-1 rounded mr-3 text-primary"><Code size={18} /></span>
                <span>B.E. COE Year III · CGPA 8.90/10.0 · Year II AGPA 9.26/10.00</span>
              </li>
              <li className="flex items-start">
                <span className="bg-primary/20 p-1 rounded mr-3 text-primary"><Award size={18} /></span>
                <span>2× 1st Place — IEEE BIOS Hackathon (v1.0 & v2.0 Research Track)</span>
              </li>
              <li className="flex items-start">
                <span className="bg-primary/20 p-1 rounded mr-3 text-primary"><ShieldCheck size={18} /></span>
                <span>Creator, IP India Registered Design No. 502258-001 (2026)</span>
              </li>
              <li className="flex items-start">
                <span className="bg-primary/20 p-1 rounded mr-3 text-primary"><Coffee size={18} /></span>
                <span>Research Intern (CoDSAI) · Ex-1M1B & IECS Intern</span>
              </li>
              <li className="flex items-start">
                <span className="bg-primary/20 p-1 rounded mr-3 text-primary"><BookOpen size={18} /></span>
                <span>Avid reader & hobbyist mystery fiction writer</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Introduction;
