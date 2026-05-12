import React from 'react';

// 추후 데이터가 들어올 자리입니다.
const projects = [
  /* 예시 데이터 구조:
  {
    id: 1,
    title: "OO 타워 신축공사",
    client: "(주)건설",
    builder: "OO건설",
    scale: "지하 7층 ~ 지상 55층",
    period: "2024.01.01 ~ 2028.12.31",
    status: "진행"
  }
  */
];

function Highrise() {
  return (
    <div className="animate-fadeIn">
      {projects.length > 0 ? (
        <div className="flex flex-col gap-12">
          {projects.map((project) => (
            <div key={project.id} className="group border-b-2 border-slate-900 pb-16 hover:bg-emerald-50/20 transition-all duration-500 px-8">
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-12">
                <div className="flex-1">
                  <div className="flex items-center gap-6 mb-8">
                    <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase tracking-widest">High-Rise</span>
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
        </div>
      ) : (
        <div className="py-40 text-center border border-dashed border-slate-200 rounded-lg">
          <p className="text-slate-400 font-light text-[18px]">등록된 초고층 프로젝트 데이터가 없습니다.</p>
        </div>
      )}
    </div>
  );
}

export default Highrise;