import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // 심플한 데모용 비밀번호 체크
    if (password === "taeil1234") {
      localStorage.setItem("isAdmin", "true");
      navigate("/admin/dashboard");
    } else {
      setError("비밀번호가 일치하지 않습니다.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-8 relative overflow-hidden">
      {/* 배경 장식 */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{ 
          backgroundImage: `radial-gradient(circle at 2px 2px, #10b981 1px, transparent 0)`,
          backgroundSize: '40px 40px' 
        }} />
      </div>

      <div className="max-w-md w-full relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black text-white mb-4 tracking-tighter">
            TAEIL <span className="text-emerald-500">ADMIN</span>
          </h1>
          <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">
            Content Management System
          </p>
        </div>

        <form onSubmit={handleLogin} className="bg-white p-10 shadow-2xl space-y-8">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
              Admin Password
            </label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-6 py-4 bg-slate-50 border-0 focus:ring-2 focus:ring-emerald-500 text-lg font-bold outline-none transition-all"
            />
          </div>

          {error && (
            <p className="text-red-500 text-xs font-black uppercase tracking-tight">{error}</p>
          )}

          <button 
            type="submit"
            className="w-full bg-slate-900 text-white py-5 font-black tracking-widest uppercase hover:bg-emerald-600 transition-all shadow-xl"
          >
            Access Dashboard
          </button>
        </form>

        <p className="mt-8 text-center text-slate-500 text-[10px] font-black tracking-widest uppercase">
          © {new Date().getFullYear()} TAEILCNT. AUTHORIZED ACCESS ONLY.
        </p>
      </div>
    </div>
  );
}
