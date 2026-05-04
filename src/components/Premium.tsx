import { motion } from "motion/react";
import { Crown, Check, Zap, Shield, Sparkles } from "lucide-react";

export default function Premium() {
  return (
    <section id="premium" className="py-24 px-4">
      <div className="max-w-7xl mx-auto glass p-12 rounded-[48px] bg-gradient-to-br from-indigo-600 to-purple-700 text-white relative overflow-hidden shadow-2xl shadow-indigo-500/20">
        {/* Abstract Background Design */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/20 blur-[80px] rounded-full translate-y-1/2 -translate-x-1/2" />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-md mb-6 border border-white/20">
              <Crown className="w-4 h-4 text-yellow-400" />
              <span className="text-sm font-bold uppercase tracking-wider">Premium Access</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-black leading-tight mb-6">
              Unlock Exclusive <br /> Assignments & Templates
            </h2>
            <p className="text-indigo-100 text-lg mb-10 leading-relaxed max-w-lg">
              Get access to premium teaching practice files, detailed assignments, and exclusive exam predictable papers.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {[
                "Priority Download Speed",
                "Ad-Free Experience",
                "Exclusive Checklists",
                "Premium Support",
                "Custom Templates",
                "Exam Predictors"
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-400/20 flex items-center justify-center">
                    <Check className="w-4 h-4 text-green-400" />
                  </div>
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>

            <button className="bg-white text-indigo-600 px-10 py-4 rounded-2xl font-black text-lg hover:bg-indigo-50 transition-all shadow-xl shadow-black/20 flex items-center gap-3">
              Upgrade Now
              <Zap className="w-5 h-5 fill-indigo-600" />
            </button>
          </div>

          <div className="hidden lg:grid grid-cols-2 gap-4">
            <motion.div 
              whileHover={{ y: -10 }}
              className="p-8 rounded-[32px] bg-white/10 backdrop-blur-xl border border-white/20"
            >
              <Shield className="w-10 h-10 mb-4 text-indigo-200" />
              <h4 className="font-bold text-xl mb-2">Secure Cloud</h4>
              <p className="text-sm text-indigo-100 opacity-80">Your files are always safe and accessible from any device.</p>
            </motion.div>
            <motion.div 
              whileHover={{ y: -10 }}
              className="p-8 rounded-[32px] bg-white/10 backdrop-blur-xl border border-white/20 mt-8"
            >
              <Sparkles className="w-10 h-10 mb-4 text-indigo-200" />
              <h4 className="font-bold text-xl mb-2">Smart Tools</h4>
              <p className="text-sm text-indigo-100 opacity-80">Get early access to our upcoming AI study assistants.</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
