import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, Github, ArrowUpRight, Filter } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import p1 from "../assets/p1.png";
import p2 from "../assets/p2.png";
import p3 from "../assets/p3.png";
import p4 from "../assets/p4.png";

const projects = [
  {
    id: "BF101 LLC",
    title: "BF 101 LLC",
    description: "A centralized operating system for logistics and supply chain management, optimizing fleet tracking and driver dispatching workflows.",
    tags: ["Web", "Logistics", "SaaS"],
    category: "Web",
    image: p1,
    featured: true,
    demo: "#",
    github: "#"
  },
  {
    id: "Hamnawa Travels",
    title: "Hamnawa Travels",
    description: "Automated lead generation platform that uses machine learning to identify and qualify International Tourists.",
    tags: ["AI", "Sales", "Travel Agency"],
    category: "Web",
    image: p3,
    demo: "#",
    github: "#"
  },
  {
    id: "Dezlee LLC",
    title: "Dezlee LLC",
    description: "High-conversion Freight Brokerage infrastructure designed for 7-figure international company, featuring custom checkout optimizations.",
    tags: ["Logistics", "Web", "Shippers"],
    category: "Brokerage",
    image: p4,
    demo: "#",
    github: "#"
  },
  {
    id: "MKM Vault",
    title: "MKM Vault",
    description: "Custom CRM and communication layer for US trucking operations, reducing dispatch response times by 40%.",
    tags: ["Sales", "Logistics", "CRM"],
    category: "Sales",
    image: p2,
    demo: "#",
    github: "#"
  }
];

const categories = ["All", "Web", "AI", "E-commerce", "Sales"];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  
  const filteredProjects = projects.filter(p => 
    activeCategory === "All" ? true : p.category === activeCategory
  );

  const featuredProject = projects.find(p => p.featured);

  return (
    <section id="projects" className="py-24">
      <div className="container px-4 mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">
            Selected <span className="text-muted-foreground">Systems</span>
          </h2>
          <div className="w-20 h-1 bg-primary mb-12" />
          
          {/* Filter System */}
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center gap-2 mr-4 text-muted-foreground">
              <Filter className="w-4 h-4" />
              <span className="text-sm font-medium">Filter by:</span>
            </div>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat 
                    ? "bg-primary text-white shadow-lg shadow-primary/20" 
                    : "bg-white/5 text-muted-foreground hover:bg-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Featured Project Spotlight */}
        {activeCategory === "All" && featuredProject && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 50 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="mb-20"
          >
            <div className="glass rounded-[3rem] overflow-hidden grid grid-cols-1 lg:grid-cols-2 gap-0">
              <div className="relative aspect-video lg:aspect-auto overflow-hidden">
                <img
                  src={p1}
                  alt={featuredProject.title}
                  className="object-cover w-full h-full"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6">
                  <Badge className="bg-primary text-white px-4 py-1.5 text-xs uppercase tracking-widest">
                    Featured Project
                  </Badge>
                </div>
              </div>
              <div className="p-10 lg:p-16 flex flex-col justify-center">
                <div className="flex flex-wrap gap-3 mb-6">
                  {featuredProject.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-mono text-primary uppercase tracking-widest">
                      #{tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                  {featuredProject.title}
                </h3>
                <p className="text-muted-foreground text-lg font-light leading-relaxed mb-10">
                  {featuredProject.description}
                </p>
                <div className="flex flex-wrap gap-6">
                  <Link to={`/projects/${featuredProject.id}`}>
                    <button className="px-8 py-4 rounded-full bg-white text-black font-bold flex items-center gap-3 hover:scale-105 transition-transform">
                      View Case Study <ArrowUpRight className="w-5 h-5" />
                    </button>
                  </Link>
                  <div className="flex gap-4">
                    <button className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
                      <Github className="w-6 h-6" />
                    </button>
                    <a href="https://www.bf101ilog.com/" target="_blank"><button className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
                      <ExternalLink className="w-6 h-6" />
                    </button></a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Project Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <AnimatePresence mode="popLayout">
            {filteredProjects.filter(p => activeCategory !== "All" || !p.featured).map((project, index) => (
              <motion.div
                layout
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative"
              >
                <Link to={`/projects/${project.id}`}>
                  <div className="relative aspect-16/10 overflow-hidden rounded-[2.5rem] mb-8 glass p-2">
                    <div className="w-full h-full overflow-hidden rounded-[2rem] relative">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="object-cover w-full h-full transition-transform duration-1000 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-6 backdrop-blur-[2px]">
                        <div className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-transform shadow-xl">
                          <ArrowUpRight className="w-6 h-6" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
                
                <div className="flex flex-wrap gap-3 mb-6">
                  {project.tags.map(tag => (
                    <Badge key={tag} variant="secondary" className="bg-primary/10 border-primary/20 text-primary text-[10px] uppercase tracking-widest px-3 py-1">
                      {tag}
                    </Badge>
                  ))}
                </div>
                
                <Link to={`/projects/${project.id}`}>
                  <h3 className="text-3xl font-bold mb-4 group-hover:text-primary transition-colors tracking-tight">
                    {project.title}
                  </h3>
                </Link>
                <p className="text-muted-foreground text-lg font-light leading-relaxed max-w-lg">
                  {project.description}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
