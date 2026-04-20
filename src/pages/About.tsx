import { motion } from "motion/react";
import About from "@/components/About";
import Experience from "@/components/Experience";
import BusinessMindset from "@/components/BusinessMindset";

export default function AboutPage() {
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
            The Journey of a <span className="text-gradient">Tech Operator</span>.
          </h1>
          <p className="text-xl text-muted-foreground font-light leading-relaxed">
            A deep dive into the systems, strategies, and experiences that shaped Uzair Jamal's professional path.
          </p>
        </motion.div>
      </div>
      
      <About />
      <Experience />
      <BusinessMindset />
    </div>
  );
}
