import { FileText, Download, Eye, Star } from "lucide-react";
import { motion } from "motion/react";

interface NoteCardProps {
  title: string;
  category: string;
  downloads: string;
  rating: number;
  previewUrl?: string;
}

export default function NoteCard({ title, category, downloads, rating, previewUrl }: NoteCardProps) {
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className="glass p-4 rounded-2xl flex gap-4 items-center border-white/40 group cursor-pointer"
    >
      <div className="w-16 h-20 bg-slate-200 dark:bg-slate-800 rounded-lg flex-shrink-0 flex items-center justify-center overflow-hidden">
        {previewUrl ? (
          <img src={previewUrl} alt={title} className="w-full h-full object-cover" />
        ) : (
          <FileText className="w-6 h-6 text-slate-400" />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <h3 className="font-bold text-sm text-slate-800 dark:text-white truncate mb-1">
          {title}
        </h3>
        <p className="text-[11px] text-slate-500 mb-2 font-medium">
          {category} • {downloads} Downloads
        </p>
        <div className="flex items-center justify-between">
           <div className="flex items-center gap-0.5">
             <Star className="w-2.5 h-2.5 fill-yellow-400 text-yellow-400" />
             <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400">{rating}</span>
           </div>
           <button className="px-3 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-black text-slate-600 dark:text-slate-300 hover:bg-primary transition-all">
             DOWNLOAD
           </button>
        </div>
      </div>
    </motion.div>
  );
}
