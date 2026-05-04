import { useState } from "react";
import { 
  Upload, 
  FileText, 
  BarChart3, 
  Users, 
  Download, 
  Plus, 
  Search,
  MoreVertical,
  CheckCircle2,
  Clock,
  Loader2,
  AlertCircle
} from "lucide-react";
import { motion } from "motion/react";
import { 
  ref, 
  uploadBytesResumable, 
  getDownloadURL 
} from "firebase/storage";
import { 
  collection, 
  addDoc, 
  serverTimestamp 
} from "firebase/firestore";
import { auth, db, storage, handleFirestoreError, OperationType } from "@/src/lib/firebase";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<"overview" | "upload" | "manage">("overview");
  const [uploadStatus, setUploadStatus] = useState<"idle" | "uploading" | "success" | "error">("idle");
  const [progress, setProgress] = useState(0);
  
  const [formData, setFormData] = useState({
    title: "",
    category: "B.Ed Notes",
    access: "free",
    description: ""
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile || !auth.currentUser) return;

    setUploadStatus("uploading");
    const storageRef = ref(storage, `notes/${Date.now()}_${selectedFile.name}`);
    const uploadTask = uploadBytesResumable(storageRef, selectedFile);

    uploadTask.on(
      "state_changed",
      (snapshot) => {
        const pct = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setProgress(pct);
      },
      (error) => {
        console.error(error);
        setUploadStatus("error");
      },
      async () => {
        try {
          const downloadUrl = await getDownloadURL(uploadTask.snapshot.ref);
          await addDoc(collection(db, "notes"), {
            ...formData,
            downloadUrl,
            authorId: auth.currentUser!.uid,
            createdAt: serverTimestamp(),
            downloadsCount: 0,
            rating: 5.0,
            fileSize: selectedFile.size
          });
          setUploadStatus("success");
          setFormData({ title: "", category: "B.Ed Notes", access: "free", description: "" });
          setSelectedFile(null);
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, "notes");
          setUploadStatus("error");
        }
      }
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-display font-black tracking-tight mb-2">Admin <span className="text-primary">Dashboard</span></h1>
          <p className="text-slate-500">Manage your study materials and monitor platform activity.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setActiveTab("upload")}
            className="gradient-btn flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Upload New Note
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-8 border-b border-slate-200 dark:border-slate-800 mb-12 overflow-x-auto pb-1">
        {[
          { id: "overview", label: "Overview", icon: <BarChart3 className="w-4 h-4" /> },
          { id: "upload", label: "Upload Center", icon: <Upload className="w-4 h-4" /> },
          { id: "manage", label: "Manage Notes", icon: <FileText className="w-4 h-4" /> }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 pb-4 font-bold text-sm transition-all relative ${activeTab === tab.id ? "text-primary" : "text-slate-400"}`}
          >
            {tab.icon}
            {tab.label}
            {activeTab === tab.id && (
              <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-full" />
            )}
          </button>
        ))}
      </div>

      {activeTab === "overview" && (
        <div className="space-y-12">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: "Total Downloads", val: "12,450", icon: <Download />, color: "text-blue-500 bg-blue-50" },
              { label: "Active Students", val: "3,200", icon: <Users />, color: "text-purple-500 bg-purple-50" },
              { label: "Notes Uploaded", val: "450", icon: <FileText />, color: "text-pink-500 bg-pink-50" },
              { label: "Premium Users", val: "120", icon: <CheckCircle2 />, color: "text-green-500 bg-green-50" }
            ].map((stat, i) => (
              <div key={i} className="glass p-8 rounded-[32px] border-slate-100 dark:border-slate-800">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 ${stat.color}`}>
                  {stat.icon}
                </div>
                <h4 className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">{stat.label}</h4>
                <p className="text-3xl font-display font-black">{stat.val}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 glass rounded-[40px] p-8">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                Recent Uploads
              </h3>
              <div className="space-y-4">
                {[1, 2, 3].map((_, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-white dark:bg-slate-900 flex items-center justify-center shadow-sm">
                        <FileText className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h5 className="font-bold text-sm">Advanced Educational Psychology Vol {i + 1}</h5>
                        <p className="text-xs text-slate-500">Uploaded 2 hours ago • B.Ed Notes</p>
                      </div>
                    </div>
                    <button className="p-2 hover:bg-white dark:hover:bg-slate-800 rounded-lg transition-colors">
                      <MoreVertical className="w-5 h-5 text-slate-400" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="glass rounded-[40px] p-8">
               <h3 className="text-xl font-bold mb-6">Top Categories</h3>
               <div className="space-y-6">
                 {[
                   { label: "B.Ed Notes", progress: 85 },
                   { label: "UGC NET", progress: 65 },
                   { label: "Assignments", progress: 45 },
                   { label: "Teaching Plans", progress: 30 }
                 ].map((cat, i) => (
                   <div key={i}>
                      <div className="flex justify-between text-sm font-bold mb-2">
                        <span>{cat.label}</span>
                        <span className="text-primary">{cat.progress}%</span>
                      </div>
                      <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${cat.progress}%` }}
                          transition={{ duration: 1, delay: i * 0.1 }}
                          className="h-full bg-gradient-to-r from-primary to-secondary" 
                        />
                      </div>
                   </div>
                 ))}
               </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "upload" && (
        <div className="max-w-2xl mx-auto glass p-12 rounded-[48px] border-slate-100 dark:border-slate-800 shadow-2xl">
          <div className="text-center mb-10">
            <div className="w-20 h-20 bg-primary/10 text-primary rounded-3xl flex items-center justify-center mx-auto mb-6">
              <Upload className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-display font-black">Upload Study Material</h3>
            <p className="text-slate-500">PDF files up to 50MB are supported.</p>
          </div>

          <form onSubmit={handleUpload} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Note Title</label>
              <input 
                type="text" 
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. Cognitive Development Handwritten Notes"
                className="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none outline-none focus:ring-2 ring-primary/20 font-medium"
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Category</label>
                <select 
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none outline-none focus:ring-2 ring-primary/20 font-medium appearance-none"
                >
                  <option>B.Ed Notes</option>
                  <option>UGC NET</option>
                  <option>Previous Papers</option>
                  <option>Assignments</option>
                  <option>Lesson Plans</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Access Level</label>
                <select 
                  value={formData.access}
                  onChange={(e) => setFormData({ ...formData, access: e.target.value })}
                  className="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none outline-none focus:ring-2 ring-primary/20 font-medium appearance-none"
                >
                  <option value="free">Free</option>
                  <option value="premium">Premium</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
               <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Description</label>
               <textarea 
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Briefly describe the contents of this file..."
                className="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none outline-none focus:ring-2 ring-primary/20 font-medium resize-none"
               />
            </div>

            <label className="block border-4 border-dashed border-slate-100 dark:border-slate-800 rounded-[32px] p-12 text-center cursor-pointer hover:border-primary/20 hover:bg-primary/5 transition-all">
               <Upload className="w-8 h-8 text-slate-400 mx-auto mb-4" />
               <p className="font-bold text-slate-400">
                {selectedFile ? selectedFile.name : "Select PDF File"}
               </p>
               <input 
                type="file" 
                accept=".pdf" 
                className="hidden" 
                onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
               />
            </label>

            {uploadStatus === "uploading" && (
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span>Uploading...</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <motion.div className="h-full bg-primary" animate={{ width: `${progress}%` }} />
                </div>
              </div>
            )}

            {uploadStatus === "success" && (
              <div className="p-4 bg-green-50 text-green-600 rounded-2xl flex items-center gap-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5" />
                Note published successfully!
              </div>
            )}

            {uploadStatus === "error" && (
              <div className="p-4 bg-red-50 text-red-600 rounded-2xl flex items-center gap-2 font-bold text-sm">
                <AlertCircle className="w-5 h-5" />
                Upload failed. Please try again.
              </div>
            )}

            <button 
              disabled={!selectedFile || uploadStatus === "uploading"}
              className="w-full gradient-btn py-5 rounded-2xl font-black text-lg shadow-xl shadow-primary/20 mt-6 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {uploadStatus === "uploading" && <Loader2 className="w-6 h-6 animate-spin" />}
              Publish Material
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
