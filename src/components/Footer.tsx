import { motion } from "motion/react";
import { Linkedin, Instagram, Facebook, ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";
import logof from "../assets/logof.png"
import logopng from "../assets/logopng.png"
import logoextra from "../assets/logoextra.png"
import footerl from "../assets/footerl.png"

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-20 border-t border-white/5 bg-black/20">
      <div className="container px-4 mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16"
        >
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="text-3xl font-bold tracking-tighter mb-6 block">
              <img src={logof} alt="UJ" />
            </Link>
            <p className="text-muted-foreground text-lg font-light max-w-sm leading-relaxed">
              Architecting digital systems that bridge the gap between complex engineering and business growth.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-muted-foreground hover:text-primary transition-colors font-light">Home</Link></li>
              <li><Link to="/about" className="text-muted-foreground hover:text-primary transition-colors font-light">About</Link></li>
              <li><Link to="/projects" className="text-muted-foreground hover:text-primary transition-colors font-light">Projects</Link></li>
              <li><Link to="/insights" className="text-muted-foreground hover:text-primary transition-colors font-light">Insights</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Social</h4>
            <ul className="space-y-4">
              <li><a href="https://www.linkedin.com/in/uzairansarii/" target="_Blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors font-light flex items-center gap-2"><Linkedin className="w-4 h-4" /> LinkedIn</a></li>
              <li><a href="https://www.instagram.com/mr_uzairrrofficial/" target="_Blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors font-light flex items-center gap-2"><Instagram className="w-4 h-4" /> Instagram</a></li>
              <li><a href="https://web.facebook.com/profile.php?id=61585168643150" target="_Blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors font-light flex items-center gap-2"><Facebook className="w-4 h-4" /> Facebook</a></li>
            </ul>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8"
        >
          <p className="text-sm text-muted-foreground font-light">
            © {new Date().getFullYear()} Uzair Jamal. All rights reserved.
          </p>
          
          <button 
            onClick={scrollToTop}
            className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors group"
          >
            <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </footer>
  );
}
