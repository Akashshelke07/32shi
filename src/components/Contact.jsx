import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-slate-50 relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white rounded-full blur-[120px]" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-serif font-bold text-slate-900 mb-6"
          >
            Initiate <span className="text-slate-400 italic">Dialogue</span>
          </motion.h2>
          <p className="text-slate-500 text-lg">
            Secure your slot in the future of dentistry.
          </p>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0, y: 40 },
            show: { 
              opacity: 1, 
              y: 0,
              transition: { staggerChildren: 0.1, delayChildren: 0.2 }
            }
          }}
          className="bg-white/60 backdrop-blur-xl rounded-[3rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-white/60 p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-12">
            
            <div className="space-y-8">
              <motion.div variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0 } }}>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Identify</label>
                <input type="text" placeholder="Full Name" className="w-full bg-slate-50 border-none rounded-xl px-6 py-4 text-slate-900 placeholder-slate-300 focus:ring-2 focus:ring-slate-200 transition-all font-serif" />
              </motion.div>
              <motion.div variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0 } }}>
                 <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Connect</label>
                 <input type="email" placeholder="Email Address" className="w-full bg-slate-50 border-none rounded-xl px-6 py-4 text-slate-900 placeholder-slate-300 focus:ring-2 focus:ring-slate-200 transition-all font-serif" />
              </motion.div>
              <motion.button 
                variants={{ hidden: { opacity: 0, scale: 0.9 }, show: { opacity: 1, scale: 1 } }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all group"
              >
                Transmit Request <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>

            <div className="flex flex-col justify-between">
              <div className="space-y-6">
                 {[
                  { icon: Phone, title: "Voice", content: "+91 888 777 6666" },
                  { icon: Mail, title: "Digital", content: "care@32shi.com" },
                  { icon: MapPin, title: "Locate", content: "First Floor, Indrayani Park, Gaikwad Vasti, Pune, Pimprichi, Opposite Namrata Vihar Society, Moshi, Alandi-412105, Maharashtra" }
                 ].map((item, i) => {
                   const Icon = item.icon;
                   return (
                     <motion.div 
                        key={i} 
                        variants={{ hidden: { opacity: 0, x: 20 }, show: { opacity: 1, x: 0 } }}
                        className="flex items-start gap-4 group"
                     >
                       <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-slate-400 group-hover:text-slate-900 transition-colors shrink-0 mt-1">
                         <Icon className="w-5 h-5" />
                       </div>
                       <div>
                         <p className="text-sm font-bold text-slate-900 mb-1">{item.title}</p>
                         <p className="text-slate-500 font-serif leading-relaxed max-w-xs">{item.content}</p>
                       </div>
                     </motion.div>
                   )
                 })}
              </div>

              <motion.div 
                variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
                className="bg-gradient-to-br from-slate-100 to-white p-6 rounded-2xl mt-8"
              >
                <p className="text-slate-400 text-xs uppercase tracking-widest mb-2">Availability</p>
                <div className="mb-3">
                  <p className="text-slate-900 font-bold">Mon - Sat</p>
                  <p className="text-slate-500 text-sm">10:00 AM - 02:00 PM</p>
                  <p className="text-slate-500 text-sm">04:00 PM - 09:00 PM</p>
                </div>
                <div>
                  <p className="text-slate-900 font-bold text-sm text-slate-400">Sunday</p>
                  <p className="text-slate-500 text-sm italic">Closed</p>
                </div>
              </motion.div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
