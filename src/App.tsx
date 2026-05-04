import Layout from "./components/Layout";
import Hero from "./components/Hero";
import PDFTools from "./components/PDFTools";
import Premium from "./components/Premium";
import Testimonials from "./components/Testimonials";
import NoteCard from "./components/NoteCard";
import { 
  GraduationCap, 
  Library, 
  FileText, 
  FilePlus, 
  Calendar, 
  Star,
  Search,
  ArrowRight
} from "lucide-react";
import { motion } from "motion/react";

const categories = [
  { id: "bed", title: "B.Ed Notes", icon: <GraduationCap />, count: "120+ Files" },
  { id: "ugc", title: "UGC NET", icon: <Library />, count: "85+ Files" },
  { id: "papers", title: "Previous Year", icon: <Calendar />, count: "50+ Papers" },
  { id: "assignments", title: "Assignments", icon: <FileText />, count: "200+ Free" },
  { id: "lessons", title: "Lesson Plans", icon: <FilePlus />, count: "40+ Plans" },
  { id: "practice", title: "Teaching Practice", icon: <Star />, count: "30+ Files" }
];

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AdminDashboard from "./components/AdminDashboard";

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              
              {/* Categories Section */}
              <section id="notes" className="max-w-7xl mx-auto px-4 py-32">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                  <div>
                    <h2 className="text-3xl font-display font-black leading-tight mb-4 tracking-tight text-slate-800">
                      Featured <span className="gradient-txt">Resources</span>
                    </h2>
                    <p className="text-slate-500 max-w-lg text-sm">
                      Most downloaded and highly rated study materials this week.
                    </p>
                  </div>
                  <button className="flex items-center gap-2 text-sm font-black text-[#3b82f6] group">
                    View Full Library
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-6">
                  <NoteCard 
                    title="B.Ed Psychology Complete Handwritten Notes" 
                    category="2024 Edition • PDF (2.4MB)" 
                    downloads="1.2k" 
                    rating={4.8} 
                  />
                  <NoteCard 
                    title="UGC NET Paper 1 Solved (2020-2024)" 
                    category="Exam Prep • PDF (4.1MB)" 
                    downloads="850" 
                    rating={4.9} 
                  />
                  <NoteCard 
                    title="School Management Project File" 
                    category="Assignment • PDF (1.8MB)" 
                    downloads="2.4k" 
                    rating={4.7} 
                  />
                  <NoteCard 
                    title="Innovative Lesson Plans for Middle School" 
                    category="Teaching Aid • PDF (3.2MB)" 
                    downloads="640" 
                    rating={4.6} 
                  />
                </div>
              </section>

              <PDFTools />
              
              {/* Categories Sidebar style integration */}
              <section className="max-w-7xl mx-auto px-4 py-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="md:col-span-1">
                    <div className="glass p-8 border-white/40">
                      <h4 className="text-xs uppercase font-black tracking-widest text-slate-400 mb-6">Categories</h4>
                      <div className="space-y-3">
                        {categories.map((cat) => (
                          <div key={cat.id} className="flex justify-between items-center p-3 rounded-xl hover:bg-[#3b82f6]/5 transition-colors group cursor-pointer">
                            <span className="font-bold text-sm text-slate-700">{cat.title}</span>
                            <span className="text-[10px] font-black text-slate-400 group-hover:text-[#3b82f6]">{cat.count}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="md:col-span-2 space-y-6">
                     <div className="glass p-10 bg-gradient-to-br from-[#0f172a] to-[#334155] border-none text-white overflow-hidden relative">
                        <div className="text-[10px] uppercase font-black tracking-[0.2em] opacity-60 mb-2">Limited Offer</div>
                        <h4 className="text-2xl font-display font-black mb-4">Premium Access</h4>
                        <p className="text-sm opacity-80 mb-8 max-w-sm">Get instant access to verified exam templates, lesson plans and assignments.</p>
                        <button className="px-8 py-3 rounded-xl bg-[#8b5cf6] font-black text-xs uppercase tracking-widest hover:scale-105 transition-transform">
                          Unlock Now
                        </button>
                        <div className="absolute top-0 right-0 p-8 text-8xl opacity-10 rotate-12 -z-0">💎</div>
                     </div>
                     <div className="h-20 bg-slate-100/50 border border-dashed border-slate-300 rounded-xl flex items-center justify-center text-[10px] uppercase font-black tracking-widest text-slate-400">
                       Sponsored Link Area
                     </div>
                  </div>
                </div>
              </section>

              <Testimonials />
            </>
          } />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </Layout>
    </Router>
  );
}
