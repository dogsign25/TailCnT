import React from 'react';

const jobCategories = [
  {
    title: "현장관리",
    subtitle: "Construction Management",
    description: "건설 현장의 공정, 품질, 안전을 총괄하며 최상의 결과물을 만들어냅니다.",
    details: ["공정 계획 수립 및 관리", "현장 품질 관리 및 시공 감독", "안전 관리 시스템 운영"]
  },
  {
    title: "공무/견적",
    subtitle: "Construction Administration",
    description: "프로젝트의 예산 수립부터 계약 관리까지 원활한 사업 진행을 지원합니다.",
    details: ["내역 산출 및 견적 수립", "계약 관리 및 외주 구매", "원가 관리 및 정산 업무"]
  },
  {
    title: "기술지원 & IT",
    subtitle: "Technical Support & IT",
    description: "스마트 건설 시스템과 AIoT 기술을 도입하여 현장의 디지털 전환을 선도합니다.",
    details: ["스마트 안전 관제 시스템 운영", "현장 데이터 수집 및 AI 분석 지원", "사내 보안 및 네트워크 관리"]
  },
  {
    title: "경영지원",
    subtitle: "Corporate Support",
    description: "기업의 지속 가능한 성장을 위한 인사, 총무, 회계 업무를 수행합니다.",
    details: ["인사제도 기획 및 채용", "ESG 경영 지표 관리", "자산 관리 및 재무 회계"]
  }
];

function JobIntroduction() {
  return (
    <main className="pt-32 pb-40 bg-white">
      {/* 상단 타이틀 */}
      <section className="max-w-[1400px] mx-auto px-8 md:px-16 mb-32 animate-fadeIn">
        <div className="border-b-2 border-slate-900 pb-12">
          <span className="text-emerald-600 text-xs tracking-[0.3em] uppercase mb-6 block font-black">Careers</span>
          <h2 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight mb-8">직무소개</h2>
          <p className="text-xl md:text-2xl text-slate-500 font-bold leading-tight tracking-tight">
            최고의 기술력과 열정으로 미래를 설계하는 <br />
            분야별 전문가들이 모여 혁신을 실현하고 있습니다.
          </p>
        </div>
      </section>

      {/* 직무 카드 그리드 */}
      <section className="max-w-[1400px] mx-auto px-8 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-32">
          {jobCategories.map((job, idx) => (
            <div key={idx} className="group border-b-4 border-slate-900 pb-16">
              <div className="flex flex-col gap-8">
                <div>
                  <span className="text-emerald-600 text-[10px] font-black tracking-[0.3em] uppercase mb-4 block">
                    {job.subtitle}
                  </span>
                  <h3 className="text-4xl md:text-5xl font-black text-slate-900 group-hover:text-emerald-600 transition-colors tracking-tight">
                    {job.title}
                  </h3>
                </div>
                
                <p className="text-xl text-slate-600 font-bold leading-tight tracking-tight">
                  {job.description}
                </p>

                <div className="bg-slate-950 p-10 shadow-2xl relative overflow-hidden group-hover:bg-emerald-900 transition-colors duration-500">
                  <h4 className="text-xs font-black text-emerald-400 mb-8 flex items-center gap-4 uppercase tracking-widest">
                    <span className="w-8 h-[2px] bg-emerald-500"></span>
                    Key Responsibilities
                  </h4>
                  <ul className="space-y-4">
                    {job.details.map((detail, i) => (
                      <li key={i} className="text-white text-lg font-bold flex items-start gap-4">
                        <span className="text-emerald-500 mt-1">/</span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                  <div className="absolute right-[-5%] bottom-[-10%] text-6xl text-white/5 font-black uppercase select-none pointer-events-none">
                    {job.title}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 인재상 연결 배너 */}
      <section className="max-w-[1400px] mx-auto px-8 md:px-16 mt-40 pb-40">
        <div className="bg-slate-950 py-20 px-16 flex flex-col lg:flex-row justify-between items-center gap-12 relative overflow-hidden border-t-4 border-emerald-500 shadow-2xl">
          <div className="text-center lg:text-left relative z-10">
            <h3 className="text-white text-3xl md:text-4xl font-black mb-6 tracking-tight">
              여러분의 열정으로 <br className="md:hidden" /> 함께 성장하고 싶습니다.
            </h3>
            <p className="text-slate-400 text-xl font-bold tracking-tight">
              나눔의 가치를 실천하고 미래를 개척할 인재를 기다립니다.
            </p>
          </div>
          <button className="px-12 py-6 bg-emerald-500 text-white text-xs font-black tracking-[0.3em] uppercase hover:bg-emerald-600 transition-all shadow-2xl relative z-10">
            VIEW OPEN POSITIONS +
          </button>
          <div className="absolute left-[-2%] bottom-[-10%] text-[120px] text-white/5 font-black select-none pointer-events-none">
            RECRUIT
          </div>
        </div>
      </section>
    </main>
  );
}

export default JobIntroduction;