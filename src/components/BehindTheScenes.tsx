import { motion } from "motion/react";
import { Terminal, Cpu, Globe, Share2, Lightbulb, Code2, Rocket } from "lucide-react";

const workflow = [
  {
    step: "01",
    title: "Discovery & Strategy",
    description: "Deep dive into business requirements, identifying the core problem and defining success metrics.",
    icon: Lightbulb
  },
  {
    step: "02",
    title: "Architecture Design",
    description: "Mapping out the system flow, database schemas, and choosing the right tech stack for long-term scale.",
    icon: Cpu
  },
  {
    step: "03",
    title: "Rapid Prototyping",
    description: "Building the core engine using AI-assisted development to iterate faster without sacrificing quality.",
    icon: Code2
  },
  {
    step: "04",
    title: "Deployment & Scale",
    description: "Pushing to production with robust CI/CD pipelines and monitoring for real-world performance.",
    icon: Rocket
  }
];

const tools = [
  { name: "VS Code", category: "IDE" },
  { name: "GitHub", category: "Version Control" },
  { name: "Cursor / AI", category: "Intelligence" },
  { name: "Figma", category: "Design" },
  { name: "Vercel", category: "Deployment" },
  { name: "Postman", category: "API Testing" }
];

export default function BehindTheScenes() {
  return (
    <section className="py-24 bg-black/30 overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-8 tracking-tight">
              Behind The <span className="text-muted-foreground">Scenes</span>
            </h2>
            <p className="text-muted-foreground text-lg font-light mb-12">
              Good feedback is like a medal to me. Here is a short story of my business journey, how I transform a raw business idea into a production-ready digital system.
            </p>

            <div className="space-y-12">
              {workflow.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.8 }}
                  className="flex gap-6 group"
                >
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary font-mono text-sm group-hover:bg-primary group-hover:text-white transition-all">
                      {item.step}
                    </div>
                    {index !== workflow.length - 1 && (
                      <div className="w-[1px] h-full bg-gradient-to-b from-primary/30 to-transparent mt-4" />
                    )}
                  </div>
                  <div className="pb-8">
                    <h3 className="text-xl font-bold mb-2 flex items-center gap-3">
                      <item.icon className="w-5 h-5 text-muted-foreground" />
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground font-light leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass p-10 rounded-[3rem] sticky top-32"
          >
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <Terminal className="w-6 h-6 text-primary" />
              The Toolstack
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {tools.map((tool) => (
                <div 
                  key={tool.name}
                  className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/20 transition-all group"
                >
                  <div className="text-sm font-mono text-primary mb-1 opacity-50 group-hover:opacity-100 transition-opacity">
                    {tool.category}
                  </div>
                  <div className="font-bold">{tool.name}</div>
                </div>
              ))}
            </div>

            <div className="mt-12 p-6 rounded-2xl bg-primary/5 border border-primary/10">
              <div className="flex items-center gap-3 mb-4">
                <Share2 className="w-5 h-5 text-primary" />
                <span className="font-bold text-sm">Open Source Philosophy</span>
              </div>
              <p className="text-sm text-muted-foreground font-light leading-relaxed">
                I believe in building in public. Most of my internal tools and 
                workflow automations are shared with the community.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
