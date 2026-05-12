import React, { useEffect } from 'react';

const projects = [
  {
    id: 1,
    title: "용인 Cluster 1기 OBL",
    client: "에스케이하이닉스(주)",
    builder: "에스케이에코플랜트(주)",
    scale: "반도체 클러스터 기반시설 및 부대시설 공사",
    period: "2025.02.14 ~ 2027.06.30",
    status: "진행"
  },
  {
    id: 2,
    title: "용인 Cluster 1기 공동구",
    client: "에스케이하이닉스(주)",
    builder: "에스케이에코플랜트(주)",
    scale: "반도체 클러스터 내부 공동구 및 배관 인프라",
    period: "2024.10.23 ~ 2027.06.30",
    status: "진행"
  },
  {
    id: 3,
    title: "평택 P5 RC공사 2공구",
    client: "삼성전자(주)",
    builder: "삼성물산(주)",
    scale: "반도체 생산시설(FAB) 5기 골조공사",
    period: "2024.01.25 ~ 2026.04.30",
    status: "진행"
  },
  {
    id: 4,
    title: "평택 P4 RC공사 1공구",
    client: "삼성전자(주)",
    builder: "삼성물산주식회사",
    scale: "반도체 생산시설(FAB) 4기 골조공사",
    period: "2022.03.18 ~ 2023.07.31",
    status: "완료"
  },
  {
    id: 5,
    title: "평택 전자 P3 대기방지 신축공사 (P3장비기초공사)",
    client: "삼성전자(주)",
    builder: "삼성엔지니어링(주)",
    scale: "장비 설치를 위한 기초 토목 및 대기 환경 설비",
    period: "2021.07.22 ~ 2022.04.30",
    status: "완료"
  },
  {
    id: 6,
    title: "평택 FAB 3기 신축공사 RC공사 3공구",
    client: "삼성전자(주)",
    builder: "삼성물산(주)",
    scale: "반도체 생산시설(FAB) 3기 골조공사",
    period: "2020.12.01 ~ 2022.04.30",
    status: "완료"
  }
];

function Plant() {
  useEffect(() => {
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("active");
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll(".reveal");
    revealElements.forEach((el) => observer.observe(el));

    return () => revealElements.forEach((el) => observer.unobserve(el));
  }, []);

  return (
    <div className="space-y-12">
      <div className="flex flex-col gap-12">
        {projects.map((project, i) => (
          <div 
            key={project.id} 
            className="group border-b-2 border-slate-900 pb-16 hover:bg-emerald-50/20 transition-all duration-500 px-8 reveal"
            style={{ transitionDelay: `${i * 100}ms` }}
          >
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-12">
              <div className="flex-1">
                <div className="flex items-center gap-6 mb-8">
                  <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase tracking-widest">
                    Plant
                  </span>
                  {project.status === "진행" && (
                    <span className="bg-orange-500 text-white text-[10px] font-black px-2 py-0.5 animate-pulse uppercase">In Progress</span>
                  )}
                </div>
                <h3 className="text-3xl md:text-4xl font-black text-slate-900 mb-12 group-hover:text-emerald-700 transition-colors">
                  {project.title}
                </h3>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-16">
                  <div>
                    <span className="text-xs text-slate-300 uppercase tracking-widest block mb-3 font-black">Client</span>
                    <p className="text-lg text-slate-800 font-bold tracking-tight">{project.client}</p>
                  </div>
                  <div>
                    <span className="text-xs text-slate-300 uppercase tracking-widest block mb-3 font-black">Builder</span>
                    <p className="text-lg text-slate-800 font-bold tracking-tight">{project.builder}</p>
                  </div>
                  <div className="lg:col-span-2">
                    <span className="text-xs text-slate-300 uppercase tracking-widest block mb-3 font-black">Description</span>
                    <p className="text-lg text-slate-800 font-bold leading-tight tracking-tight">{project.scale}</p>
                  </div>
                </div>
              </div>

              <div className="lg:text-right shrink-0">
                <span className="text-xs text-slate-300 uppercase tracking-widest block mb-3 font-black">Period</span>
                <p className="text-2xl text-slate-900 font-black italic tabular-nums">{project.period}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 페이지네이션 */}
      <div className="mt-32 flex justify-center items-center gap-4">
        <button className="w-14 h-14 border-2 border-slate-900 flex items-center justify-center text-slate-900 font-black hover:bg-emerald-600 hover:text-white transition-all cursor-pointer">«</button>
        <button className="w-14 h-14 bg-slate-900 text-white flex items-center justify-center text-lg font-black cursor-pointer shadow-xl">1</button>
        <button className="w-14 h-14 border-2 border-slate-900 flex items-center justify-center text-slate-900 font-black hover:bg-emerald-600 hover:text-white transition-all cursor-pointer">»</button>
      </div>
    </div>
  );
}

export default Plant;