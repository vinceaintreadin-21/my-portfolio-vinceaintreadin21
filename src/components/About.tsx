import { Code2 } from 'lucide-react';
import aiHackathonImage from '../../assets/AiHackathon.jpg';

export default function About() {
  return (
    <section id="about" className="py-24 px-6 md:px-12 bg-medium/5">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-xs uppercase tracking-[0.3em] text-light/50">Discovery</h2>
            <div className="h-[1px] flex-grow bg-medium/30" />
          </div>
          <h3 className="text-4xl font-bold text-offwhite mb-6 tracking-tight">Balancing Code & Academics</h3>
          <div className="space-y-4 text-offwhite/70 leading-relaxed max-w-lg">
            <p>
              My journey as a software engineering student is fueled by a dual passion for academic theory and practical, scalable implementation. 
            </p>
            <p>
              From architecting distributed event engines to contributing to open-source UI libraries, I focus on systems that prioritize both performance and accessibility.
            </p>
          </div>
        </div>
        <img 
          src={aiHackathonImage}
          alt="AI Hackathon"
          className="project-card aspect-video rounded-xl object-cover"
        />
      </div>
    </section>
  );
}
