import { motion } from "motion/react";
import { Code2, Layout, Zap, TrendingUp, BookOpen } from "lucide-react";

const skillCategories = [
  {
    category: "Development",
    icon: Code2,
    skills: [
      { name: "HTML/CSS", level: 95 },
      { name: "JavaScript", level: 90 },
      { name: "React / Next.js", level: 85 },
      { name: "Node.js", level: 80 }
    ]
  },
  {
    category: "Design",
    icon: Layout,
    skills: [
      { name: "Adobe Illustrator", level: 90 },
      { name: "Photoshop", level: 85 },
      { name: "After Effects", level: 80 },
      { name: "UI/UX Design", level: 85 }
    ]
  },
  {
    category: "Business",
    icon: Zap,
    skills: [
      { name: "Amazon FBA", level: 90 },
      { name: "Shopify", level: 95 },
      { name: "Meta & Google Ads", level: 85 },
      { name: "Digital Strategy", level: 90 }
    ]
  },
  {
    category: "Sales",
    icon: TrendingUp,
    skills: [
      { name: "Truck Dispatch", level: 95 },
      { name: "SDR Operations", level: 90 },
      { name: "Lead Generation", level: 85 },
      { name: "Team Leadership", level: 90 }
    ]
  }
];

const currentlyLearning = [
  "Advanced AI Integration",
  "Cloud Architecture (AWS)",
  "Data Science for Growth",
  "Enterprise Sales Strategy"
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-black/50 overflow-hidden">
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
              Technical <span className="text-muted-foreground">Arsenal</span>
            </h2>
            <p className="text-muted-foreground text-lg font-light">
              Here are the skills I have explored over my 6-year journey and gained hands-on expertise in.
            </p>
          </div>
          <div className="hidden md:block">
            <span className="text-xs font-mono text-muted-foreground uppercase tracking-[0.3em]">
              // Stack.02
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-6 mb-20">
          {/* Main Development Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-6 lg:col-span-8 glass p-10 rounded-[3rem] relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity">
              <Code2 className="w-48 h-48" />
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <Code2 className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-3xl font-bold">Development</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                {skillCategories[0].skills.map((skill) => (
                  <div key={skill.name} className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-lg">{skill.name}</span>
                      <span className="text-primary font-mono">{skill.level}%</span>
                    </div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="h-full bg-linear-to-r from-primary to-accent rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Design Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:col-span-6 lg:col-span-4 glass p-10 rounded-[3rem] group"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <Layout className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold">Design</h3>
            </div>
            <div className="space-y-6">
              {skillCategories[1].skills.map((skill) => (
                <div key={skill.name} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/20 transition-colors">
                  <span className="font-medium">{skill.name}</span>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <div 
                        key={i} 
                        className={`w-2 h-2 rounded-full ${i < Math.round(skill.level/20) ? "bg-primary" : "bg-white/10"}`} 
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Business & Sales Bento Row */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-3 lg:col-span-4 glass p-10 rounded-[3rem] group"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold">Business</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {skillCategories[2].skills.map((skill) => (
                <span key={skill.name} className="px-4 py-2 rounded-xl bg-white/5 border border-white/5 text-sm font-medium hover:bg-primary/10 transition-colors">
                  {skill.name}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="md:col-span-3 lg:col-span-4 glass p-10 rounded-[3rem] group"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold">Sales</h3>
            </div>
            <div className="space-y-4">
              {skillCategories[3].skills.map((skill) => (
                <div key={skill.name} className="flex items-center gap-4">
                  <div className="flex-1 h-1 bg-white/5 rounded-full">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      className="h-full bg-primary rounded-full"
                    />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground">{skill.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Currently Learning Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="md:col-span-6 lg:col-span-4 glass p-10 rounded-[3rem] relative overflow-hidden group flex flex-col justify-center"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <BookOpen className="w-24 h-24" />
            </div>
            <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Currently Exploring
            </h3>
            <div className="space-y-3">
              {currentlyLearning.map((item) => (
                <div 
                  key={item}
                  className="flex items-center gap-3 text-sm text-muted-foreground"
                >
                  <div className="w-1 h-1 rounded-full bg-primary/50" />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
