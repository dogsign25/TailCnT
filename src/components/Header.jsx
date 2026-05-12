import { Link } from "react-router-dom";
import { useState } from "react";
import OptimizedImage from "./OptimizedImage"; 
import Navbar from "./Navbar";

function Header() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <header 
      className={`fixed top-0 w-full z-[100] transition-all duration-500 ${
        isHovered ? "bg-white" : "bg-white/95 backdrop-blur-xl shadow-2xl"
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="max-w-[1600px] mx-auto px-12 relative">
        <div className="flex justify-between items-center h-24">
          
          {/* 로고 영역 */}
          <Link to="/" className="flex items-center w-64">
            <div className="h-48 flex items-center"> 
              <OptimizedImage 
                src="태일-로고-removebg-preview.webp" 
                alt="태일씨앤티" 
                className="h-full w-auto object-contain" 
              />
            </div>
          </Link>

          {/* 분리한 Navbar 컴포넌트 */}
          <Navbar isHovered={isHovered} onMenuClick={() => setIsHovered(false)} />

          {/* 우측 유틸리티 */}
          <div className="hidden lg:flex items-center justify-end gap-8 w-64 text-xs font-black text-slate-400">
            <button className="hover:text-emerald-600 transition-colors uppercase tracking-[0.2em]">KR</button>
            <span className="text-slate-100">/</span>
            <button className="hover:text-emerald-600 transition-colors uppercase tracking-[0.2em]">EN</button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;