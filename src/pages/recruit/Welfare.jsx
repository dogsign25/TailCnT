import React from 'react';

const welfareData = [
  {
    category: "생활 및 교육 지원",
    items: [
      { title: "자녀 학자금 지원", desc: "자녀의 안정적인 학업을 위한 학자금 지원" },
      { title: "대학원 교육 지원", desc: "아주대 경영대학원 등 자기계발을 위한 교육비 지원" },
      { title: "전문 교육 지원", desc: "직무/직급/리더십 교육 및 워크숍 전액 지원" },
      { title: "기술인 지원", desc: "건설기술인 연회비 및 승급교육 일체 지원" }
    ]
  },
  {
    category: "안정 및 상조",
    items: [
      { title: "퇴직연금 운영", desc: "안정적인 노후를 위한 퇴직연금(DB형) 가입" },
      { title: "태일 상조회", desc: "경조사 발생 시 상조회 운영을 통한 지원" },
      { title: "청년 지원", desc: "청년재직자 내일채움공제 가입 지원" }
    ]
  },
  {
    category: "여가 및 문화",
    items: [
      { title: "휴양시설 이용", desc: "전국 대명리조트 콘도/회원권 보유 및 이용 지원" },
      { title: "해외연수 제도", desc: "우수사원 및 최우수현장 대상 해외연수 기회 제공" },
      { title: "기념품 지급", desc: "근로자의 날 및 창립기념일 기념 선물 증정" }
    ]
  },
  {
    category: "조직 및 휴가",
    items: [
      { title: "유연한 연차 사용", desc: "반차 및 반반차 제도로 효율적인 시간 관리" },
      { title: "사내 동아리 지원", desc: "직급별 모임 및 사내 동아리 활동비 지원" }
    ]
  }
];

function Welfare() {
  return (
    <main className="pt-32 pb-40 bg-white">
      {/* 상단 섹션 */}
      <section className="max-w-[1400px] mx-auto px-8 md:px-16 mb-32 animate-fadeIn">
        <div className="border-b-2 border-slate-900 pb-12">
          <span className="text-emerald-600 text-xs tracking-[0.3em] uppercase mb-6 block font-black">Careers</span>
          <h2 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight mb-8">복리후생</h2>
          <p className="text-xl md:text-2xl text-slate-500 font-bold leading-tight tracking-tight">
            태일인은 회사의 소중한 자산입니다. <br />
            일과 삶의 균형을 위해 세심하고 다양한 복지 제도를 운영하고 있습니다.
          </p>
        </div>
      </section>

      {/* 복리후생 리스트 섹션 */}
      <section className="max-w-[1400px] mx-auto px-8 md:px-16">
        <div className="flex flex-col gap-32">
          {welfareData.map((group, idx) => (
            <div key={idx} className="relative">
              {/* 카테고리 제목 */}
              <div className="flex items-center gap-8 mb-16">
                <h3 className="text-2xl font-black text-slate-900 whitespace-nowrap uppercase tracking-widest">{group.category}</h3>
                <div className="h-[1px] w-full bg-slate-100"></div>
              </div>

              {/* 해당 카테고리 아이템 그리드 */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-l border-slate-100">
                {group.items.map((item, i) => (
                  <div key={i} className="p-12 border-r border-b border-slate-100 hover:bg-emerald-900 group transition-all duration-500 relative overflow-hidden">
                    <div className="relative z-10">
                      <div className="w-12 h-12 bg-slate-950 flex items-center justify-center mb-10 group-hover:bg-emerald-500 transition-colors shadow-2xl">
                        <div className="w-2 h-2 bg-emerald-500 group-hover:bg-white rotate-45"></div>
                      </div>
                      <h4 className="text-xl font-black text-slate-900 group-hover:text-white mb-6 leading-tight break-keep">{item.title}</h4>
                      <p className="text-sm text-slate-400 group-hover:text-white/60 font-bold leading-tight">
                        {item.desc}
                      </p>
                    </div>
                    <div className="absolute right-[-10%] bottom-[-10%] text-6xl text-slate-50 group-hover:text-white/5 font-black uppercase select-none pointer-events-none">
                      {item.title}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 하단 배너 */}
      <section className="max-w-[1400px] mx-auto px-8 md:px-16 mt-40 pb-40">
        <div className="bg-slate-950 py-24 px-16 text-center relative overflow-hidden border-t-4 border-emerald-500 shadow-2xl">
          <h3 className="text-white text-3xl md:text-5xl font-black mb-8 relative z-10 tracking-tight leading-tight">
            태일씨앤티의 복지는 <br className="md:hidden" /> <span className="text-emerald-400">계속해서 진화</span>합니다.
          </h3>
          <p className="text-slate-400 text-xl font-bold relative z-10 tracking-tight">
            임직원 여러분의 목소리에 귀 기울여 더 행복한 일터를 만들어 가겠습니다.
          </p>
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[200px] text-white/5 font-black select-none pointer-events-none tracking-tighter">
            WELFARE
          </div>
        </div>
      </section>
    </main>
  );
}

export default Welfare;