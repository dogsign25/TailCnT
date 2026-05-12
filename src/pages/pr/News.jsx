import React from 'react';

const newsData = [
  {
    id: 1,
    category: "수상",
    title: "[수상] 삼성물산 공사수행 역량평가 수행우수사 선정, 최우수상 수상",
    date: "2026.03.23",
    description: "태일씨앤티는 2026년 03월 23일 삼성물산(주) 건설부문으로부터 '25년 공사수행 역량평가 수행우수사'로 선정되어 최우수상을 수여 받았습니다.",
    isNew: true
  },
  {
    id: 2,
    category: "행사소식",
    title: "[행사소식] 한국청소년육성회 금천지구회 모범청소년 장학금 수여 행사 소식",
    date: "2025.12.16",
    description: "태경이노베이션에서 한국청소년육성회 금천지구회 모범청소년 장학금 수여 행사를 진행 하였습니다. (장소: 금천구청)",
    isNew: false
  },
  {
    id: 3,
    category: "행사소식",
    title: "[행사소식] 김경수 대표님 한국산업단지경영자연합회 서울 6대 회장 취임",
    date: "2025.12.09",
    description: "김경수 대표님께서 12월 9일 한국산업단지경영자연합회서울(KIBA서울) 제6대 회장에 취임하셨습니다. G밸리 혁신과 협력을 위한 본격적인 활동을 시작하셨습니다.",
    isNew: false
  }
];

function News() {
  return (
    <main className="pt-32 pb-40 bg-white">
      {/* 상단 헤더 섹션 */}
      <section className="max-w-[1400px] mx-auto px-8 md:px-16 mb-20 animate-fadeIn">
        <div className="border-b-2 border-slate-900 pb-12">
          <span className="text-emerald-600 text-xs tracking-[0.3em] uppercase mb-6 block font-black">
            PR Center
          </span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <h2 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight">NEWS</h2>
            <p className="text-slate-400 font-bold pb-4">TOTAL <span className="text-slate-900">180</span> POSTS</p>
          </div>
        </div>
      </section>

      {/* 검색 필터 섹션 */}
      <section className="max-w-[1400px] mx-auto px-8 md:px-16 mb-20">
        <div className="flex flex-wrap gap-4 p-8 bg-slate-900 shadow-2xl">
          <select className="px-6 py-4 bg-white border-0 text-sm font-black outline-none focus:ring-2 focus:ring-emerald-500 min-w-[120px]">
            <option>전체</option>
            <option>제목</option>
            <option>내용</option>
          </select>
          <div className="flex-1 min-w-[300px] relative">
            <input 
              type="text" 
              placeholder="검색어를 입력하세요"
              className="w-full px-8 py-4 bg-white border-0 text-sm font-bold outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <button className="px-12 py-4 bg-emerald-600 text-white text-sm font-black tracking-widest uppercase hover:bg-emerald-700 transition-all cursor-pointer">
            SEARCH
          </button>
        </div>
      </section>

      {/* 뉴스 리스트 섹션 */}
      <section className="max-w-[1400px] mx-auto px-8 md:px-16">
        <div className="flex flex-col border-t-4 border-slate-900">
          {newsData.map((news) => (
            <div 
              key={news.id} 
              className="group py-12 border-b border-slate-100 flex flex-col md:flex-row gap-10 md:items-center hover:bg-emerald-50/20 transition-all cursor-pointer"
            >
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-6">
                  <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase tracking-widest">
                    {news.category}
                  </span>
                  {news.isNew && (
                    <span className="bg-red-500 text-white text-[10px] font-black px-2 py-0.5 animate-pulse">NEW</span>
                  )}
                </div>
                <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-6 group-hover:text-emerald-700 transition-colors leading-tight">
                  {news.title}
                </h3>
                <p className="text-lg text-slate-500 font-medium line-clamp-2 leading-relaxed max-w-4xl">
                  {news.description}
                </p>
              </div>
              <div className="text-slate-300 font-bold text-lg tabular-nums md:text-right shrink-0">
                {news.date}
              </div>
            </div>
          ))}
        </div>

        {/* 페이지네이션 */}
        <div className="mt-16 flex justify-center items-center gap-2">
          <button className="w-10 h-10 flex items-center justify-center border border-slate-100 text-slate-400 hover:bg-slate-50 cursor-pointer">«</button>
          {[1, 2, 3, 4, 5].map(num => (
            <button 
              key={num}
              className={`w-10 h-10 flex items-center justify-center text-[15px] cursor-pointer ${num === 1 ? 'bg-slate-900 text-white' : 'text-slate-400 hover:bg-slate-50 border border-slate-100'}`}
            >
              {num}
            </button>
          ))}
          <button className="w-10 h-10 flex items-center justify-center border border-slate-100 text-slate-400 hover:bg-slate-50 cursor-pointer">»</button>
        </div>
      </section>
    </main>
  );
}

export default News;