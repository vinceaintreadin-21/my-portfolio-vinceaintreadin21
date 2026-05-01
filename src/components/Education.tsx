import { GraduationCap } from 'lucide-react';

export default function Education() {
  return (
    <section className="py-24 px-6 md:px-12 bg-medium/5">
      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <div className="flex items-center gap-4 mb-12">
              <GraduationCap className="w-6 h-6 text-light" />
              <h2 className="text-xl font-bold text-offwhite">Education</h2>
            </div>
            <div className="project-card p-6 rounded-xl">
               <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-offwhite">I.C.T</h3>
                  <span className="text-[10px] font-mono text-light">2021 — 2023</span>
               </div>
               <p className="text-sm text-light/70 font-mono">Arellano University Juan Sumulong</p>
            </div>
            <div className="project-card p-6 rounded-xl">
               <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-offwhite">B.S. Information Systems</h3>
                  <span className="text-[10px] font-mono text-light">2023 — 2027</span>
               </div>
               <p className="text-sm text-light/70 font-mono">La Verdad Christian College</p>
            </div>
          </div>
          <div className="flex flex-col justify-center">
             <div className="bg-medium/10 p-6 border border-medium/20 rounded-xl flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                <p className="text-xs font-mono text-offwhite/60">
                  Currently available for <span className="text-offwhite">internships</span> & <span className="text-offwhite">freelance</span>.
                </p>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
