import { useState } from "react";
import { X, Upload, FileText, Check, Loader2, AlertCircle, Download } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function PDFMergeModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [files, setFiles] = useState<File[]>([]);
  const [status, setStatus] = useState<"idle" | "uploading" | "success" | "error">("idle");
  const [mergedBlobUrl, setMergedBlobUrl] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(prev => [...prev, ...Array.from(e.target.files!)]);
    }
  };

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  const handleMerge = async () => {
    if (files.length < 2) return;
    
    setStatus("uploading");
    const formData = new FormData();
    files.forEach(file => formData.append("pdfs", file));

    try {
      const response = await fetch("/api/pdf/merge", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Failed to merge");

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      setMergedBlobUrl(url);
      setStatus("success");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="glass w-full max-w-2xl rounded-[40px] overflow-hidden relative z-10 p-8"
          >
            <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="text-2xl font-display font-black">Merge PDFs</h3>
                <p className="text-slate-500 text-sm">Select two or more files to combine.</p>
              </div>
              <button 
                onClick={onClose}
                className="p-3 bg-slate-100 dark:bg-slate-800 rounded-2xl hover:bg-slate-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {status === "idle" && (
              <div className="space-y-6">
                <label className="group block cursor-pointer">
                  <div className="border-4 border-dashed border-slate-100 dark:border-slate-800 rounded-[32px] p-12 text-center transition-all group-hover:border-primary/30 group-hover:bg-primary/5">
                    <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-4 text-slate-400 group-hover:text-primary transition-colors">
                      <Upload className="w-8 h-8" />
                    </div>
                    <p className="font-bold mb-1">Click to upload PDFs</p>
                    <p className="text-sm text-slate-400">or drag and drop files here</p>
                    <input 
                      type="file" 
                      multiple 
                      accept=".pdf" 
                      className="hidden" 
                      onChange={handleFileChange}
                    />
                  </div>
                </label>

                {files.length > 0 && (
                  <div className="space-y-3 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                    {files.map((file, i) => (
                      <div key={i} className="flex items-center justify-between p-4 bg-white/50 dark:bg-slate-800/50 rounded-2xl border border-white/20">
                        <div className="flex items-center gap-3">
                          <FileText className="w-5 h-5 text-primary" />
                          <span className="text-sm font-medium truncate max-w-[200px]">{file.name}</span>
                        </div>
                        <button onClick={() => removeFile(i)} className="text-slate-400 hover:text-red-500 transition-colors">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <button
                  disabled={files.length < 2}
                  onClick={handleMerge}
                  className="w-full gradient-btn py-4 rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed shadow-xl shadow-primary/20"
                >
                  Merge {files.length} Files
                </button>
              </div>
            )}

            {status === "uploading" && (
              <div className="py-20 text-center">
                <Loader2 className="w-16 h-16 text-primary animate-spin mx-auto mb-6" />
                <h4 className="text-xl font-bold">Merging your PDFs...</h4>
                <p className="text-slate-500">This will only take a moment.</p>
              </div>
            )}

            {status === "success" && (
              <div className="py-12 text-center">
                <div className="w-20 h-20 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check className="w-10 h-10" />
                </div>
                <h4 className="text-2xl font-bold mb-2">Ready to Download!</h4>
                <p className="text-slate-500 mb-8">Your merged PDF is ready. Click the button below.</p>
                <a
                  href={mergedBlobUrl!}
                  download="merged_studyhub.pdf"
                  className="inline-flex items-center gap-3 bg-green-500 text-white px-10 py-4 rounded-2xl font-bold shadow-xl shadow-green-500/20 hover:scale-105 transition-transform"
                >
                  Download Merged PDF
                  <Download className="w-5 h-5" />
                </a>
              </div>
            )}

            {status === "error" && (
              <div className="py-12 text-center text-red-500">
                <AlertCircle className="w-16 h-16 mx-auto mb-6" />
                <h4 className="text-xl font-bold mb-2">Oops! Something went wrong</h4>
                <p className="opacity-80 mb-8">We couldn't merge your files. Please try again.</p>
                <button onClick={() => setStatus("idle")} className="font-bold hover:underline">
                  Go Back & Try Again
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
