import { motion } from "motion/react";
import { TrendingUp, Users, Target, BarChart3, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import u1 from "../assets/u1.jpg"

const ventures = [
  {
    title: "E-commerce Scaling",
    metric: "7-Figure",
    label: "Store Operations",
    description: "Built and managed high-performance Shopify stores, leveraging Meta and Google Ads to drive aggressive growth and market penetration.",
    icon: TrendingUp
  },
  {
    title: "Operational Leadership",
    metric: "4 Months",
    label: "To Management",
    description: "Rapidly ascended to Team Manager at MR Binzo Group, optimizing Amazon FBA workflows and leading cross-functional teams.",
    icon: BarChart3
  }
];

export default function Ventures() {
  return (
    <section id="ventures" className="py-24 relative overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-8 tracking-tight">
              Business <span className="text-muted-foreground">Impact</span>
            </h2>
            <p className="text-muted-foreground text-lg font-light mb-12 leading-relaxed">
              I don't just build features; I build Systems that generates ROI. My approach combines 
              technical excellence with a deep understanding of unit economics and growth loops.
            </p>
            
            <div className="space-y-8 mb-12">
              {ventures.map((venture, index) => (
                <Link to="/projects" key={venture.title} className="block">
                  <motion.div 
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2, duration: 0.8 }}
                    className="flex gap-6 p-6 rounded-3xl hover:bg-white/5 transition-colors group"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <venture.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="flex items-baseline gap-3 mb-1">
                        <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{venture.title}</h3>
                        <span className="text-primary font-mono text-sm font-bold">{venture.metric}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2 uppercase tracking-widest">{venture.label}</p>
                      <p className="text-muted-foreground font-light">{venture.description}</p>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>

            <Link to="/projects">
              <button className="px-8 py-4 rounded-full bg-white text-black font-bold flex items-center gap-3 hover:scale-105 transition-transform">
                View Case Studies <ArrowRight className="w-5 h-5" />
              </button>
            </Link>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square glass rounded-[60px] p-12 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-br from-primary/20 to-transparent" />
              <div className="relative grid grid-cols-2 gap-4 w-full">
                <div className="space-y-4">
                  <div className="h-40 bg-white/5 rounded-3xl border border-white/10 animate-pulse" />
                  <div className="h-60 bg-white/5 rounded-3xl border border-white/10 animate-pulse delay-300" />
                </div>
                <div className="space-y-4 pt-12">
                  <div className="h-60 bg-white/5 rounded-3xl border border-white/10 animate-pulse delay-700" />
                  <div className="h-40 bg-white/5 rounded-3xl border border-white/10 animate-pulse delay-500" />
                </div>
              </div>
            </div>
            {/* Floating Badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-6 -right-6 glass p-6 rounded-3xl premium-shadow"
            >
              <Target className="w-8 h-8 text-primary mb-2" />
              <p className="text-xs font-bold uppercase tracking-widest">ROI Focused</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
