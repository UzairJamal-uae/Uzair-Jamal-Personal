import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, ExternalLink, Github, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import p1 from "../assets/p1.png";
import p2 from "../assets/p2.png";
import p3 from "../assets/p3.png";
import p4 from "../assets/p4.png";

const projects = [
  {
    id: "BF101 LLC",
    title: "BF101 LLC",
    description: "A centralized operating system for logistics and supply chain management, optimizing fleet tracking and driver dispatching workflows.",
    fullDescription: "BF101 LLC's OS was built to solve the fragmentation in logistics management. By integrating real-time GPS tracking, automated driver dispatching, and a robust billing engine, we reduced operational overhead by 35% for our initial partners. The system handles thousands of concurrent data points and provides a seamless interface for both dispatchers and fleet owners.",
    tags: ["Web", "Logistics", "SaaS"],
    category: "Web",
    image: p1,
    features: ["Real-time Fleet Tracking", "Automated Dispatching Engine", "Dynamic Route Optimization", "Integrated Billing & Invoicing"],
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Google Maps API", "Redis"],
    liveUrl: "https://www.bf101ilog.com/",
  },
  {
    id: "Hamnawa Travels",
    title: "Hamnawa Travels",
    description: "Automated lead generation platform that uses machine learning to identify and qualify International Tourists.",
    fullDescription: "GrowthEngine AI leverages advanced machine learning models to scrape and analyze International Market at scale. It identifies patterns in successful conversions and automatically qualifies leads based on custom business parameters, allowing sales teams to focus only on high-probability opportunities.",
    tags: ["AI", "Sales", "Automation"],
    category: "AI",
    image: p3,
    features: ["Automated Prospect Scraping", "ML-based Lead Scoring", "CRM Integration (HubSpot/Salesforce)", "Automated Email Sequences"],
    tech: ["Python", "OpenAI API", "React", "FastAPI", "MongoDB"],
    liveUrl: "https://hamnawatravel.netlify.app/",
  },
  {
    id: "Dezlee LLC",
    title: "Dezlee LLC",
    description: "High-conversion Freight Brokerage infrastructure designed for 7-figure international company, featuring custom checkout optimizations.",
    fullDescription: "This project focused on re-engineering the standard Website experience for high-volume international Freight Brokers. We implemented custom liquid templates, headless commerce elements for speed, and a multi-region Transport management system that supports global scaling without performance degradation.",
    tags: ["Logistics", "Web", "Shippers"],
    category: "Brokerage",
    image: p4,
    features: ["Multi-Region Storefronts", "Custom Checkout Optimization", "Advanced Inventory Sync", "High-Performance Liquid Templates"],
    tech: ["Laravel", "JavaScript", "Meta Ads API", "Google Analytics 4"],
    liveUrl: "https://dezlee.us/",
  },
  {
    id: "MKM Vault",
    title: "MKM Vault",
    description: "Automated lead generation platform that uses machine learning to identify and qualify high-intent B2B prospects.",
    fullDescription: "Dispatch Flow Pro is a specialized communication tool designed for the fast-paced US trucking industry. It centralizes driver communications, load boards, and document management into a single, real-time dashboard, significantly reducing the friction between dispatchers and drivers.",
    tags: ["Sales", "Logistics", "Website"],
    category: "Sales",
    image: p2,
    features: ["Real-time Driver Chat", "Load Board Integration", "Automated Document Scanning", "Performance Analytics Dashboard"],
    tech: ["React Native", "Firebase", "Node.js", "Twilio API"],
    liveUrl: "https://mkmvault.com/",
  }
];

export default function ProjectDetails() {
  const { id } = useParams();
  const project = projects.find(p => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Project Not Found</h2>
          <Link to="/projects" className="text-primary hover:underline">Back to Projects</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24">
      <div className="container px-4 mx-auto">
        <Link 
          to="/projects" 
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-12 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Projects
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex flex-wrap gap-3 mb-6">
              {project.tags.map(tag => (
                <Badge key={tag} variant="secondary" className="bg-primary/10 border-primary/20 text-primary text-[10px] uppercase tracking-widest px-3 py-1">
                  {tag}
                </Badge>
              ))}
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-8 tracking-tighter leading-tight">
              {project.title}
            </h1>
            <p className="text-xl text-muted-foreground font-light leading-relaxed mb-10">
              {project.fullDescription}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div>
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  Key Features
                </h3>
                <ul className="space-y-3">
                  {project.features.map(feature => (
                    <li key={feature} className="text-muted-foreground font-light text-sm flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-primary/50" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map(t => (
                    <span key={t} className="px-3 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-mono">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-6">
              <a 
                href={project.liveUrl}
                target="_blank" 
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-full bg-white text-black font-bold flex items-center gap-3 hover:scale-105 transition-transform"
              >
                Live Demo <ExternalLink className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-full border border-white/10 flex items-center gap-3 hover:bg-white/5 transition-colors"
              >
                View Source <Github className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass p-2 rounded-[3rem] overflow-hidden"
          >
            <img 
              src={project.image} 
              alt={project.title}
              className="w-full h-full object-cover rounded-[2.5rem]"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
