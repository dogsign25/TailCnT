import React from 'react';
import { Outlet } from 'react-router-dom';
import SubNavbar from './SubNavbar';

function BusinessLayout() {
  return (
    <main className="bg-white overflow-hidden">
      {/* 서브 히어로 섹션 */}
      <section className="relative pt-64 pb-32 bg-slate-950 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ 
            backgroundImage: `radial-gradient(circle at 2px 2px, #10b981 1px, transparent 0)`,
            backgroundSize: '60px 60px' 
          }} />
        </div>
        <div className="max-w-[1400px] mx-auto px-8 md:px-16 relative z-10">
          <span className="text-emerald-400 text-xs tracking-[0.4em] uppercase font-black block mb-8">
            Business Performance
          </span>
          <h2 className="text-5xl md:text-8xl font-black text-white leading-[1.1] tracking-tight">
            공사 <span className="text-emerald-500">수주현황</span>
          </h2>
        </div>
      </section>

      {/* 사업실적 본문 영역 */}
      <section className="py-20 md:py-24 max-w-[1400px] mx-auto px-8 md:px-16">
        <SubNavbar />
        
        {/* 서브 메뉴 클릭 시 하단 내용(Housing, Office 등)이 바뀌는 부분 */}
        <div className="mt-16">
          <Outlet />
        </div>
      </section>
    </main>
  );
}

export default BusinessLayout;