import { motion } from 'motion/react';
import { Github, Linkedin } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
}

export default function Navbar({ activeSection }: NavbarProps) {
  const navItems = ['home', 'about', 'skills', 'projects', 'contact'];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass h-16 flex items-center px-6 md:px-12 justify-between neon-border">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg accent-gradient flex items-center justify-center font-bold text-dark">VD</div>
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-sm font-bold font-mono tracking-widest uppercase text-offwhite"
        >
          dev_student
        </motion.div>
      </div>
      
      <div className="hidden md:flex items-center gap-8">
        {navItems.map((item) => (
          <a
            key={item}
            href={`#${item}`}
            className={`text-[10px] uppercase tracking-widest transition-all duration-300 hover:text-light ${
              activeSection === item ? 'neon-text' : 'text-light/50'
            }`}
          >
            {item}
          </a>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-4 text-light/60"
      >
        <a href="https://github.com/vinceaintreadin-21" target='_blank'>
          <Github className="w-4 h-4 cursor-pointer hover:text-light transition-colors" />
        </a>
        <a href="https://www.linkedin.com/in/vincent-lee-duriga-19b1b4385/?skipRedirect=true" target='_blank'>
          <Linkedin className="w-4 h-4 cursor-pointer hover:text-light transition-colors" />
        </a>
      </motion.div>
    </nav>
  );
}
