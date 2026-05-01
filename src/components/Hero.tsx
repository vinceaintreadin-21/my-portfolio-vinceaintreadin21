import { motion } from 'motion/react';
import vinceImage from '../../assets/Vince.jpg';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center px-6 md:px-12 pt-20">
      <div className="flex flex-row items-center gap-12 w-full">
        {/* Text Content */}
        <div className="max-w-4xl flex-1">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-light font-mono text-sm mb-2"
        >
          [ student // full-stack developer ]
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-6xl md:text-[7rem] font-bold text-offwhite mb-6 tracking-tighter leading-none"
        >
          Vincent Lee<br />
          <span className="text-light">Duriga</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-xl text-light/80 max-w-xl mb-12 leading-relaxed"
        >
          The dev that bridges the distance between operational chaos and strategic clarity by integrating powerful systems into your everyday workflow.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap gap-4"
        >
          <button className="px-10 py-4 bg-light text-dark font-bold rounded-sm uppercase text-xs tracking-widest hover:brightness-110 transition-all" >
            <a href="https://github.com/vinceaintreadin-21" target="_blank" rel="noopener noreferrer">View Github</a>
          </button>
        </motion.div>
        </div>
        
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="flex-shrink-0 hidden md:block relative"
        >
          <img 
            src={vinceImage} 
            alt="Vincent Duriga" 
            className="w-72 h-72 md:w-96 md:h-96 rounded-sm object-cover shadow-lg"
          />
          <div 
            className="absolute inset-0 rounded-sm pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(circle at center, transparent 0%, rgba(20, 20, 25, 0.6) 100%)'
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}
