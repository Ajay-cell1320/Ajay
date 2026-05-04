import { useState } from "react";
import { X, LogIn, Mail, Lock, User, Github, Chrome, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  updateProfile
} from "firebase/auth";
import { auth } from "@/src/lib/firebase";

export default function AuthModal({ 
  isOpen, 
  onClose, 
  mode = "login" 
}: { 
  isOpen: boolean, 
  onClose: () => void,
  mode?: "login" | "signup"
}) {
  const [authMode, setAuthMode] = useState<"login" | "signup">(mode);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    fullName: ""
  });

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      onClose();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      if (authMode === "signup") {
        const userCred = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
        if (formData.fullName) {
          await updateProfile(userCred.user, { displayName: formData.fullName });
        }
      } else {
        await signInWithEmailAndPassword(auth, formData.email, formData.password);
      }
      onClose();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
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
            className="glass w-full max-w-lg rounded-[40px] overflow-hidden relative z-10"
          >
            <div className="flex">
              <button 
                onClick={() => setAuthMode("login")}
                className={`flex-1 py-6 text-sm font-bold border-b-2 transition-all ${authMode === "login" ? "border-primary text-primary" : "border-transparent text-slate-400"}`}
              >
                Login
              </button>
              <button 
                onClick={() => setAuthMode("signup")}
                className={`flex-1 py-6 text-sm font-bold border-b-2 transition-all ${authMode === "signup" ? "border-primary text-primary" : "border-transparent text-slate-400"}`}
              >
                Sign Up
              </button>
            </div>

            <div className="p-8">
              {error && (
                <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm rounded-2xl font-medium">
                  {error}
                </div>
              )}
              <div className="text-center mb-8">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
                  <LogIn className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-display font-black">
                  {authMode === "login" ? "Welcome Back" : "Create Account"}
                </h3>
                <p className="text-slate-500 text-sm mt-1">
                  Access your premium notes and history.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {authMode === "signup" && (
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input 
                        type="text" 
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="John Doe"
                        className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-100 dark:bg-slate-800 border-none outline-none focus:ring-2 ring-primary/20 transition-all font-medium"
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@example.com"
                      className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-100 dark:bg-slate-800 border-none outline-none focus:ring-2 ring-primary/20 transition-all font-medium"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input 
                      type="password" 
                      required
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      placeholder="••••••••"
                      className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-100 dark:bg-slate-800 border-none outline-none focus:ring-2 ring-primary/20 transition-all font-medium"
                    />
                  </div>
                </div>

                {authMode === "login" && (
                  <div className="text-right">
                    <button type="button" className="text-xs font-bold text-primary hover:underline">Forgot Password?</button>
                  </div>
                )}

                <button 
                  disabled={isLoading}
                  className="w-full gradient-btn py-4 rounded-2xl font-black text-lg shadow-xl shadow-primary/20 mt-4 flex items-center justify-center gap-2"
                >
                  {isLoading && <Loader2 className="w-5 h-5 animate-spin" />}
                  {authMode === "login" ? "Sign In" : "Create Free Account"}
                </button>
              </form>

              <div className="relative my-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200 dark:border-slate-800"></div>
                </div>
                <div className="relative flex justify-center text-xs font-bold uppercase tracking-widest px-4">
                  <span className="bg-white dark:bg-slate-900 px-4 text-slate-400">Or continue with</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={handleGoogleLogin}
                  disabled={isLoading}
                  className="glass flex items-center justify-center gap-2 py-4 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all font-bold text-sm"
                >
                  <Chrome className="w-4 h-4" />
                  Google
                </button>
                <button className="glass flex items-center justify-center gap-2 py-4 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all font-bold text-sm opacity-50 cursor-not-allowed">
                  <Github className="w-4 h-4" />
                  GitHub
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
