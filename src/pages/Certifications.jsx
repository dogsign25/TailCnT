import React from 'react';

const licenses = [
  { date: "2023. 12. 19", title: "사업자 등록증", detail: "각자대표", type: "License" },
  { date: "2022. 11. 21", title: "건설업 등록증", detail: "철근·콘크리트 공사업", type: "Construction" },
  { date: "2022. 11. 21", title: "건설업 등록증", detail: "도장·습식·방수공사업", type: "Construction" },
  { date: "2022. 11. 21", title: "건설업 등록증", detail: "구조물해체·비계공사업", type: "Construction" },
  { date: "1992. 08. 31", title: "건설업 등록증", detail: "철근·콘크리트 공사업", type: "History" },
  { date: "2014. 03. 11", title: "건설업 등록증", detail: "미장·방수·조적 공사업", type: "Construction" },
  { date: "2015. 08. 26", title: "건설업 등록증", detail: "비계·구조물 해체 공사", type: "Construction" },
];

const certifications = [
  { date: "2024. 01. 30", title: "소프트웨어사업자확인서", category: "IT" },
  { date: "2023. 10. 26", title: "성과공유기업확인서", category: "Management" },
  { date: "2023. 07. 17", title: "안전보건경영시스템인증서", category: "ISO 45001:2018" },
  { date: "2023. 04. 13", title: "중소기업확인서", category: "Management" },
  { date: "2023. 01. 09", title: "벤처기업확인서", category: "Innovation" },
  { date: "2022. 12. 14", title: "가족친화기업인증서", category: "Culture" },
  { date: "2022. 11. 16", title: "근무혁신우수기업선정서", category: "Culture" },
  { date: "2022. 10. 26", title: "경영혁신형 중소기업 확인서", category: "Main-Biz" },
  { date: "2022. 10. 01", title: "인재육성형중소기업지정서", category: "Management" },
  { date: "2022. 05. 09", title: "품질경영시스템인증서", category: "ISO 9001:2015" },
  { date: "2022. 05. 09", title: "환경경영시스템인증서", category: "ISO 14001:2015" },
  { date: "2017. 09. 15", title: "좋은일자리기업인증서", category: "Employment" },
];

function Certifications() {
  return (
    <main className="pt-32 pb-40 bg-white">
      {/* 상단 타이틀 */}
      <section className="max-w-[1600px] mx-auto px-12 mb-32 animate-fadeIn">
        <div className="border-b-2 border-slate-900 pb-12">
          <span className="text-emerald-600 text-xs tracking-[0.3em] uppercase mb-6 block font-black">Certifications</span>
          <h2 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight">
            검증된 기술력으로 <br />
            <span className="text-emerald-600">최상의 가치</span>를 증명합니다.
          </h2>
        </div>
      </section>

      {/* 업·면허 섹션 */}
      <section className="max-w-[1600px] mx-auto px-12 mb-32 reveal">
        <div className="flex items-center gap-6 mb-16">
          <h3 className="text-2xl font-black text-slate-900 tracking-[0.2em] uppercase">Licenses</h3>
          <div className="flex-1 h-[2px] bg-slate-900"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-slate-900">
          {licenses.map((item, idx) => (
            <div key={idx} className="p-16 border-r border-b border-slate-900 hover:bg-emerald-600 group transition-all duration-500 relative overflow-hidden cursor-pointer">
              <div className="relative z-10">
                <span className="text-emerald-600 group-hover:text-emerald-100 text-xs font-black mb-8 block tabular-nums tracking-widest uppercase">{item.date}</span>
                <h4 className="text-3xl font-black text-slate-900 group-hover:text-white mb-6 leading-tight tracking-tighter">{item.title}</h4>
                <p className="text-lg text-slate-400 group-hover:text-white/70 font-bold tracking-tight">{item.detail}</p>
              </div>
              {/* 배경 패턴 장식 */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity">
                <div className="absolute inset-0" style={{ 
                  backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                  backgroundSize: '12px 12px' 
                }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 기업 인증 섹션 */}
      <section className="max-w-[1600px] mx-auto px-12">
        <div className="flex items-center gap-6 mb-16">
          <h3 className="text-3xl font-black text-slate-900 tracking-tight uppercase">Certificates</h3>
          <div className="flex-1 h-[1px] bg-slate-100"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {certifications.map((item, idx) => (
            <div key={idx} className="group relative p-10 border border-slate-100 hover:border-emerald-500 transition-all duration-300">
              <div className="flex flex-col h-full justify-between">
                <div>
                  <span className="inline-block px-3 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-black mb-6 tracking-widest uppercase">
                    {item.category}
                  </span>
                  <h4 className="text-xl font-black text-slate-800 leading-snug group-hover:text-emerald-700 transition-colors">
                    {item.title}
                  </h4>
                </div>
                <span className="text-sm text-slate-300 mt-10 font-bold tabular-nums">{item.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Certifications;