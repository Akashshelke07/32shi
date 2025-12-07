import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <>
      <motion.nav 
        initial="hidden"
        animate="visible"
        className="absolute top-0 left-0 right-0 z-50 flex justify-center px-4 pt-6"
      >
        <motion.div 
          variants={{
            hidden: { y: -100, opacity: 0 },
            visible: { 
              y: 0, 
              opacity: 1,
              transition: { 
                duration: 0.8, 
                ease: [0.16, 1, 0.3, 1],
                staggerChildren: 0.1,
                delayChildren: 0.2
              }
            }
          }}
          animate={scrolled ? { width: "90%", maxWidth: "800px", y: -10 } : { width: "100%", maxWidth: "1152px", y: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="flex items-center justify-between px-8 py-4 rounded-full backdrop-blur-xl border border-white/40 bg-white/40 shadow-[0_4px_20px_rgba(255,255,255,0.5)] transition-[padding] duration-500"
        >
          
          {/* Logo */}
          <motion.div 
            variants={{
              hidden: { opacity: 0, x: -20 },
              visible: { opacity: 1, x: 0 }
            }}
            className="flex items-center gap-2 cursor-pointer group" 
            onClick={() => scrollToSection('home')}
          >
            <div className="relative w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-tr from-slate-100 to-white shadow-inner border border-white">
              <Sparkles className="w-5 h-5 text-slate-400 group-hover:text-slate-800 transition-colors" />
            </div>
            <span className="text-xl font-serif font-bold tracking-tight text-slate-800">
              32<span className="text-slate-400">shi</span>
            </span>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-2">
            {['Home', 'Services', 'About', 'Contact'].map((item) => (
              <motion.button 
                key={item}
                variants={{
                  hidden: { opacity: 0, y: -10 },
                  visible: { opacity: 1, y: 0 }
                }}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="px-5 py-2.5 rounded-full text-sm font-medium text-slate-500 hover:text-slate-900 hover:bg-white/60 transition-all duration-300 relative group overflow-hidden"
              >
                <span className="relative z-10">{item}</span>
                <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/80 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              </motion.button>
            ))}
            
            <motion.button 
              variants={{
                hidden: { opacity: 0, scale: 0.9 },
                visible: { opacity: 1, scale: 1 }
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('contact')}
              className="ml-4 px-6 py-2.5 rounded-full bg-slate-900 text-white font-medium text-sm shadow-lg shadow-slate-200 hover:shadow-xl hover:shadow-slate-300 transition-all"
            >
              Reserve
            </motion.button>
          </div>

          {/* Mobile Toggle */}
          <motion.button 
            variants={{
              hidden: { opacity: 0, scale: 0.8 },
              visible: { opacity: 1, scale: 1 }
            }}
            className="md:hidden p-2 text-slate-600 hover:bg-white/50 rounded-full transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </motion.button>
        </motion.div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 100% 0%)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-3xl pt-32 px-6 md:hidden flex flex-col items-center justify-center space-y-8"
          >
             {['Home', 'Services', 'About', 'Contact'].map((item, i) => (
                <motion.button 
                  key={item}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 + i * 0.1 }}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-4xl font-serif font-bold text-slate-800 hover:text-slate-400 transition-colors"
                >
                  {item}
                </motion.button>
              ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
