import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, Calendar, User, Clock } from "lucide-react";

const insights = [
  {
    id: "ai-sales-ops",
    title: "The Future of AI in Sales Operations",
    content: `
      AI is no longer a buzzword; it's the engine driving modern sales operations. In this article, we explore how autonomous agents are redefining the SDR role.
      
      The traditional SDR model is being challenged by AI systems that can handle prospecting, initial outreach, and lead qualification at a scale impossible for humans. However, the most successful systems are those that maintain a "human-in-the-loop" approach.
      
      Key takeaways:
      - AI handles the high-volume, repetitive tasks.
      - Humans focus on high-stakes negotiation and relationship building.
      - Data-driven qualification reduces sales cycle time by up to 30%.
    `,
    date: "April 10, 2026",
    category: "AI & Sales",
    author: "Uzair Jamal",
    readTime: "5 min read"
  },
  {
    id: "scaling-logistics",
    title: "Scaling Logistics with Modern Tech",
    content: `
      The US trucking industry is ripe for digital transformation. Having worked as a sales executive in this field, I've seen firsthand the friction caused by legacy systems.
      
      Modern logistics tech focuses on real-time visibility and automated communication. By integrating IoT sensors and automated dispatching platforms, companies can eliminate the "black hole" of manual status updates.
      
      Key takeaways:
      - Real-time tracking is a requirement, not a luxury.
      - Automated dispatching reduces human error in load matching.
      - Data analytics can predict maintenance needs before they become costly failures.
    `,
    date: "March 22, 2026",
    category: "Logistics",
    author: "Uzair Jamal",
    readTime: "7 min read"
  },
  {
    id: "operator-vs-developer",
    title: "The 'Operator' Mindset vs. The 'Developer' Mindset",
    content: `
      Why understanding the bottom line makes you a 10x better engineer for startups. A developer writes code; an operator builds systems that solve business problems.
      
      When you approach a project with an operator's mindset, you ask: "How does this feature impact revenue?" or "Will this reduce operational costs?" This perspective shifts the focus from technical perfection to commercial viability.
      
      Key takeaways:
      - Code is a means to an end, not the end itself.
      - Technical debt is a business decision, not just a coding one.
      - Empathy for the business owner leads to better product design.
    `,
    date: "Feb 15, 2026",
    category: "Philosophy",
    author: "Uzair Jamal",
    readTime: "4 min read"
  }
];

export default function InsightDetails() {
  const { id } = useParams();
  const article = insights.find(i => i.id === id);

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Article Not Found</h2>
          <Link to="/insights" className="text-primary hover:underline">Back to Insights</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24">
      <div className="container px-4 mx-auto">
        <div className="max-w-3xl mx-auto">
          <Link 
            to="/insights" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-12 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Insights
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex flex-wrap gap-6 mb-8 text-sm text-muted-foreground font-mono uppercase tracking-widest">
              <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {article.date}</span>
              <span className="flex items-center gap-2"><User className="w-4 h-4" /> {article.author}</span>
              <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> {article.readTime}</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold mb-12 tracking-tighter leading-tight">
              {article.title}
            </h1>

            <div className="prose prose-invert max-w-none">
              <div className="text-xl text-muted-foreground font-light leading-relaxed whitespace-pre-line">
                {article.content}
              </div>
            </div>

            <div className="mt-20 p-10 glass rounded-[3rem] border-primary/20">
              <h3 className="text-2xl font-bold mb-4">Ready to implement these insights?</h3>
              <p className="text-muted-foreground mb-8 font-light">
                Let's discuss how we can apply these strategies to your specific business model.
              </p>
              <Link to="/contact">
                <button className="px-8 py-4 rounded-full bg-primary text-white font-bold hover:scale-105 transition-transform">
                  Schedule a Strategy Call
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
