import { motion } from "motion/react";
import { Brain, TrendingUp, Target, Zap } from "lucide-react";

const mindsets = [
  {
    title: "Growth Thinking",
    description: "I believe technical challenge is a business opportunity. My approach is rooted in identifying bottlenecks and engineering solutions that drive ROI.",
    icon: Brain
  },
  {
    title: "Scaling Approach",
    description: "Systems differentiate a business from a self-job. I design architectures that handle 10x growth without breaking, focusing on automation and modularity.",
    icon: TrendingUp
  },
  {
    title: "Real-World Experience",
    description: "From US trucking sales to Amazon FBA management, my technical decisions are informed by the harsh realities of global business operations.",
    icon: Target
  }
];

export default function BusinessMindset() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container px-4 mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">
            The Business <span className="text-muted-foreground">Mindset</span>
          </h2>
          <p className="text-muted-foreground text-lg font-light">
            Engineering is a tool; growth is the objective. I bridge the gap between 
            technical complexity and commercial success.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {mindsets.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="glass p-10 rounded-[2.5rem] group hover:bg-primary/5 transition-all duration-500"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
              <p className="text-muted-foreground font-light leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
