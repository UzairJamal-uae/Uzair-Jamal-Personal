import { motion } from "motion/react";
import { ArrowUpRight, MessageSquare, Newspaper, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const insights = [
  {
    id: "ai-sales-ops",
    title: "The Future of AI in Sales Operations",
    excerpt: "How autonomous agents are redefining the SDR role and why human-in-the-loop systems are still superior.",
    date: "April 2026",
    category: "AI & Sales",
    icon: Sparkles
  },
  {
    id: "scaling-logistics",
    title: "Scaling Logistics with Modern Tech",
    excerpt: "Lessons learned from the US trucking industry and how real-time data can eliminate dispatch friction.",
    date: "March 2026",
    category: "Logistics",
    icon: Newspaper
  },
  {
    id: "operator-vs-developer",
    title: "The 'Operator' Mindset vs. The 'Developer' Mindset",
    excerpt: "Why understanding the bottom line makes you a 10x better engineer for startups.",
    date: "Feb 2026",
    category: "Philosophy",
    icon: MessageSquare
  }
];

export default function Insights() {
  return (
    <section id="insights" className="py-24">
      <div className="container px-4 mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8"
        >
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">
              Latest <span className="text-muted-foreground">Insights</span>
            </h2>
            <p className="text-muted-foreground text-lg font-light">
              Thoughts on technology, business operations, and the future of digital systems.
            </p>
          </div>
          <Link to="/insights">
            <button className="text-sm font-mono text-primary hover:text-accent transition-colors flex items-center gap-2 group">
              VIEW ALL ARTICLES
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {insights.map((article, index) => (
            <motion.div
              key={article.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="group"
            >
              <Link to={`/insights/${article.id}`}>
                <div className="glass p-8 rounded-[2.5rem] flex flex-col h-full cursor-pointer hover:border-primary/30 transition-all duration-500">
                  <div className="flex justify-between items-start mb-8">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                      <article.icon className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
                      {article.date}
                    </span>
                  </div>
                  
                  <div className="text-[10px] font-mono text-primary uppercase tracking-widest mb-4">
                    {article.category}
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors leading-tight">
                    {article.title}
                  </h3>
                  
                  <p className="text-muted-foreground font-light text-sm leading-relaxed mb-8 flex-grow">
                    {article.excerpt}
                  </p>
                  
                  <div className="pt-6 border-t border-white/5 flex items-center gap-2 text-xs font-bold group-hover:gap-4 transition-all">
                    READ ARTICLE <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
