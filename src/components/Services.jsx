import React from 'react';
import { motion } from 'framer-motion';
import { 
  Clock, Stethoscope, Users, Award, Wrench, 
  FlaskConical, Home, UserCheck, Smile, Microscope 
} from 'lucide-react';

const services = [
  { icon: Clock, title: '24/7 Access', description: 'Immediate response protocols.' },
  { icon: Stethoscope, title: 'Ortho-Precision', description: 'Aligners by design.' },
  { icon: Users, title: 'Periodontics', description: 'Gum health perfected.' },
  { icon: Wrench, title: 'Titanium Implants', description: 'Forever rooted.' },
  { icon: FlaskConical, title: 'Rapid Labs', description: 'Same-day completion.' },
  { icon: Home, title: 'Drone Delivery', description: 'Care to your door.' },
  { icon: Smile, title: 'Aesthetic Design', description: 'Smile architecture.' },
  { icon: Microscope, title: 'Nano-Surgery', description: 'Micro-invasive.' }
];

export default function Services() {
  return (
    <section id="services" className="py-32 bg-slate-50 relative overflow-hidden">
      
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white rounded-full blur-[100px] mix-blend-overlay" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-50/50 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6"
          >
            Clinical <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-400 to-slate-600">Perfection</span>
          </motion.h2>
          <motion.p 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             className="text-slate-500 max-w-xl mx-auto text-lg"
          >
            Advanced treatments delivered with pristine accuracy.
          </motion.p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={{
             hidden: { opacity: 0 },
             show: {
               opacity: 1,
               transition: {
                 staggerChildren: 0.1
               }
             }
          }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div 
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  show: { opacity: 1, y: 0 }
                }}
                whileHover={{ y: -15, scale: 1.02 }}
                className="group relative h-64 bg-white rounded-[2rem] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_60px_-10px_rgba(0,0,0,0.1)] transition-all duration-500 overflow-hidden border border-white/50"
              >
                {/* Glossy Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/80 via-transparent to-slate-50/50 z-10 pointer-events-none" />
                
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 z-20">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-slate-50 to-white shadow-inner flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 border border-white">
                    <Icon className="w-8 h-8 text-slate-400 group-hover:text-slate-800 transition-colors" />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-slate-900 mb-2">{service.title}</h3>
                  <p className="text-slate-400 text-sm text-center">{service.description}</p>
                </div>

                {/* Hover Glow */}
                <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-blue-50/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
