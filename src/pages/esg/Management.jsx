import React from 'react';

const esgDetails = [
  {
    step: "01",
    category: "Environment (환경)",
    color: "text-emerald-500",
    points: ["환경오염 방지", "기후변화, 탄소배출", "자원, 폐기물 관리", "에너지 효율", "생태계 보호"]
  },
  {
    step: "02",
    category: "Social (사회적 책임)",
    color: "text-teal-500",
    points: ["인권, 성평등", "산업안전보건", "데이터 보안 및 고객만족", "지역사회 기여", "공급망 관리"]
  },
  {
    step: "03",
    category: "Governance (지배구조)",
    color: "text-cyan-600",
    points: ["주주 권익 보호", "윤리경영, 반부패", "법령준수", "공정경쟁", "이사회 및 감사"]
  }
];

const activities = [
  {
    type: "기부",
    title: "2024 따뜻한 겨울나기사업 우수기부자 감사패 전달식",
    img: "https://via.placeholder.com/400x500" // 실제 이미지 경로로 교체 필요
  },
  {
    type: "봉사",
    title: "2024 사랑의 김장 연합 대축제",
    img: "https://via.placeholder.com/400x500"
  },
  {
    type: "교육",
    title: "ESG 경영 컨설팅 교육",
    img: "https://via.placeholder.com/400x500"
  }
];

function Management() {
  return (
    <main className="pt-32 pb-40 bg-white">
      {/* 1. 비전 섹션 */}
      <section className="max-w-[1400px] mx-auto px-8 md:px-16 mb-32 animate-fadeIn">
        <div className="border-b-2 border-slate-900 pb-16 mb-20">
          <span className="text-emerald-600 text-xs tracking-[0.3em] uppercase mb-6 block font-black">ESG Management</span>
          <h2 className="text-5xl md:text-7xl font-black text-slate-900 leading-[1.1] tracking-tight mb-12">
            지속가능한 가치, <br />
            <span className="text-emerald-600">ESG</span>로 실현합니다.
          </h2>
          <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 text-xl text-slate-600 font-bold tracking-tight">
            <li className="flex items-center gap-3"><div className="w-2 h-2 bg-emerald-500 rounded-full" /> 환경을 생각하는 친환경 경영</li>
            <li className="flex items-center gap-3"><div className="w-2 h-2 bg-emerald-500 rounded-full" /> 사회를 배려하는 책임 경영</li>
            <li className="flex items-center gap-3"><div className="w-2 h-2 bg-emerald-500 rounded-full" /> 투명하고 공정한 지배구조</li>
          </ul>
        </div>

        <div className="bg-slate-950 p-16 md:p-24 text-center relative overflow-hidden">
          <h3 className="text-3xl md:text-5xl font-black text-white leading-tight relative z-10">
            책임 있는 리더십으로 <br />
            <span className="text-emerald-400">지속가능한 미래</span>를 건설합니다.
          </h3>
          <div className="absolute right-[-2%] bottom-[-5%] text-[150px] text-white/5 font-black select-none pointer-events-none tracking-tighter">
            SUSTAINABILITY
          </div>
        </div>
      </section>

      {/* 2. ESG 인포그래픽 섹션 */}
      <section className="max-w-[1400px] mx-auto px-8 md:px-16 mb-40">
        <div className="flex items-center gap-6 mb-20">
          <h3 className="text-3xl font-black text-slate-900 tracking-tight uppercase">Strategic Pillars</h3>
          <div className="flex-1 h-[1px] bg-slate-100"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 border-t border-l border-slate-100">
          {esgDetails.map((item) => (
            <div key={item.step} className="group p-12 border-r border-b border-slate-100 hover:bg-emerald-900 transition-all duration-500 relative overflow-hidden">
              <span className={`text-8xl font-black text-slate-50 group-hover:text-emerald-800/40 transition-colors select-none pointer-events-none absolute right-8 top-8`}>{item.step}</span>
              <div className="relative z-10">
                <div className={`w-12 h-[3px] bg-emerald-500 mb-10`} />
                <h4 className="text-2xl font-black text-slate-900 group-hover:text-white mb-10">{item.category}</h4>
                <ul className="space-y-4">
                  {item.points.map((p, i) => (
                    <li key={i} className="text-lg text-slate-500 group-hover:text-white/70 font-bold flex items-center gap-3">
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. 실천 활동 섹션 */}
      <section className="max-w-[1400px] mx-auto px-8 md:px-16 pb-40">
        <div className="flex items-center gap-6 mb-20">
          <h3 className="text-3xl font-black text-slate-900 tracking-tight uppercase">Social Responsibility</h3>
          <div className="flex-1 h-[1px] bg-slate-100"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {activities.map((act, idx) => (
            <div key={idx} className="group border-b-4 border-transparent hover:border-emerald-500 transition-all duration-300">
              <div className="aspect-[3/4] overflow-hidden bg-slate-100 mb-8 shadow-xl">
                <img 
                  src={act.img} 
                  alt={act.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="pb-8">
                <span className="text-emerald-600 text-xs font-black tracking-widest uppercase mb-4 block">{act.type}</span>
                <h4 className="text-xl font-black text-slate-900 leading-tight group-hover:text-emerald-700 transition-colors">{act.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Management;