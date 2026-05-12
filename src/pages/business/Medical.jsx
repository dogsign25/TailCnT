import React, { useEffect } from 'react';

const projects = [
  {
    id: 1,
    title: "만도 NEXT M",
    client: "(주)만도",
    builder: "(주)한라",
    scale: "지하5층, 지상12층 건축면적 2,453.29㎡ 연면적 32,369.78㎡",
    period: "2020.10.27 ~ 2022.08.31",
    status: "완료"
  },
  {
    id: 2,
    title: "텔레칩스사옥 신축공사",
    client: "(주)텔레칩스",
    builder: "(주)한라",
    scale: "지하5층, 지상12층 건축면적 2,342.92㎡ 연면적 30,918.68㎡",
    period: "2020.10.27 ~ 2022.09.26",
    status: "완료"
  },
  {
    id: 3,
    title: "금계초 증축공사 및 백석초 다목적강당 증축공사",
    client: "요진개발(주)",
    builder: "요진건설(주)",
    scale: "초등학교 시설 증축 및 다목적강당 건립",
    period: "2015.11.04 ~ 2016.11.22",
    status: "완료"
  },
  {
    id: 4,
    title: "삼성창원병원 제3관 증축공사",
    client: "삼성창원병원",
    builder: "삼성물산(주)",
    scale: "지하 6층 ~ 지상 9층 연면적 89,649.83㎡ (27,119평)",
    period: "2014.04.30 ~ 2016.05.26",
    status: "완료"
  }
];

function Medical() {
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
                  <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase tracking-widest">Medical & Edu</span>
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
                    <span className="text-xs text-slate-300 uppercase tracking-widest block mb-3 font-black">Scale</span>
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

        {/* 페이지네이션 */}
        <div className="mt-32 flex justify-center items-center gap-4">
          <button className="w-14 h-14 border-2 border-slate-900 flex items-center justify-center text-slate-900 font-black hover:bg-emerald-600 hover:text-white transition-all cursor-pointer">«</button>
          <button className="w-14 h-14 bg-slate-900 text-white flex items-center justify-center text-lg font-black cursor-pointer shadow-xl">1</button>
          <button className="w-14 h-14 border-2 border-slate-900 flex items-center justify-center text-slate-900 font-black hover:bg-emerald-600 hover:text-white transition-all cursor-pointer">»</button>
        </div>
      </div>
    </div>
  );
}

export default Medical;