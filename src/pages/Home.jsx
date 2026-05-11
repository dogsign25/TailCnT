import { useState, useEffect, useRef } from "react";

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    setIsLoaded(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const stats = [
    { number: "30+", label: "Years of Excellence" },
    { number: "500+", label: "Projects Completed" },
    { number: "3", label: "ISO Certifications" },
    { number: "1994", label: "Founded" },
  ];

  const services = [
    {
      num: "01",
      title: "철근·콘크리트",
      sub: "Reinforced Concrete",
      desc: "30년 이상의 전문 기술력을 바탕으로 최고 수준의 콘크리트 시공을 실현합니다.",
    },
    {
      num: "02",
      title: "플랜트 시공",
      sub: "Plant Construction",
      desc: "삼성전자, SK하이닉스 등 국내 최대 반도체 클러스터 현장 시공 경험을 보유합니다.",
    },
    {
      num: "03",
      title: "AI 스마트 건설",
      sub: "AI & Digital Twin",
      desc: "AIoT 기반 실시간 안전 관제와 디지털 트윈 시뮬레이션으로 건설 현장의 지능형 혁신을 선도합니다.",
    },
  ];

  const news = [
    {
      category: "수상",
      date: "2026.03.23",
      title: "삼성물산 공사수행 역량평가 최우수상 수상",
    },
    {
      category: "행사소식",
      date: "2025.12.16",
      title: "한국청소년육성회 금천지구회 모범청소년 장학금 수여",
    },
    {
      category: "행사소식",
      date: "2025.12.09",
      title: "김경수 대표, 한국산업단지경영자연합회 서울 6대 회장 취임",
    },
  ];

  return (
    <div className="bg-white text-slate-900 font-sans overflow-x-hidden">
      {/* ─────────────────────────────────────────
          HERO SECTION — Full-viewport video bg
      ───────────────────────────────────────── */}
      <section className="relative w-full h-screen min-h-[700px] overflow-hidden">
        {/* VIDEO BACKGROUND */}
        <div className="absolute inset-0 z-0 bg-slate-950">
          {/* 1. 영상이 로딩되거나 없을 때 보여줄 플레이스홀더 배경 (가장 뒤에 배치) */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 z-0">
            {/* 건축/설계 느낌의 그리드 및 패턴 */}
            <div
              className="absolute inset-0 opacity-[0.1]"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)
                `,
                backgroundSize: "60px 60px",
              }}
            />
            {/* 대각선 추상 라인 (전문성 강조) */}
            <div className="absolute inset-0 overflow-hidden">
              <div
                className="absolute w-[150%] h-[1px] bg-blue-500/30 top-[30%]"
                style={{ transform: "rotate(-15deg) translateX(-10%)" }}
              />
              <div
                className="absolute w-[150%] h-[1px] bg-blue-400/20 top-[50%]"
                style={{ transform: "rotate(-15deg) translateX(-10%)" }}
              />
            </div>
          </div>

          {/* 2. 실제 영상 (플레이스홀더 위에 배치) */}
          <video
            ref={videoRef}
            className="relative w-full h-full object-cover z-10"
            autoPlay
            muted
            loop
            playsInline
            poster="/images/hero-poster.webp"
          >
            <source src="/assets/images/video/intro_video.webm" type="video/webm" />
          </video>

          {/* 비디오 안내 레이블 (개발 단계 노출) */}
          <div className="absolute top-32 left-8 z-20 px-4 py-2 border border-white/20 bg-black/20 backdrop-blur-sm text-white/50 text-[10px] tracking-widest uppercase pointer-events-none">
            Background Video Area
          </div>
        </div>

        {/* 영상 위 전문적인 오버레이 (가독성 및 깊이감) */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-r from-slate-950/80 via-slate-950/40 to-transparent" />

        {/* 우측 하단 동영상 컨트롤 버튼 (선택사항) */}
        <button
          onClick={() => {
            if (videoRef.current) {
              videoRef.current.paused
                ? videoRef.current.play()
                : videoRef.current.pause();
            }
          }}
          className="absolute bottom-10 right-10 z-20 w-12 h-12 border border-white/30 text-white/60 hover:text-white hover:border-white/60 transition-all flex items-center justify-center"
          aria-label="영상 재생/일시정지"
        >
          {/* 심플 재생 아이콘 */}
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </button>

        {/* ── 히어로 텍스트 콘텐츠 ── */}
        <div
          className="relative z-10 h-full flex flex-col justify-end pb-24 md:pb-32"
          style={{ transform: `translateY(${scrollY * 0.18}px)` }}
        >
          <div className="max-w-[1400px] mx-auto w-full px-8 md:px-16">
            {/* 상단 영문 태그라인 */}
            <div
              className={`flex items-center gap-4 mb-8 transition-all duration-1000 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: "200ms" }}
            >
              <div className="w-8 h-[1px] bg-blue-400" />
              <span className="text-blue-400 text-xs md:text-sm font-light tracking-[0.25em] uppercase">
                Since 1994 · Trusted Construction Leader
              </span>
            </div>

            {/* 메인 헤드라인 (벤치마킹 스타일의 대담한 폰트) */}
            <h1
              className={`text-6xl md:text-8xl lg:text-9xl font-extrabold text-white leading-[1.05] tracking-tight mb-8 transition-all duration-1000 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
              style={{ transitionDelay: "400ms" }}
            >
              BEYOND <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-100 to-blue-400">
                EXCELLENCE
              </span>
            </h1>

            {/* 국문 서브 카피 */}
            <p
              className={`text-lg md:text-2xl text-white/80 font-medium mb-12 leading-relaxed transition-all duration-1000 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: "600ms" }}
            >
              우리는 대한민국의 미래를 건설합니다.<br />
              30년의 기술력, 변치 않는 신뢰로 응답하겠습니다.
            </p>

            {/* CTA 버튼 (더 깔끔하고 전문적인 디자인) */}
            <div
              className={`flex flex-wrap gap-4 transition-all duration-1000 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ transitionDelay: "800ms" }}
            >
              <a
                href="/business/housing"
                className="group relative overflow-hidden bg-blue-600 text-white px-10 py-5 text-sm font-bold tracking-widest uppercase transition-all duration-300"
              >
                <span className="relative z-10 flex items-center gap-3">
                  Our Projects
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-blue-700 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </a>
              <a
                href="/about"
                className="group inline-flex items-center gap-3 border border-white/40 hover:border-white text-white px-10 py-5 text-sm font-bold tracking-widest uppercase transition-all duration-300 hover:bg-white/10"
              >
                About Us
              </a>
            </div>
          </div>
        </div>

        {/* 하단 스크롤 안내 */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-white/40">
          <span className="text-[10px] tracking-[0.2em] uppercase">Scroll</span>
          <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
            <div
              className="absolute top-0 w-full bg-blue-400"
              style={{ height: "40%", animation: "scrollLine 2s ease-in-out infinite" }}
            />
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────
          STATS BAR (Clean & Premium)
      ───────────────────────────────────────── */}
      <section className="bg-white py-16 border-b border-slate-100">
        <div className="max-w-[1400px] mx-auto px-8 md:px-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <div key={i} className="flex flex-col items-center md:items-start">
                <p className="text-4xl md:text-5xl font-black text-blue-900 mb-2">
                  {s.number}
                </p>
                <div className="w-6 h-[2px] bg-blue-600 mb-3" />
                <p className="text-xs text-slate-400 font-bold tracking-widest uppercase">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────
          SERVICES SECTION
      ───────────────────────────────────────── */}
      <section className="py-28 md:py-40 bg-white">
        <div className="max-w-[1400px] mx-auto px-8 md:px-16">
          {/* 섹션 헤더 */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
            <div>
              <span className="text-blue-600 text-xs tracking-[0.25em] uppercase font-bold block mb-4">
                Core Business
              </span>
              <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight">
                TRUSTED <br /> SOLUTIONS
              </h2>
            </div>
            <a
              href="/business/housing"
              className="group inline-flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-blue-700 transition-colors border-b-2 border-slate-100 hover:border-blue-700 pb-2"
            >
              VIEW ALL PROJECTS
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

          {/* 서비스 카드 */}
          <div className="grid md:grid-cols-3 gap-0 border-t border-l border-slate-100">
            {services.map((svc, i) => (
              <div
                key={i}
                className="group relative p-12 md:p-16 border-r border-b border-slate-100 hover:bg-blue-900 transition-all duration-500 cursor-pointer overflow-hidden"
              >
                {/* 호버 시 배경 번호 (전문적 스타일) */}
                <span className="absolute right-8 top-8 text-[120px] font-black text-slate-50 group-hover:text-blue-800/40 leading-none transition-colors select-none pointer-events-none">
                  {svc.num}
                </span>

                <div className="relative z-10">
                  <div className="w-12 h-[3px] bg-blue-600 mb-10" />
                  <p className="text-[10px] text-slate-400 group-hover:text-blue-300 tracking-[0.3em] uppercase font-bold mb-4 transition-colors">
                    {svc.sub}
                  </p>
                  <h3 className="text-2xl md:text-3xl font-black text-slate-900 group-hover:text-white mb-8 transition-colors">
                    {svc.title}
                  </h3>
                  <p className="text-[16px] text-slate-500 group-hover:text-white/70 font-medium leading-relaxed transition-colors">
                    {svc.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────
          DARK BANNER — 주요 수주 강조
      ───────────────────────────────────────── */}
      <section className="bg-slate-900 py-24 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `repeating-linear-gradient(
              0deg,
              transparent,
              transparent 60px,
              rgba(255,255,255,0.5) 60px,
              rgba(255,255,255,0.5) 61px
            )`,
          }}
        />
        <div className="max-w-[1400px] mx-auto px-8 md:px-16 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-blue-400 text-xs tracking-[0.25em] uppercase font-bold block mb-4">
                Project Highlight
              </span>
              <h2 className="text-4xl md:text-6xl font-black text-white leading-tight mb-8">
                GLOBAL<br />
                <span className="text-blue-400">INFRASTRUCTURE</span>
              </h2>
              <p className="text-white/60 font-medium leading-relaxed mb-10 text-lg">
                삼성전자 평택 P5 반도체 클러스터 등 국가 핵심 전략 산업의
                토대를 마련합니다. 최고의 기술력으로 최상의 가치를 증명합니다.
              </p>
              <a
                href="/business/plant"
                className="group inline-flex items-center gap-3 text-sm font-bold text-blue-400 hover:text-blue-300 tracking-widest uppercase border-b-2 border-blue-900/50 hover:border-blue-400 pb-2 transition-all"
              >
                DISCOVER PERFORMANCE
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>

            {/* 우측: 수치 강조 */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { val: "P3·P4·P5", label: "삼성전자 평택 FAB" },
                { val: "SK하이닉스", label: "용인 클러스터 1기" },
                { val: "GS건설", label: "브라이튼 여의도" },
                { val: "삼성물산", label: "판교 알파돔" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="border border-white/10 p-6 hover:border-emerald-500/40 transition-all"
                >
                  <p className="text-white font-bold text-lg mb-1">{item.val}</p>
                  <p className="text-white/40 text-xs font-light">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────
          NEWS SECTION
      ───────────────────────────────────────── */}
      <section className="py-28 md:py-40 bg-slate-50">
        <div className="max-w-[1400px] mx-auto px-8 md:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-blue-700 text-xs tracking-[0.25em] uppercase font-bold block mb-4">
                PR Center
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
                NEWSROOM
              </h2>
            </div>
            <a
              href="/pr/news"
              className="group inline-flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-blue-700 transition-colors border-b-2 border-slate-200 hover:border-blue-700 pb-2"
            >
              READ ALL NEWS
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

          <div className="border-t-2 border-slate-900">
            {news.map((item, i) => (
              <a
                key={i}
                href="/pr/news"
                className="group flex flex-col md:flex-row md:items-center justify-between gap-4 py-10 border-b border-slate-200 hover:bg-white transition-all duration-300"
              >
                <div className="flex items-center gap-8">
                  <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-4 py-1 tracking-widest uppercase shrink-0">
                    {item.category}
                  </span>
                  <span className="text-lg md:text-xl font-bold text-slate-800 group-hover:text-blue-700 transition-colors line-clamp-1">
                    {item.title}
                  </span>
                </div>
                <div className="flex items-center gap-6 shrink-0">
                  <span className="text-sm text-slate-400 font-medium">
                    {item.date}
                  </span>
                  <svg className="w-5 h-5 text-slate-300 group-hover:text-blue-700 group-hover:translate-x-2 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────
          PARTNERS STRIP
      ───────────────────────────────────────── */}
      <section className="py-16 bg-white border-t border-slate-100">
        <div className="max-w-[1400px] mx-auto px-8 md:px-16">
          <p className="text-center text-xs text-slate-300 tracking-[0.3em] uppercase mb-10">
            Major Partners
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6">
            {[
              "삼성물산",
              "삼성엔지니어링",
              "현대건설",
              "GS건설",
              "SK에코플랜트",
              "HL한라",
              "대우건설",
              "KCC건설",
            ].map((name, i) => (
              <span
                key={i}
                className="text-slate-300 hover:text-slate-600 transition-colors text-sm font-light tracking-wider cursor-default"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────
          RECRUIT CTA
      ───────────────────────────────────────── */}
      <section className="py-24 bg-blue-700 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        </div>
        <div className="max-w-[1400px] mx-auto px-8 md:px-16 flex flex-col md:flex-row justify-between items-center gap-12 relative z-10">
          <div>
            <h3 className="text-3xl md:text-5xl font-black text-white mb-6">
              CAREERS WITH US
            </h3>
            <p className="text-blue-100 text-lg font-medium max-w-xl">
              대한민국의 미래를 함께 건설할 열정적인 인재를 기다립니다.<br />
              태일씨앤티와 함께 혁신을 주도하십시오.
            </p>
          </div>
          <a
            href="/recruit/job"
            className="group relative overflow-hidden bg-white text-blue-700 px-12 py-6 text-sm font-black tracking-widest uppercase transition-all duration-300 shadow-2xl"
          >
            <span className="relative z-10 flex items-center gap-3">
              JOIN OUR TEAM
              <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-slate-900 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </a>
        </div>
      </section>

      <style>{`
        @keyframes scrollLine {
          0% { transform: translateY(-100%); opacity: 0; }
          30% { opacity: 1; }
          70% { opacity: 1; }
          100% { transform: translateY(300%); opacity: 0; }
        }
      `}</style>
    </div>
  );
}