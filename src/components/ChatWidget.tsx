import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageCircle, X, Mail, Phone as WhatsApp } from "lucide-react";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);

  const contactOptions = [
    {
      name: "WhatsApp",
      icon: WhatsApp,
      href: "https://wa.me/923291470725",
      color: "bg-[#25D366]",
      label: "Chat on WhatsApp"
    },
    {
      name: "Email",
      icon: Mail,
      href: "mailto:uzairjamal.dev@gmail.com",
      color: "bg-primary",
      label: "Send an Email"
    }
  ];

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Blurred Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-md z-[-1]"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20, x: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20, x: 20 }}
              className="absolute bottom-20 right-0 w-[320px] glass rounded-[2.5rem] overflow-hidden shadow-2xl border-white/10"
            >
              <div className="p-8 bg-primary text-white">
                <h3 className="text-xl font-bold mb-2">Let's Talk</h3>
                <p className="text-sm text-white/80 font-light">Choose your preferred way to connect. I usually respond within 24 hours.</p>
              </div>
              
              <div className="p-6 space-y-4">
                {contactOptions.map((option, index) => (
                  <motion.a
                    key={option.name}
                    href={option.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-4 p-4 rounded-2xl hover:bg-white/5 transition-colors group border border-white/5"
                  >
                    <div className={`w-12 h-12 rounded-xl ${option.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}>
                      <option.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold text-sm">{option.name}</p>
                      <p className="text-xs text-muted-foreground">{option.label}</p>
                    </div>
                  </motion.a>
                ))}
              </div>

              <div className="p-4 bg-white/5 border-t border-white/5 text-center">
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Available Mon - Sat</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-500 hover:scale-110 ${
          isOpen ? "bg-white text-black rotate-90" : "bg-primary text-white"
        }`}
      >
        {isOpen ? <X className="w-8 h-8" /> : <MessageCircle className="w-8 h-8" />}
      </button>
    </div>
  );
}
