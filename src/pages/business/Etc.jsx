import React from 'react';

const projects = [
  {
    id: 1,
    title: "Westin Seoul Parnas 리모델링공사",
    client: "파르나스호텔㈜",
    builder: "GS건설(주)",
    scale: "호텔 내부 및 외관 리모델링",
    period: "2025.01.22 ~ 2025.08.31",
    status: "완료"
  },
  {
    id: 2,
    title: "과천지식정보타운 11-3블럭 신축공사",
    client: "(주)다원시스",
    builder: "(주)KCC건설",
    scale: "지하5층, 지상15층 / 연면적 54,170㎡",
    period: "2024.01.23 ~ 2026.02.28",
    status: "진행"
  },
  {
    id: 3,
    title: "가산 데이터센터",
    client: "가산디씨제이브이 주식회사",
    builder: "디엘이앤씨(주)",
    scale: "지하1층, 지상8층 / 연면적 17,351.29㎡",
    period: "2023.11.24 ~ 2025.09.09",
    status: "완료"
  },
  {
    id: 4,
    title: "안성 물류센터 신축공사",
    client: "페블스톤 자산운용",
    builder: "HL 디앤아이한라 주식회사",
    scale: "대지면적 54,266㎡ / 연면적 99,140㎡",
    period: "2023.03.31 ~ 2024.09.30",
    status: "완료"
  },
  {
    id: 5,
    title: "미래인로지스부천 복합물류센터",
    client: "미래인로지스부천피에프브이(주)",
    builder: "(주)한라",
    scale: "지하2층, 지상12층 / 연면적 49,910㎡",
    period: "2022.05.17 ~ 2023.08.31",
    status: "완료"
  },
  {
    id: 6,
    title: "삼성전자(주) P3 154KV 변전소 (Ph.3)",
    client: "삼성전자(주)",
    builder: "삼성엔지니어링(주)",
    scale: "지하1층, 지상4층 / 연면적 47,622.05㎡",
    period: "2022.01.21 ~ 2022.04.30",
    status: "완료"
  }
];

function Etc() {
  return (
    <div className="animate-fadeIn">
      <div className="flex flex-col gap-12">
        {projects.map((project) => (
          <div key={project.id} className="group border-b-2 border-slate-900 pb-16 hover:bg-emerald-50/20 transition-all duration-500 px-8">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-12">
              <div className="flex-1">
                <div className="flex items-center gap-6 mb-8">
                  <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase tracking-widest">Etc / Special</span>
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

export default Etc;