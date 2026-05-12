import React from 'react';

const projects = [
  {
    id: 1,
    title: "다이소 세종 온라인센터",
    client: "(주)아성다이소",
    builder: "KCC건설",
    scale: "물류 및 유통 판매시설",
    period: "2025.06.01 ~ 2026.09.11",
    status: "진행"
  },
  {
    id: 2,
    title: "판교 알파돔 6-1블럭 복합시설 2차",
    client: "(주)국민은행",
    builder: "삼성물산(주)",
    scale: "지하 7층 ~ 지상 15층 / 연면적 162,745.75㎡",
    period: "2020.02.20 ~ 2021.09.30",
    status: "완료"
  },
  {
    id: 3,
    title: "브라이튼 여의도 복합시설 1공구",
    client: "여의도MBC부지복합개발PFV",
    builder: "GS건설(주)",
    scale: "오피스텔 및 상업시설 / 연면적 246,278.00㎡",
    period: "2020.02.04 ~ 2021.09.30",
    status: "완료"
  },
  {
    id: 4,
    title: "여의도 MBC 개발사업 RC공사 2공구 Precon",
    client: "GS건설(주)",
    builder: "GS건설(주)",
    scale: "지하 6층 ~ 지상 49층 / 연면적 246,370㎡",
    period: "2018.08.08 ~ 2018.11.27",
    status: "완료"
  },
  {
    id: 5,
    title: "서초동 꽃마을 복합시설 (지하층)",
    client: "엠스케위피에프브이",
    builder: "현대엔지니어링(주)",
    scale: "지하 7층 ~ 지상 22층 중 지하층 공사 / 연면적 147,184.69㎡",
    period: "2016.05.26 ~ 2017.09.20",
    status: "완료"
  },
  {
    id: 6,
    title: "마곡럭스나인 오피스텔 C1-2",
    client: "(주)안강건설",
    builder: "(주)일군토건",
    scale: "지하 5층 ~ 지상 14층 / 연면적 17,001.65㎡",
    period: "2015.08.21 ~ 2016.09.30",
    status: "완료"
  }
];

function Retail() {
  return (
    <div className="animate-fadeIn">
      <div className="flex flex-col gap-12">
        {projects.map((project) => (
          <div key={project.id} className="group border-b-2 border-slate-900 pb-16 hover:bg-emerald-50/20 transition-all duration-500 px-8">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-12">
              <div className="flex-1">
                <div className="flex items-center gap-6 mb-8">
                  <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase tracking-widest">Retail</span>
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

export default Retail;