import React from 'react';

const partners = [
  {
    category: "Major Partners",
    list: [
      { name: "삼성물산", desc: "Samsung C&T" },
      { name: "삼성엔지니어링", desc: "Samsung Engineering" },
      { name: "현대건설", desc: "Hyundai E&C" },
      { name: "현대엔지니어링", desc: "Hyundai Engineering" },
      { name: "GS건설", desc: "GS E&C" },
      { name: "대우건설", desc: "Daewoo E&C" },
      { name: "대림산업", desc: "DL E&C" },
      { name: "롯데건설", desc: "Lotte E&C" },
    ]
  },
  {
    category: "Key Partners",
    list: [
      { name: "HL디앤아이한라", desc: "HL D&I Halla" },
      { name: "CJ대한통운", desc: "CJ Logistics" },
      { name: "신세계건설", desc: "Shinsegae E&C" },
      { name: "계룡건설", desc: "Kyeryong" },
      { name: "벽산엔지니어링", desc: "Byucksan Engineering" },
      { name: "요진건설산업", desc: "Yojin" },
      { name: "동부건설", desc: "Dongbu" },
      { name: "고려개발", desc: "Koryo" },
    ]
  },
  {
    category: "General Partners",
    list: [
      { name: "슈프림건설", desc: "Supreme" },
      { name: "갑진종합건설", desc: "Gapjin" },
      { name: "일군토건", desc: "Ilgun" },
      { name: "TK케미컬", desc: "TK Chemical" },
      { name: "BYC", desc: "BYC" },
      { name: "GS네오텍", desc: "GS Neotek" },
      { name: "삼성중공업", desc: "Samsung Heavy Industries" },
    ]
  }
];

function Partners() {
  return (
    <main className="pt-32 pb-40 bg-white">
      {/* 상단 타이틀 */}
      <section className="max-w-[1600px] mx-auto px-12 mb-32 animate-fadeIn">
        <div className="border-b-2 border-slate-900 pb-12">
          <span className="text-emerald-600 text-xs tracking-[0.3em] uppercase mb-6 block font-black">Partners</span>
          <h2 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight">
            신뢰를 바탕으로 <br />
            <span className="text-emerald-600">최고의 파트너</span>와 함께합니다.
          </h2>
        </div>
      </section>

      {/* 파트너 그리드 섹션 */}
      <section className="max-w-[1600px] mx-auto px-12">
        <div className="flex flex-col gap-32">
          {partners.map((group, idx) => (
            <div key={idx} className="reveal" style={{ transitionDelay: `${idx * 200}ms` }}>
              {/* 카테고리 구분선 */}
              <div className="flex items-center gap-6 mb-16">
                <h3 className="text-2xl font-black text-slate-900 whitespace-nowrap tracking-[0.2em] uppercase">
                  {group.category}
                </h3>
                <div className="flex-1 h-[2px] bg-slate-900"></div>
              </div>

              {/* 로고 그리드 */}
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-0 border-t border-l border-slate-900">
                {group.list.map((partner, pIdx) => (
                  <div 
                    key={pIdx} 
                    className="aspect-[3/2] border-r border-b border-slate-900 flex flex-col items-center justify-center p-8 hover:bg-emerald-600 transition-all duration-500 group relative overflow-hidden cursor-pointer"
                  >
                    <div className="relative z-10 text-center">
                      <p className="text-2xl font-black text-slate-900 mb-3 group-hover:text-white transition-colors tracking-tighter">
                        {partner.name}
                      </p>
                      <p className="text-[10px] font-black text-slate-300 group-hover:text-emerald-100 uppercase tracking-[0.3em] transition-colors">
                        {partner.desc}
                      </p>
                    </div>
                    {/* 배경 패턴 장식 */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity">
                      <div className="absolute inset-0" style={{ 
                        backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                        backgroundSize: '10px 10px' 
                      }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 하단 문구 */}
      <section className="mt-40 text-center">
        <p className="text-slate-400 font-light text-[18px]">
          태일씨앤티는 수많은 프로젝트를 통해 파트너십의 가치를 증명해왔습니다.
        </p>
      </section>
    </main>
  );
}

export default Partners;