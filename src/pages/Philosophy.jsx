import React from 'react';

function Philosophy() {
  return (
    <main className="pt-32 pb-40 bg-white">
      {/* 상단 헤더 섹션 */}
      <section className="max-w-[1600px] mx-auto px-12 mb-24 animate-fadeIn">
        <div className="border-b-2 border-slate-900 pb-12">
          <span className="text-emerald-600 text-xs tracking-[0.3em] uppercase mb-6 block font-bold">
            Management Philosophy
          </span>
          <h2 className="text-5xl md:text-7xl font-black text-slate-900 leading-[1.1] tracking-tight">
            전문건설산업의 <br />
            <span className="text-emerald-600">새로운 기준</span>을 세웁니다.
          </h2>
        </div>
      </section>

      {/* 비전 섹션 */}
      <section className="max-w-[1600px] mx-auto px-12 mb-32">
        <div className="bg-slate-950 p-16 md:p-24 relative overflow-hidden">
          <div className="relative z-10">
            <span className="text-emerald-400 text-sm tracking-[0.2em] uppercase mb-8 block font-bold">Vision</span>
            <h3 className="text-3xl md:text-5xl font-bold text-white leading-[1.4] tracking-tight max-w-4xl">
              시대변화에 적응하여 누구보다 앞선 기술로 <br />
              전문건설산업의 선도적 역할을 해 나갈 것입니다.
            </h3>
          </div>
          {/* 배경 대형 텍스트 장식 */}
          <div className="absolute right-[-2%] bottom-[-5%] text-[180px] text-white/5 font-black select-none pointer-events-none">
            VISION
          </div>
        </div>
      </section>

      {/* 핵심가치 섹션 */}
      <section className="max-w-[1600px] mx-auto px-12 mb-32">
        <div className="flex items-center gap-6 mb-16">
          <h3 className="text-3xl font-black text-slate-900 tracking-tight">CORE VALUES</h3>
          <div className="flex-1 h-[1px] bg-slate-100"></div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-0 border-t border-l border-slate-100">
          {[
            { 
              title: "고객감동 및\n철저한 품질관리", 
              desc: "최고의 품질이 곧 고객의 신뢰라는 믿음으로 완벽한 품질을 보장합니다." 
            },
            { 
              title: "무재해 완벽시공\n철저한 사후관리", 
              desc: "안전을 최우선으로 생각하며, 시공 후에도 끝까지 책임지는 사후관리를 실천합니다." 
            },
            { 
              title: "지속적 기술개발과\n원가절감", 
              desc: "끊임없는 기술 혁신과 효율적인 공정 관리를 통해 경쟁력을 강화합니다." 
            }
          ].map((item, idx) => (
            <div key={idx} className="group p-12 border-r border-b border-slate-100 hover:bg-emerald-900 transition-all duration-500 overflow-hidden relative">
               <span className="absolute right-8 top-8 text-8xl font-black text-slate-50 group-hover:text-emerald-800/40 transition-colors select-none pointer-events-none">0{idx + 1}</span>
               <div className="relative z-10">
                <div className="w-12 h-[3px] bg-emerald-500 mb-10" />
                <h4 className="text-2xl font-black text-slate-900 group-hover:text-white mb-8 leading-tight whitespace-pre-line">
                  {item.title}
                </h4>
                <p className="text-lg text-slate-500 group-hover:text-white/70 font-medium leading-relaxed">
                  {item.desc}
                </p>
               </div>
            </div>
          ))}
        </div>
      </section>

      {/* 슬로건 섹션 */}
      <section className="max-w-[1600px] mx-auto px-12 pb-40">
        <div className="flex items-center gap-6 mb-16">
          <h3 className="text-3xl font-black text-slate-900 tracking-tight">SLOGAN</h3>
          <div className="flex-1 h-[1px] bg-slate-100"></div>
        </div>

        <div className="grid lg:grid-cols-3 gap-16">
          {[
            { 
              en: "One", 
              ko: "하나된", 
              desc: "뭉치면 강하다! 하나된 모습으로 나아갈 것입니다." 
            },
            { 
              en: "Innovative", 
              ko: "혁신적인", 
              desc: "우리는 창의적으로 발전해 나갈 것입니다." 
            },
            { 
              en: "Forever", 
              ko: "백년대계", 
              desc: "미래지향적인 계획을 실현할 것입니다." 
            }
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center text-center">
              <div className="w-32 h-32 rounded-full border-2 border-emerald-100 flex items-center justify-center mb-10 group-hover:bg-emerald-50 transition-colors">
                 <span className="text-xs tracking-[0.3em] text-emerald-600 uppercase font-black">{item.en}</span>
              </div>
              <h4 className="text-3xl font-black text-slate-900 mb-6">{item.ko}</h4>
              <p className="text-lg text-slate-500 font-medium leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Philosophy;