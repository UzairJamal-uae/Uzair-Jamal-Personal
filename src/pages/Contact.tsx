import { motion } from "motion/react";
import Contact from "@/components/Contact";
import { MapPin, Phone, Mail } from "lucide-react";

export default function ContactPage() {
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
            Let's <span className="text-gradient">Connect</span>.
          </h1>
          <p className="text-xl text-muted-foreground font-light leading-relaxed">
            Ready to scale your operations? Reach out for inquiries, collaborations, or just a technical chat.
          </p>
        </motion.div>
      </div>

      <Contact />

      <section className="py-24 bg-black/30 overflow-hidden">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1 space-y-8">
              {[
                { icon: MapPin, title: "Office Location", content: "Jhang Sadar, Punjab,\nPakistan" },
                { icon: Phone, title: "Direct Line", content: "0329-1470725" },
                { icon: Mail, title: "Official Email", content: "uzairjamal.dev@gmail.com" }
              ].map((item, idx) => (
                <motion.div 
                  key={item.title}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.8 }}
                  className="glass p-8 rounded-[2.5rem]"
                >
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                    <item.icon className="w-5 h-5 text-primary" />
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground font-light leading-relaxed whitespace-pre-line">
                    {item.content}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="lg:col-span-2"
            >
              <div className="w-full h-[500px] rounded-[3rem] overflow-hidden glass p-2">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d54515.86474136614!2d72.29237583363364!3d31.27211104871927!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39237739502758ef%3A0x6b472f6b86603a1d!2sJhang%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1712821234567!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-[2.5rem]"
                ></iframe>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
