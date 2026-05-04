import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-40 px-4">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           className="glass p-12 md:p-20 rounded-[48px] max-w-5xl bg-linear-to-br from-white/90 to-[#f5f3ff]/70 border-white/50 shadow-2xl relative overflow-hidden"
        >
          {/* Subtle overlay decorative circle as in theme */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-100/50 blur-3xl rounded-full -z-10" />

          <div className="flex flex-col items-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl lg:text-7xl font-display font-black leading-[1.1] mb-8 text-slate-900 tracking-tight"
            >
              Free Study Materials & <br />
              <span className="gradient-txt">Smart PDF Tools</span> in One Place
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg text-slate-500 mb-12 max-w-2xl leading-relaxed"
            >
              Download notes, assignments, previous year papers and use professional-grade PDF utilities for free. Everything a student needs, simplified.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-6"
            >
              <button className="btn-primary px-10 py-5 text-lg shadow-xl shadow-[#3b82f6]/20">
                Download Notes
              </button>
              <button className="btn-secondary px-10 py-5 text-lg shadow-lg">
                Use Smart Tools
              </button>
            </motion.div>
          </div>

          {/* Featured Badge from design */}
          <motion.div 
            initial={{ opacity: 0, rotate: 12, y: 100 }}
            animate={{ opacity: 1, rotate: -6, y: 0 }}
            className="absolute -bottom-10 -right-10 hidden xl:flex items-center justify-center"
          >
            <div className="w-40 h-40 bg-[#dbeafe] rounded-full relative flex items-center justify-center">
               <span className="text-7xl">🎓</span>
               <div className="glass absolute -bottom-2 right-0 px-4 py-2 text-[10px] uppercase font-black text-[#3b82f6] tracking-widest bg-white/90">
                 Top Rated 2026
               </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
