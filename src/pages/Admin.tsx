import { Lock, Eye, EyeOff, ShieldAlert, Hammer, Loader2 } from "lucide-react";
import { useState, FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/src/context/AuthContext";

export default function Admin() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (data.success) {
        login(data.token, data.user);
        navigate("/admin/dashboard");
      } else {
        setError(data.message || "Invalid credentials.");
      }
    } catch (err) {
      setError("An error occurred during login. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center bg-brand-secondary p-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-12">
          <Link to="/" className="inline-flex items-center space-x-2 mb-8">
            <div className="bg-brand-primary p-2 rounded">
              <Hammer className="h-8 w-8 text-brand-accent" />
            </div>
            <div className="text-left flex flex-col -space-y-1">
              <span className="font-display font-bold text-2xl uppercase tracking-tighter text-brand-primary">
                Pathibhara
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] font-semibold opacity-60 text-brand-primary">
                Builder Ltd
              </span>
            </div>
          </Link>
          <h1 className="text-3xl font-display font-bold text-brand-primary">Staff Portal</h1>
          <p className="text-neutral-500 mt-2">Secure access for project managers and engineers.</p>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-zinc-200">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-400 pl-4">Employee Email</label>
              <div className="relative">
                <input
                  required
                  type="email"
                  className="w-full bg-zinc-50 border border-zinc-100 p-5 rounded-2xl focus:outline-none focus:border-zinc-900 transition-all text-sm"
                  placeholder="name@pathibharabuilder.co.uk"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-400 pl-4">Security Password</label>
              <div className="relative">
                <input
                  required
                  type={showPassword ? "text" : "password"}
                  className="w-full bg-zinc-50 border border-zinc-100 p-5 rounded-2xl focus:outline-none focus:border-zinc-900 transition-all text-sm"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-900 transition-colors"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-zinc-900 text-white py-6 rounded-2xl font-bold text-xs uppercase tracking-[0.3em] hover:bg-brand-accent transition-all flex items-center justify-center gap-2 group shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Lock className="h-4 w-4 text-brand-accent group-hover:scale-110 transition-transform" />
              )}
              {isSubmitting ? "Authenticating..." : "Secure Login"}
            </button>

            {error && (
              <div className="flex items-center gap-3 p-4 bg-red-50 text-red-600 rounded-sm text-xs font-bold animate-shake">
                <ShieldAlert className="h-4 w-4 shrink-0" />
                {error}
              </div>
            )}
          </form>

          <div className="mt-8 pt-8 border-t border-neutral-50 flex justify-between items-center text-[10px] uppercase tracking-[0.2em] font-semibold text-neutral-400">
            <a href="#" className="hover:text-brand-primary transition-colors">Forgot Password?</a>
            <a href="#" className="hover:text-brand-primary transition-colors">IT Support</a>
          </div>
        </div>
        
        <p className="text-center text-[10px] text-neutral-500 mt-12 uppercase tracking-[0.1em] leading-relaxed max-w-xs mx-auto">
          Authorization required. Unauthorized access is strictly prohibited and subject to legal action.
        </p>
      </div>
    </div>
  );
}
