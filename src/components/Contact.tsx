import { motion } from 'motion/react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 md:px-12 text-center">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h3 className="text-5xl md:text-7xl font-bold text-offwhite mb-8 tracking-tighter">Ready to Build?</h3>
          <p className="text-light/60 mb-12 text-lg leading-relaxed">
            I'm always looking for new challenges and talented teams to join.
          </p>
          <a 
            href="mailto:aujscdurigavincentlee@gmail.com"
            className="px-12 py-5 bg-light text-dark font-bold uppercase text-xs tracking-widest hover:brightness-110 transition-all rounded-sm inline-block"
          >
            Start a Conversation
          </a>
        </motion.div>
      </div>
    </section>
  );
}
