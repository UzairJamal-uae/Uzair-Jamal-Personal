import { motion } from "motion/react";
import Insights from "@/components/Insights";

export default function InsightsPage() {
  return (
    <div className="pt-32">
      <div className="container px-4 mx-auto mb-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter">
            Thought <span className="text-gradient">Leadership</span>.
          </h1>
          <p className="text-xl text-muted-foreground font-light leading-relaxed">
            Exploring the intersection of technology, business operations, and the future of digital systems.
          </p>
        </motion.div>
      </div>
      
      <Insights />
    </div>
  );
}
