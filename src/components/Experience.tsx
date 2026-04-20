import { motion } from "motion/react";
import { Briefcase, GraduationCap, MapPin } from "lucide-react";

const experience = [
  {
    year: "2019 - 2020",
    role: "Automation Specialist",
    company: "YouTube Ecosystem",
    description: "Started journey at age 15. Mastered YouTube automation, content strategy, and animation projects."
  },
  {
    year: "2020 - 2021",
    role: "Freelance Web Developer & Designer",
    company: "Global Clients",
    description: "Delivered full-stack web solutions (Next.js) and high-end motion graphics using Adobe Creative Suite for international brands."
  },
  {
    year: "2021 - 2023",
    role: "Team Manager",
    company: "MR Binzo Group (Amazon FBA)",
    description: "Promoted to Team Manager within 4 months. I handled operational workflows & team productivity for a leading Amazon group."
  },
  {
    year: "2022 - 2024",
    role: "E-commerce Founder",
    company: "Self-Employed",
    description: " As a Part-Time, I Built and scaled multiple 3 stores using Meta & Google Ads. Recruited & managed a dedicated team for fulfillment and marketing."
  },
  {
    year: "2024 - 2025",
    role: "Sales Executive",
    company: "Gold Track Logistics",
    description: "Executed high-volume sales in the US trucking industry, mastering negotiation and client acquisition over a 21-Months tenure."
  },
  {
    year: "2025 - Present",
    role: "Senior SDR & Team Lead",
    company: "Devrify",
    description: "Leading sales development operations for an international IT solutions company, optimizing lead generation and team performance."
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className="max-w-4xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-5xl font-bold mb-16 tracking-tight text-center"
          >
            My <span className="text-muted-foreground">Journey</span>
          </motion.h2>

          <div className="relative space-y-12">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[1px] bg-white/10 -translate-x-1/2 hidden md:block" />

            {experience.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`relative flex flex-col md:flex-row items-center gap-8 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Dot */}
                <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-primary rounded-full -translate-x-1/2 z-10 hidden md:block border-4 border-background" />

                <div className="w-full md:w-1/2">
                  <div className={`glass p-8 rounded-3xl ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                    <span className="text-primary font-mono text-sm mb-2 block">{item.year}</span>
                    <h3 className="text-xl font-bold mb-1">{item.role}</h3>
                    <div className={`flex items-center gap-2 text-muted-foreground mb-4 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                      <Briefcase className="w-4 h-4" />
                      <span className="text-sm">{item.company}</span>
                    </div>
                    <p className="text-muted-foreground font-light leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
                <div className="hidden md:block w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
