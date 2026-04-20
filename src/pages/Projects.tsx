import { motion } from "motion/react";
import Projects from "@/components/Projects";
import Ventures from "@/components/Ventures";

export default function ProjectsPage() {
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
            Digital <span className="text-gradient">Ecosystems</span>.
          </h1>
          <p className="text-xl text-muted-foreground font-light leading-relaxed">
            A showcase of high-performance systems engineered for scale, efficiency, and growth.
          </p>
        </motion.div>
      </div>
      
      <Projects />
      <Ventures />
    </div>
  );
}
