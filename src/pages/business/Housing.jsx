import React from 'react';

const projects = [
  {
    id: 1,
    title: "수원연무동 주상복합",
    client: "HL 디앤아이한라 주식회사",
    builder: "HL 디앤아이한라 주식회사",
    scale: "대지면적 : 6,781m2 건축면적 : 4,269m2 연면적 : 53,385m2 지하1층~지상28층",
    period: "2024.05.22 ~ 2026.05.31",
    status: "진행"
  },
  // ... 나머지 주택 데이터들
];

function Housing() {
  return (
    <div className="animate-fadeIn">
      <div className="flex flex-col gap-12">
        {projects.map((project) => (
          <div key={project.id} className="group border-b-2 border-slate-900 pb-16 hover:bg-emerald-50/20 transition-all duration-500 px-8">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-12">
              <div className="flex-1">
                <div className="flex items-center gap-6 mb-8">
                  <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase tracking-widest">Office</span>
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
      
      {/* 페이지네이션 */}
      <div className="mt-32 flex justify-center items-center gap-4">
        <button className="w-14 h-14 border-2 border-slate-900 flex items-center justify-center text-slate-900 font-black hover:bg-emerald-600 hover:text-white transition-all cursor-pointer">«</button>
        <button className="w-14 h-14 bg-slate-900 text-white flex items-center justify-center text-lg font-black cursor-pointer shadow-xl">1</button>
        <button className="w-14 h-14 border-2 border-slate-900 flex items-center justify-center text-slate-900 font-black hover:bg-emerald-600 hover:text-white transition-all cursor-pointer">»</button>
      </div>
    </div>
  );
}

export default Housing;