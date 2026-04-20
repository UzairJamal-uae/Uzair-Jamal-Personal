import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { ArrowRight, Github, Linkedin, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { left, top } = containerRef.current.getBoundingClientRect();
      const x = e.clientX - left;
      const y = e.clientY - top;
      containerRef.current.style.setProperty("--mouse-x", `${x}px`);
      containerRef.current.style.setProperty("--mouse-y", `${y}px`);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-[85vh] flex items-center justify-center overflow-hidden pt-20 mouse-glow"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop" 
          alt="Futuristic Background" 
          className="w-full h-full object-cover opacity-20"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
      </div>
      
      {/* Background Mesh */}
      <div className="absolute inset-0 z-0 bg-mesh opacity-30" />
      
      {/* Animated Shapes */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            x: [0, 50, 0],
            y: [0, 30, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
            x: [0, -50, 0],
            y: [0, -30, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-accent/20 rounded-full blur-[120px]" 
        />
      </div>

      <div className="container relative z-10 px-4 mx-auto text-center pb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ 
              opacity: 1, 
              scale: 1,
              boxShadow: ["0 0 0px rgba(var(--primary), 0)", "0 0 20px rgba(var(--primary), 0.3)", "0 0 0px rgba(var(--primary), 0)"]
            }}
            transition={{ 
              delay: 0.2, 
              duration: 2,
              repeat: Infinity,
              repeatType: "reverse"
            }}
            className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 mt-4 text-xs font-medium tracking-widest uppercase border rounded-full border-white/10 bg-white/5 backdrop-blur-md relative overflow-hidden group"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Open for Collaborations
            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 tracking-tighter leading-[1.1]">
            <span className="text-gradient">Today is better than</span>
            <br />
            <span className="text-foreground/80">Yesterday</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-12 leading-relaxed font-light">
            We can’t be perfect, but we can try to be better. Every day, <span className="text-foreground font-medium">Learn</span> from mistakes, Thank to<span className="text-foreground font-medium"> God</span> & 
            <span className="text-foreground font-medium"> Keep</span> Moving. 
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-12 sm:gap-24">
            <Link to="/projects">
              <Button size="lg" className="rounded-full px-10 h-16 text-lg font-medium group bg-gradient-to-r from-primary to-accent border-none hover:scale-105 transition-all duration-300 shadow-xl shadow-primary/20">
                Explore Systems
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            
            {/* Integrated Scroll Indicator */}
            <div className="hidden sm:flex flex-col items-center justify-center gap-4 px-4 min-w-[80px]">
              <div className="flex flex-col items-center text-[10px] font-bold uppercase tracking-[0.5em] text-primary/60 leading-none gap-1.5">
                <span>S</span>
                <span>C</span>
                <span>R</span>
                <span>O</span>
                <span>L</span>
                <span>L</span>
              </div>
              <div className="w-[1.5px] h-16 bg-gradient-to-b from-primary via-primary/50 to-transparent" />
            </div>

            <div className="flex items-center gap-8">
              <div className="flex items-center gap-3 p-2 glass rounded-full">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="icon" className="rounded-full w-12 h-12 hover:bg-white/10 hover:text-primary transition-all">
                    <Github className="w-5 h-5" />
                  </Button>
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="icon" className="rounded-full w-12 h-12 hover:bg-white/10 hover:text-primary transition-all">
                    <Linkedin className="w-5 h-5" />
                  </Button>
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="icon" className="rounded-full w-12 h-12 hover:bg-white/10 hover:text-primary transition-all">
                    <Instagram className="w-5 h-5" />
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom padding spacer */}
      <div className="absolute bottom-0 h-20 w-full pointer-events-none" />
    </section>
  );
}
