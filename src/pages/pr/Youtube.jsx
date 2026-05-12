import React from 'react';

const youtubeData = [
  {
    id: 1,
    title: "태일씨앤티 기업 홍보 영상 - 건설의 미래를 열다",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg", // 예시 이미지
    link: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    date: "2026.01.15",
    duration: "03:45"
  },
  {
    id: 2,
    title: "2025 연말 장학금 수여식 현장 스케치",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    date: "2025.12.20",
    duration: "05:12"
  },
  {
    id: 3,
    title: "스마트 건설 기술: AIoT와 로보틱스의 만남",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    date: "2025.11.05",
    duration: "08:30"
  },
  {
    id: 4,
    title: "G밸리의 중심, KIBA서울 회장 취임식 인터뷰",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    date: "2025.10.28",
    duration: "04:20"
  }
];

function Youtube() {
  return (
    <main className="pt-32 pb-40 bg-white">
      {/* 상단 헤더 */}
      <section className="max-w-[1400px] mx-auto px-8 md:px-16 mb-20 animate-fadeIn">
        <div className="border-b-2 border-slate-900 pb-12">
          <span className="text-emerald-600 text-xs tracking-[0.3em] uppercase mb-6 block font-black">
            PR Center
          </span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <h2 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight">YOUTUBE</h2>
            <p className="text-slate-400 font-bold pb-4">공식 유튜브 채널의 최신 영상을 확인하세요.</p>
          </div>
        </div>
      </section>

      {/* 유튜브 그리드 리스트 */}
      <section className="max-w-[1400px] mx-auto px-8 md:px-16 pb-40">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {youtubeData.map((video) => (
            <a 
              key={video.id} 
              href={video.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="group cursor-pointer block border-b-4 border-transparent hover:border-emerald-500 transition-all duration-300"
            >
              {/* 썸네일 영역 */}
              <div className="relative aspect-video overflow-hidden mb-8 shadow-2xl">
                <img 
                  src={video.thumbnail} 
                  alt={video.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                {/* 재생 버튼 오버레이 */}
                <div className="absolute inset-0 bg-black/40 group-hover:bg-emerald-950/60 transition-all duration-500 flex items-center justify-center">
                  <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md group-hover:bg-emerald-500 group-hover:scale-110 transition-all">
                    <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[22px] border-l-white border-b-[12px] border-b-transparent ml-2"></div>
                  </div>
                </div>
                {/* 재생 시간 */}
                <span className="absolute bottom-6 right-6 bg-slate-900 text-white text-[10px] font-black px-3 py-1 tracking-widest tabular-nums uppercase">
                  {video.duration}
                </span>
              </div>

              {/* 텍스트 영역 */}
              <div className="pb-10">
                <h3 className="text-xl md:text-2xl font-black text-slate-900 leading-tight mb-4 group-hover:text-emerald-700 transition-colors line-clamp-2">
                  {video.title}
                </h3>
                <span className="text-slate-400 text-sm font-bold tabular-nums">
                  {video.date}
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* 더보기 버튼 */}
        <div className="mt-20 flex justify-center">
          <button className="px-16 py-6 bg-slate-950 text-white text-xs font-black tracking-[0.3em] uppercase hover:bg-emerald-600 transition-all shadow-2xl">
            LOAD MORE VIDEOS +
          </button>
        </div>
      </section>
    </main>
  );
}

export default Youtube;