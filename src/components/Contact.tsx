import { motion } from "framer-motion";
import { Facebook, Instagram, Linkedin } from "lucide-react"; 

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 md:px-12 text-center">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h3 className="text-5xl md:text-7xl font-bold text-offwhite mb-8 tracking-tighter">
            Ready to Build?
          </h3>
          
          <p className="text-light/60 mb-6 text-lg leading-relaxed">
            I'm open for team collaboration and new challenges ahead
          </p>

          {/* Social Links with Ionicons */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <a 
              href="https://facebook.com/your-profile" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-4 bg-light text-dark font-bold uppercase text-xs tracking-widest hover:brightness-110 transition-all rounded-sm inline-flex"
            >
              <Facebook color={'#000000'} height="16px" width="16px" />
              <span>Facebook</span>
            </a>
            
            <a 
              href="https://instagram.com/your-profile" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-4 bg-light text-dark font-bold uppercase text-xs tracking-widest hover:brightness-110 transition-all rounded-sm inline-flex"
            >
              <Instagram color={'#000000'} height="16px" width="16px" />
              <span>Instagram</span>
            </a>
            
            <a 
              href="https://linkedin.com/in/your-profile" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-4 bg-light text-dark font-bold uppercase text-xs tracking-widest hover:brightness-110 transition-all rounded-sm inline-flex"
            >
              <Linkedin color={'#000000'} height="16px" width="16px" />
              <span>LinkedIn</span>
            </a>
          </div>

          {/* Bible Verse Section */}
          <div className="max-w-md mx-auto">
            <p className="text-light/50 text-base md:text-lg italic leading-relaxed mb-2">
              "Two are better than one, because they have a good return for their labor: If either of them falls down, one can help the other up. But pity anyone who falls and has no one to help them up."
            </p>
            <span className="text-light/40 text-xs uppercase tracking-wider font-semibold">
              — Ecclesiastes 4:9-10
            </span>
          </div>

        </motion.div>
      </div>
    </section>
  );
}