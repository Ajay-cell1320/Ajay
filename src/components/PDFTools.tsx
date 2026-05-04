import { 
  Combine, 
  Scissors, 
  FileDown, 
  Image as ImageIcon, 
  FileImage, 
  Unlock, 
  Hash,
  ArrowRight
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import PDFMergeModal from "./PDFMergeModal";

const tools = [
  { 
    id: "merge", 
    title: "Merge PDF", 
    desc: "Combine multiple PDFs into one file quickly.", 
    icon: <Combine className="w-5 h-5 text-red-500" />,
    bg: "bg-red-100/80"
  },
  { 
    id: "split", 
    title: "Split PDF", 
    desc: "Extract specific pages from your PDF file.", 
    icon: <Scissors className="w-5 h-5 text-green-500" />,
    bg: "bg-green-100/80"
  },
  { 
    id: "compress", 
    title: "Compress PDF", 
    desc: "Reduce file size while keeping high quality.", 
    icon: <FileDown className="w-5 h-5 text-orange-500" />,
    bg: "bg-orange-100/80"
  },
  { 
    id: "jpg-to-pdf", 
    title: "JPG to PDF", 
    desc: "Convert your images into professional PDFs.", 
    icon: <ImageIcon className="w-5 h-5 text-blue-500" />,
    bg: "bg-blue-100/80"
  },
];

export default function PDFTools() {
  const [isMergeModalOpen, setIsMergeModalOpen] = useState(false);

  const handleToolClick = (toolId: string) => {
    if (toolId === "merge") {
      setIsMergeModalOpen(true);
    } else {
      alert("This tool will be available soon!");
    }
  };

  return (
    <section id="tools" className="max-w-7xl mx-auto px-4 py-20">
      <div className="flex items-center justify-between mb-10">
        <h2 className="text-2xl font-display font-black tracking-tight text-slate-800">
          Smart PDF <span className="gradient-txt">Utilities</span>
        </h2>
        <button className="text-sm font-bold text-[#3b82f6] hover:underline flex items-center gap-2">
          View All Tools <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {tools.map((tool, i) => (
          <motion.div
            key={tool.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            onClick={() => handleToolClick(tool.id)}
            className="glass p-6 group cursor-pointer card-hover flex flex-col items-center text-center gap-4 border-white/40"
          >
            <div className={`w-12 h-12 rounded-xl ${tool.bg} flex items-center justify-center transition-transform group-hover:scale-110 shadow-sm`}>
              {tool.icon}
            </div>
            <h3 className="text-sm font-black text-slate-800">{tool.title}</h3>
            <p className="text-xs text-slate-500 leading-relaxed md:px-4">
              {tool.desc}
            </p>
          </motion.div>
        ))}
      </div>

      <PDFMergeModal 
        isOpen={isMergeModalOpen} 
        onClose={() => setIsMergeModalOpen(false)} 
      />
    </section>
  );
}
