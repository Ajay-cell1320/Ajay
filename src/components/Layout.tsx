import { useState, useEffect } from "react";
import { Sun, Moon, Search, BookOpen, FileText, Settings, User, Bell, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/src/lib/utils";
import AuthModal from "./AuthModal";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  const navLinks = [
    { title: "Notes", icon: <BookOpen className="w-4 h-4" />, href: "#notes" },
    { title: "PDF Tools", icon: <FileText className="w-4 h-4" />, href: "#tools" },
    { title: "Premium", icon: <Bell className="w-4 h-4" />, href: "#premium" },
    { title: "Blog", icon: <FileText className="w-4 h-4" />, href: "#blog" },
  ];

  return (
    <div className="min-h-screen font-sans relative flex flex-col">
      <div className="bg-mesh"></div>
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-4">
        <div className="max-w-7xl mx-auto h-20 glass flex items-center justify-between px-6">
          <div className="flex items-center gap-10">
            <a href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-[#3b82f6] flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-500/20 transition-transform group-hover:scale-110">
                S
              </div>
              <span className="font-display font-black text-2xl tracking-tighter text-[#1e3a8a] dark:text-white">
                StudyHub <span className="gradient-txt">Pro</span>
              </span>
            </a>
          </div>

          {/* Search bar in header */}
          <div className="hidden lg:flex flex-1 max-w-md mx-8">
            <div className="glass w-full px-5 py-2.5 flex items-center gap-3 rounded-full bg-white/40 border-white/30">
               <Search className="w-4 h-4 text-slate-400" />
               <input 
                type="text" 
                placeholder="Search notes, tools, or papers..." 
                className="bg-transparent border-none outline-none text-sm w-full placeholder:text-slate-400"
               />
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden xl:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.title}
                href={link.href}
                className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-slate-500 hover:text-[#3b82f6] transition-colors"
              >
                {link.title}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2.5 rounded-xl glass hover:bg-white transition-colors"
            >
              {isDarkMode ? <Sun className="w-5 h-5 text-yellow-500" /> : <Moon className="w-5 h-5 text-slate-600" />}
            </button>
            
            <button 
              onClick={() => setIsAuthModalOpen(true)}
              className="btn-primary"
            >
              Sign Up
            </button>

            <button 
              className="md:hidden p-2 glass"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white dark:bg-slate-950 pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.title}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center gap-4 text-xl font-medium"
                >
                  {link.icon}
                  {link.title}
                </a>
              ))}
              <button className="w-full py-4 rounded-2xl bg-primary text-white font-bold mt-4 shadow-lg shadow-primary/20">
                Join Premium
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="pt-24 pb-12">
        {children}
      </main>

      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />

      {/* Footer */}
      <footer className="mt-auto py-8 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-6 h-10 flex items-center justify-between border-t border-slate-200/50 dark:border-slate-800/50">
          <span>© 2026 StudyHub Pro • Empowering Students</span>
          <div className="flex gap-6">
             <a href="#" className="hover:text-primary transition-colors">Privacy</a>
             <a href="#" className="hover:text-primary transition-colors">Terms</a>
             <a href="#" className="hover:text-primary transition-colors">Contact</a>
             <a href="/admin" className="text-primary font-bold hover:underline transition-all">Admin</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
