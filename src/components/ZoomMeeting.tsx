import { motion } from "motion/react";
import { Coffee, Video, Calendar, ArrowRight } from "lucide-react";

export default function ZoomMeeting() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className="glass rounded-[4rem] p-12 lg:p-24 relative overflow-hidden border-primary/20">
          {/* Background Decorative Elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-[100px] -mr-48 -mt-48" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 blur-[100px] -ml-48 -mb-48" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 text-xs font-bold tracking-widest uppercase border rounded-full border-primary/20 bg-primary/5 text-primary">
                <Coffee className="w-4 h-4" />
                Virtual Coffee
              </div>
              <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tighter leading-tight">
                Have a <span className="text-gradient">Coffee with Me</span> on Zoom.
              </h2>
              <p className="text-xl text-muted-foreground font-light leading-relaxed mb-10">
                Let's discuss your business objectives, identify bottlenecks, and explore how we can boost your operations through strategic technical engineering.
              </p>
              
              <div className="space-y-6 mb-12">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                    <Video className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-muted-foreground font-light">30-Minute Strategy Session</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                    <Calendar className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-muted-foreground font-light">Flexible Scheduling via Calendly</span>
                </div>
              </div>

              <a 
                href="https://calendly.com/uzairjamal-dev/30min" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-10 py-5 rounded-full bg-white text-black font-bold hover:scale-105 transition-transform shadow-2xl"
              >
                Book Your Meeting <ArrowRight className="w-5 h-5" />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-video rounded-[3rem] overflow-hidden glass p-2">
                <img 
                  src="https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?q=80&w=1974&auto=format&fit=crop" 
                  alt="Zoom Meeting" 
                  className="w-full h-full object-cover rounded-[2.5rem]"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Floating Element */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-10 -right-10 glass p-8 rounded-3xl hidden md:block"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Status</p>
                    <p className="font-bold">Available Today</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
