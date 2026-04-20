import { motion } from "motion/react";
import { Mail, Phone, Send, Linkedin, Instagram, Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";
import img3 from "../assets/img3.png"

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-black/50 overflow-hidden">
      <div className="container px-4 mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto glass rounded-[40px] overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div
  className="relative p-12 lg:p-20 flex flex-col justify-between text-primary-foreground bg-cover bg-center"
  style={{ backgroundImage: `url(${img3})` }}
>
              <div>
                <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tighter">
                  Let's scale <br /> together.
                </h2>
                <p className="text-primary-foreground/80 text-lg font-light mb-12 max-w-md">
                  Whether you're looking to build a new system or optimize an existing one, 
                  I'm ready to help you operate smarter.
                </p>
              </div>

              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest opacity-60">Email</p>
                    <a href="mailto:uzairjamal.dev@gmail.com" className="text-lg font-medium hover:underline">uzairjamal.dev@gmail.com</a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest opacity-60">Phone</p>
                    <a href="tel:03291470725" className="text-lg font-medium hover:underline">0329-1470725</a>
                  </div>
                </div>

                <div className="pt-8 border-t border-white/10">
                  <p className="text-xs uppercase tracking-[0.2em] opacity-60 mb-6">Connect with me</p>
                  <div className="flex gap-6">
                    <a href="#" className="hover:scale-110 transition-transform"><Linkedin className="w-6 h-6" /></a>
                    <a href="#" className="hover:scale-110 transition-transform"><Instagram className="w-6 h-6" /></a>
                    <a href="#" className="hover:scale-110 transition-transform"><Facebook className="w-6 h-6" /></a>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-12 lg:p-20">
              <form 
                className="space-y-8"
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Message sent successfully! Uzair will get back to you within 24 hours.");
                  (e.target as HTMLFormElement).reset();
                }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Name</label>
                    <input 
                      type="text" 
                      required
                      className="w-full bg-transparent border-b border-white/10 py-3 focus:border-primary outline-none transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Email</label>
                    <input 
                      type="email" 
                      required
                      className="w-full bg-transparent border-b border-white/10 py-3 focus:border-primary outline-none transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Message</label>
                  <textarea 
                    rows={4}
                    required
                    className="w-full bg-transparent border-b border-white/10 py-3 focus:border-primary outline-none transition-colors resize-none"
                    placeholder="Tell me about your business goals..."
                  />
                </div>
                <div className="flex flex-col gap-6">
                  <Button className="w-full h-14 rounded-full text-base font-medium group">
                    Send Message
                    <Send className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </Button>
                  <p className="text-center text-sm text-muted-foreground font-light">
                    I usually respond within 24 hours.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
