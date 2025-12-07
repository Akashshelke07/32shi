import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowDown, Play, Star } from 'lucide-react';

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      ref={containerRef} 
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#f8fafc] pt-20"
    >
      
      {/* Dynamic Background Mesh */}
      <div className="absolute inset-0 z-0 opacity-30">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 45, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] rounded-full bg-gradient-to-br from-blue-100 to-purple-100 blur-[80px]" 
        />
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            rotate: [0, -45, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-slate-100 to-blue-50 blur-[60px]" 
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl px-4 sm:px-6 lg:px-8 h-full flex flex-col md:flex-row items-center justify-between gap-12 pointer-events-none">
        
        {/* Text Content - Parallax */}
        <motion.div 
          style={{ y, opacity }} 
          className="flex-1 text-left md:pr-12 pointer-events-auto"
        >
          <motion.div
             initial={{ opacity: 0, x: -50 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 1, ease: "easeOut" }}
             className="inline-flex items-center gap-2 mb-6"
          >
            <div className="w-12 h-[1px] bg-slate-400"></div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-slate-500">Est. 2024</span>
          </motion.div>

          {/* Staggered Heading */}
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold text-slate-900 tracking-tighter leading-[0.9] mb-8 relative">
            <motion.span 
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "backOut" }}
              className="block"
            >
              Pure
            </motion.span>
            <motion.span 
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: "backOut" }}
              className="block italic text-transparent bg-clip-text bg-gradient-to-r from-slate-400 to-slate-600"
            >
              Clarity
            </motion.span>
          </h1>

          <motion.p 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.5, duration: 1 }}
             className="text-lg md:text-xl text-slate-500 max-w-md font-light leading-relaxed mb-10"
          >
            Where precision meets artistry. Experiencing the future of dental aesthetics through a lens of absolute perfection.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex items-center gap-6"
          >
            <button 
              onClick={() => scrollTo('contact')}
              className="px-8 py-4 bg-slate-900 text-white rounded-full font-medium hover:bg-slate-800 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1"
            >
              Book Appointment
            </button>
          </motion.div>
        </motion.div>

        {/* Morphing Portal */}
        <div className="flex-1 w-full relative h-[60vh] md:h-[80vh] flex items-center justify-center pointer-events-auto">
          <motion.div 
            style={{ scale }}
            animate={{ 
              borderRadius: [
                "60% 40% 30% 70% / 60% 30% 70% 40%",
                "30% 60% 70% 40% / 50% 60% 30% 60%",
                "60% 40% 30% 70% / 60% 30% 70% 40%" 
              ]
            }}
            transition={{ 
              duration: 8, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="relative w-full max-w-[600px] h-full max-h-[700px] overflow-hidden shadow-2xl"
          >
            {/* Image */}
            <div className="absolute inset-0 w-full h-full">
               <img 
                 src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1200" 
                 alt="Future Dentistry" 
                 className="w-full h-full object-cover scale-[1.1]"
               />
               <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/10 to-transparent mix-blend-overlay" />
            </div>
          </motion.div>
          
          {/* Floating Particles */}
          {[...Array(3)].map((_, i) => (
             <motion.div
               key={i}
               animate={{
                 y: [0, -40, 0],
                 x: [0, i % 2 === 0 ? 20 : -20, 0],
                 opacity: [0.5, 1, 0.5]
               }}
               transition={{
                 duration: 4 + i,
                 repeat: Infinity,
                 ease: "easeInOut",
                 delay: i * 0.5
               }}
               className="absolute w-4 h-4 bg-white rounded-full blur-[2px] shadow-lg shadow-white/50 z-30"
               style={{
                 top: `${20 + i * 30}%`,
                 left: `${i % 2 === 0 ? '10%' : '90%'}`
               }}
             />
          ))}
        </div>

      </div>
    </section>
  );
}
