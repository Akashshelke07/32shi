import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          <div className="relative">
            {/* Background Blob */}
            <div className="absolute top-10 left-10 w-full h-full bg-slate-100 rounded-[3rem] transform rotate-3 -z-10" />
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              whileHover={{ scale: 1.02 }}
              viewport={{ once: true }}
              className="relative rounded-[3rem] overflow-hidden shadow-2xl shadow-slate-200 transition-all duration-500"
            >
              <img 
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1000&h=1200&fit=crop" 
                alt="Clinic Interior" 
                className="w-full h-full object-cover"
              />
              {/* Internal Glass Card */}
              <div className="absolute bottom-8 right-8 bg-white/70 backdrop-blur-xl p-8 rounded-3xl border border-white/60 shadow-lg max-w-xs">
                <p className="font-serif font-bold text-3xl text-slate-900 mb-1">2050</p>
                <p className="text-xs text-slate-500 uppercase tracking-widest">Vision Realized</p>
              </div>
            </motion.div>
          </div>

          <div>
            <motion.div
               initial={{ opacity: 0, x: 50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-7xl font-serif font-bold text-slate-900 mb-8 leading-tight">
                Beyond <br />
                <span className="text-slate-300 italic">Dentistry</span>
              </h2>
              
              <div className="space-y-6 text-lg text-slate-500 font-light leading-relaxed">
                <p>
                  We are not just a clinic; we are a sanctuary of precision. 
                  Every procedure is calculated, every instrument is state-of-the-art.
                </p>
                <p>
                  Our philosophy is simple: Eliminate variables. 
                  Deliver the perfect outcome, every single time.
                </p>
              </div>

              <div className="mt-12 flex gap-12">
                <div>
                  <p className="text-4xl font-bold text-slate-900">0.01<span className="text-lg text-slate-400 ml-1">mm</span></p>
                  <p className="text-sm text-slate-400 mt-2">Accuracy</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-slate-900">∞<span className="text-lg text-slate-400 ml-1">Life</span></p>
                  <p className="text-sm text-slate-400 mt-2">Warranty</p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
