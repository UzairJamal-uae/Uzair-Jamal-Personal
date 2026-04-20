import { motion } from "motion/react";
import { User, MapPin, Calendar, Award, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import img from "../assets/img.jpeg";
import img2 from "../assets/img2.png"

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[40px] overflow-hidden glass p-4">
              <img 
                src= {img2} 
                alt="Uzair Jamal" 
                className="w-full h-full object-cover rounded-[32px]"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating Stats */}
            <div className="absolute -bottom-6 -left-6 glass p-6 rounded-3xl premium-shadow">
              <p className="text-3xl font-bold text-primary">20</p>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Years Old</p>
            </div>
            <div className="absolute -top-6 -right-6 glass p-6 rounded-3xl premium-shadow">
              <p className="text-3xl font-bold text-primary">3+</p>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Years Exp</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="text-primary font-mono text-sm mb-4 block tracking-widest uppercase">
              // The Operator
            </span>
            <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tighter leading-tight">
              From Automation to <span className="text-muted-foreground">Global Operations</span>.
            </h2>
            
            <div className="space-y-6 mb-10">
              <div className="glass p-6 rounded-2xl border-white/5 hover:border-primary/20 transition-colors">
                <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  The Foundation
                </h3>
                <p className="text-muted-foreground font-light leading-relaxed">
                  I Started at 15 with YouTube automation and motion graphics. Evolved into a full-stack engineer and digital strategist with a focus on high-conversion systems.
                </p>
              </div>

              <div className="glass p-6 rounded-2xl border-white/5 hover:border-primary/20 transition-colors">
                <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Leadership & Scale
                </h3>
                <p className="text-muted-foreground font-light leading-relaxed">
                  Proven track record of scaling operations. Promoted to Team Manager at an Amazon FBA group within 4 months. Built and lead teams for Shopify ventures and international IT solutions.
                </p>
              </div>

              <div className="glass p-6 rounded-2xl border-white/5 hover:border-primary/20 transition-colors">
                <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Sales Engineering
                </h3>
                <p className="text-muted-foreground font-light leading-relaxed">
                  2 years of high-stakes sales execution in the US trucking industry. Currently leading SDR teams at Devrify, optimizing the intersection of sales and technology.
                </p>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-gradient-to-br from-primary/10 to-accent/10 border border-white/10 mb-10">
              <p className="text-xl font-medium text-foreground leading-relaxed">
                "I don't just build software; I build revenue-generating engines. My goal is to eliminate operational friction through intelligent design and aggressive execution."
              </p>
            </div>

            <div className="flex flex-wrap gap-6">
              <Link to="/projects">
                <button className="px-8 py-4 rounded-full bg-primary text-white font-bold flex items-center gap-3 hover:scale-105 transition-transform shadow-lg shadow-primary/20">
                  View My Work <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
              <Link to="/contact">
                <button className="px-8 py-4 rounded-full border border-white/10 flex items-center gap-3 hover:bg-white/5 transition-colors">
                  Get In Touch
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
