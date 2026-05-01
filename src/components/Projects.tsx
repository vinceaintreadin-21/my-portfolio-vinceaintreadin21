import { motion } from 'motion/react';
import { Layers, Github, ExternalLink } from 'lucide-react';
import { Project } from '../types';

interface ProjectsProps {
  projects: Project[];
}

export default function Projects({ projects }: ProjectsProps) {
  return (
    <section id="projects" className="py-24 px-6 md:px-12 bg-dark">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-16">
          <h2 className="text-xs uppercase tracking-[0.3em] text-light/50">Selected Works</h2>
          <div className="h-[1px] flex-1 mx-8 bg-medium/20"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="project-card p-8 rounded-xl group cursor-default"
            >
              <div className="flex justify-between items-start mb-6">
                <Layers className="w-8 h-8 text-light opacity-50" />
                <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <a href={project.github} target='_blank'>
                    <Github className="w-5 h-5 text-light/60 hover:text-light cursor-pointer" />
                  </a>
                </div>
              </div>
              <h3 className="text-xl font-bold text-offwhite mb-2">{project.title}</h3>
              <p className="text-sm text-light/70 mb-6 leading-relaxed flex-grow">{project.description}</p>
              <div className="flex flex-wrap gap-4">
                {project.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-bold uppercase tracking-widest text-light">
                    #{tag.toUpperCase()}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
