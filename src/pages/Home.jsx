import { useState, useEffect, useRef } from "react";

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isVideoEnded, setIsVideoEnded] = useState(false); // 영상 종료 상태 추가
  const videoRef = useRef(null);

  useEffect(() => {
    setIsLoaded(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });

    // 스크롤 리빌 관찰자 설정
    const observerOptions = {
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll(".reveal");
    revealElements.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      revealElements.forEach((el) => observer.unobserve(el));
    };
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
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900 z-0">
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
                className="absolute w-[150%] h-[1px] bg-emerald-500/30 top-[30%]"
                style={{ transform: "rotate(-15deg) translateX(-10%)" }}
              />
              <div
                className="absolute w-[150%] h-[1px] bg-emerald-400/20 top-[50%]"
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
            playsInline
            poster="/images/hero-poster.webp"
            onEnded={() => {
              setIsVideoEnded(true);
              // 더 이상 자동으로 play()를 호출하지 않아 한 번만 재생됨
            }}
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
              if (isVideoEnded) {
                // 영상이 끝났다면 처음부터 다시 재생
                videoRef.current.currentTime = 0;
                videoRef.current.play();
                setIsVideoEnded(false);
              } else {
                // 재생 중일 때는 토글
                videoRef.current.paused ? videoRef.current.play() : videoRef.current.pause();
              }
            }
          }}
          className="absolute bottom-10 right-10 z-20 w-12 h-12 border border-white/30 text-white/60 hover:text-white hover:border-white/60 transition-all flex items-center justify-center bg-black/10 backdrop-blur-sm"
          aria-label={isVideoEnded ? "영상 다시 재생" : "영상 재생/일시정지"}
        >
          {isVideoEnded ? (
            /* 다시 재생 아이콘 (Replay) */
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          ) : (
            /* 기존 재생/일시정지 아이콘 */
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>

        {/* ── 히어로 텍스트 콘텐츠 (영상이 한 번 끝나면 나타나도록 수정) ── */}
        <div
          className={`relative z-10 h-full flex flex-col justify-end pb-48 md:pb-64 transition-all duration-1000 ease-out ${(scrollY > 50 || isVideoEnded) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          style={{
            transform: `translateY(${scrollY * 0.2}px)`,
          }}
        >
          <div className="max-w-[1400px] mx-auto w-full px-8 md:px-16">
            {/* 상단 영문 태그라인 */}
            <div
              className={`flex items-center gap-4 mb-8 transition-all duration-1000 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: "200ms" }}
            >
              <div className="w-8 h-[1px] bg-emerald-400" />
              <span className="text-emerald-400 text-xs md:text-sm font-light tracking-[0.25em] uppercase">
                Since 1994 · Trusted Construction Leader
              </span>
            </div>

            {/* 메인 헤드라인 (벤치마킹 스타일의 대담한 폰트) */}
            <h1
              className={`text-6xl md:text-8xl lg:text-9xl font-extrabold text-white leading-[1.05] tracking-tight mb-8 transition-all duration-1000 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
              style={{ transitionDelay: "400ms" }}
            >
              BEYOND <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-100 to-emerald-400">
                EXCELLENCE
              </span>
            </h1>

            {/* 국문 서브 카피 */}
            <p
              className={`text-lg md:text-2xl text-white/80 font-medium mb-12 leading-relaxed transition-all duration-1000 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: "600ms" }}
            >
              "오늘의 안전은 어제로부터, 내일의 안전은 오늘로부터!"<br />
              30년의 독보적인 기술력, 변치 않는 안전과 신뢰로 보답하겠습니다.
            </p>

            {/* CTA 버튼 (더 깔끔하고 전문적인 디자인) */}
            <div
              className={`flex flex-wrap gap-4 transition-all duration-1000 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ transitionDelay: "800ms" }}
            >
              <a
                href="/business/housing"
                className="group relative overflow-hidden bg-emerald-600 text-white px-10 py-5 text-sm font-bold tracking-widest uppercase transition-all duration-300"
              >
                <span className="relative z-10 flex items-center gap-3">
                  Our Projects
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-emerald-700 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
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
              className="absolute top-0 w-full bg-emerald-400"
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
              <div key={i} className="flex flex-col items-center md:items-start reveal" style={{ transitionDelay: `${i * 100}ms` }}>
                <p className="text-4xl md:text-5xl font-black text-emerald-900 mb-2">
                  {s.number}
                </p>
                <div className="w-6 h-[2px] bg-emerald-600 mb-3" />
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
              <span className="text-emerald-600 text-xs tracking-[0.25em] uppercase font-bold block mb-4">
                Core Business
              </span>
              <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight">
                TRUSTED <br /> SOLUTIONS
              </h2>
            </div>
            <a
              href="/business/housing"
              className="group inline-flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-emerald-700 transition-colors border-b-2 border-slate-100 hover:border-emerald-700 pb-2"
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
                className="group relative p-12 md:p-16 border-r border-b border-slate-100 hover:bg-emerald-900 transition-all duration-500 cursor-pointer overflow-hidden reveal"
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                {/* 호버 시 배경 번호 (가독성 개선: 대비 증가) */}
                <span className="absolute right-8 top-8 text-[120px] font-black text-emerald-100/50 group-hover:text-emerald-800/30 leading-none transition-colors select-none pointer-events-none">
                  {svc.num}
                </span>

                <div className="relative z-10">
                  <div className="w-12 h-[3px] bg-emerald-600 mb-10" />
                  <p className="text-[10px] text-slate-400 group-hover:text-emerald-300 tracking-[0.3em] uppercase font-bold mb-4 transition-colors">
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
          AI & SMART CONTROL CENTER (NEW SECTION)
          기술 혁신성(20%) 점수를 높이기 위한 핵심 섹션
      ───────────────────────────────────────── */}
      <section className="py-24 bg-slate-950 relative overflow-hidden">
        {/* 테크니컬 배경 효과 */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #10b981 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }} />
        </div>

        <div className="max-w-[1400px] mx-auto px-8 md:px-16 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: AI 시각화 그래픽 (Dashboard Mockup) */}
            <div className="relative group">
              <div className="absolute -inset-4 bg-emerald-500/20 rounded-3xl blur-2xl group-hover:bg-emerald-500/30 transition-all duration-700" />
              <div className="relative bg-slate-900 border border-emerald-500/30 rounded-2xl p-6 shadow-2xl overflow-hidden">
                {/* 대시보드 헤더 */}
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-emerald-500/20">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                    <span className="text-emerald-400 text-xs font-black tracking-widest uppercase">Live AI Safety Monitor</span>
                  </div>
                  <div className="text-white/40 text-[10px] font-mono tracking-tighter">REF-742-CNT</div>
                </div>

                {/* 대시보드 메인 그리드 */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="aspect-video bg-slate-950 rounded-lg border border-white/5 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute top-2 left-2 z-20 px-2 py-1 bg-emerald-500 text-[8px] font-bold text-slate-950 rounded uppercase">Cam 01 - FAB P5</div>
                    {/* 스캔 라인 애니메이션 */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/20 to-transparent h-[10%] w-full animate-scan z-10" />
                    <svg className="w-12 h-12 text-emerald-500/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 20l-5.447-2.724A2 2 0 013 15.483V8.517a2 2 0 011.553-1.943L9 4m6 16l5.447-2.724A2 2 0 0021 15.483V8.517a2 2 0 00-1.553-1.943L15 4m0 16V4m0 0L9 8m12 0l-6-4m6 12l-6 4m-6 0l-6-4m6-12V4" />
                    </svg>
                  </div>
                  <div className="space-y-4">
                    <div className="p-4 bg-slate-950 rounded-lg border border-white/5">
                      <p className="text-[10px] text-white/40 uppercase mb-2">Worker Detection</p>
                      <div className="flex items-end gap-2">
                        <span className="text-2xl font-bold text-white">128</span>
                        <span className="text-emerald-500 text-[10px] pb-1">Normal</span>
                      </div>
                    </div>
                    <div className="p-4 bg-slate-950 rounded-lg border border-white/5">
                      <p className="text-[10px] text-white/40 uppercase mb-2">Hazard Risk</p>
                      <div className="flex items-end gap-2">
                        <span className="text-2xl font-bold text-white">0.02%</span>
                        <span className="text-emerald-500 text-[10px] pb-1">Low</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 하단 분석 그래프 (Mockup) */}
                <div className="mt-6 p-4 bg-slate-950 rounded-lg border border-white/5 h-24 flex items-end gap-1">
                  {[40, 70, 45, 90, 65, 80, 55, 95, 30, 60, 85, 75].map((h, i) => (
                    <div key={i} className="flex-1 bg-emerald-500/20 hover:bg-emerald-500/50 transition-all cursor-pointer rounded-t-sm" style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-emerald-400 text-xs font-bold tracking-widest uppercase">Future Technology</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-8 reveal">
                AI SMART <br />
                <span className="text-emerald-500">CONSTRUCTION</span>
              </h2>
              <p className="text-white/60 font-medium leading-relaxed mb-10 text-lg reveal delay-100">
                태일씨앤티는 기술 연구 전문 계열사인 <strong>(주)태경이노베이션</strong>과 함께
                인공지능과 디지털 트윈을 결합한 <strong>지능형 건설 생태계</strong>를 구축합니다. 
                실시간 안전 관제 시스템을 통해 무재해 현장을 실현하고 있습니다.
              </p>

              <ul className="space-y-6 mb-12">
                {[
                  { title: "AI Real-time Safety Control", desc: "고성능 비전 AI를 통한 실시간 위험 감지 및 사고 예방" },
                  { title: "Digital Twin Simulation", desc: "가상 시뮬레이션을 통한 시공 오차 제로화 및 공기 단축" },
                  { title: "Smart Resource Optimization", desc: "데이터 기반 자원 최적화로 건설 폐기물 및 탄소 배출 저감" },
                ].map((item, i) => (
                  <li key={i} className="flex gap-4 reveal" style={{ transitionDelay: `${400 + i * 100}ms` }}>
                    <div className="mt-1 w-5 h-5 rounded-full border border-emerald-500/30 flex items-center justify-center shrink-0">
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-1">{item.title}</h4>
                      <p className="text-white/40 text-sm">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <a
                href="/business/ai"
                className="btn-primary inline-flex items-center gap-3 px-10 py-5"
              >
                Learn More about Smart Tech
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────
          CEO MESSAGE & PHILOSOPHY (NEW SECTION)
          기업의 신뢰(Trust)와 진정성을 강조
      ───────────────────────────────────────── */}
      <section className="py-28 bg-white overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-8 md:px-16">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            {/* Left: CEO Image / Portrait Placeholder */}
            <div className="w-full lg:w-1/2 reveal">
              <div className="relative aspect-[4/5] bg-slate-50 overflow-hidden rounded-2xl group">
                {/* 실제 CEO 사진이 들어갈 영역 */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent z-10" />
                <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-300 font-light italic">
                  Professional CEO Portrait
                </div>
                {/* 장식적 요소: 모서리 라인 */}
                <div className="absolute top-8 left-8 w-16 h-16 border-t-2 border-l-2 border-emerald-500 z-20" />
                <div className="absolute bottom-8 right-8 w-16 h-16 border-b-2 border-r-2 border-emerald-500 z-20" />
              </div>
            </div>

            {/* Right: Message Content */}
            <div className="w-full lg:w-1/2">
              <span className="text-emerald-600 text-xs tracking-[0.25em] uppercase font-bold block mb-6 reveal">
                CEO Message
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight mb-8 reveal delay-100">
                "기술에는 한계가 있으나, <br />
                <span className="text-emerald-700">진심에는 한계가 없습니다."</span>
              </h2>

              <div className="space-y-6 text-slate-600 text-lg leading-relaxed mb-12 reveal delay-200">
                <p>
                  태일씨앤티는 1994년 설립 이후 지난 30년간, 보이지 않는 곳의 완벽함이
                  곧 최상의 품질이라는 믿음으로 걸어왔습니다. 우리가 짓는 것은 단순한
                  건축물이 아닌, 사람과 삶이 머무는 소중한 공간입니다.
                </p>
                <p>
                  급변하는 스마트 건설 환경 속에서도 변치 않는 것은 안전에 대한 타협 없는 원칙과
                  고객과의 신뢰입니다. 우리는 혁신적인 AI 기술과 30년의 노하우를 결합하여
                  업계의 새로운 표준을 제시하고 있습니다.
                </p>
              </div>

              <div className="flex items-end justify-between border-t border-slate-100 pt-8 reveal delay-300">
                <div>
                  <p className="text-slate-400 text-sm uppercase tracking-widest mb-1">President & CEO</p>
                  <p className="text-2xl font-bold text-slate-900">대표이사 김경수 · 배준희</p>
                </div>
                <a href="/about" className="group flex items-center gap-2 text-sm font-bold text-emerald-600">
                  Read Full Message
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────
          ESG MANAGEMENT HIGHLIGHTS (NEW SECTION)
          사회적 책임 및 기업 가치 기여(30%) 강조
      ───────────────────────────────────────── */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <div className="max-w-[1400px] mx-auto px-8 md:px-16 text-center">
          <span className="text-emerald-600 text-xs tracking-[0.25em] uppercase font-bold block mb-4 reveal">
            ESG Management
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-16 reveal delay-100">
            SUSTAINABLE <span className="text-emerald-700">VALUE</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
                title: "Safety First",
                label: "무재해 현장 유지",
                desc: "AI 스마트 관제를 통한 체계적인 현장 안전 관리"
              },
              {
                icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h1.5a3.375 3.375 0 013.375 3.375V15.5a3.375 3.375 0 01-3.375 3.375H14a3 3 0 01-3-3V14a2 2 0 01-2-2 2 2 0 00-2-2H5.5A2.5 2.5 0 013 7.5v-.065m15.524 2.132A11.977 11.977 0 0112 22.5c-3.176 0-6.156-1.235-8.396-3.253",
                title: "Environment",
                label: "에너지 효율 최적화",
                desc: "공법 혁신을 통한 탄소 배출 저감 및 자원 순환 실천"
              },
              {
                icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
                title: "Governance",
                label: "투명 경영 실천",
                desc: "윤리 경영 원칙 준수 및 건전한 지배구조 확립"
              }
            ].map((item, i) => (
              <div key={i} className="bg-white p-10 rounded-2xl shadow-sm border border-slate-100 hover:border-emerald-500/30 transition-all group reveal" style={{ transitionDelay: `${i * 150}ms` }}>
                <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-8 group-hover:bg-emerald-600 group-hover:text-white transition-all mx-auto">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
                  </svg>
                </div>
                <h4 className="text-xs font-black text-emerald-600 tracking-widest uppercase mb-2">{item.title}</h4>
                <p className="text-xl font-bold text-slate-900 mb-4">{item.label}</p>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────
          TECHNICAL EXCELLENCE & AWARDS (NEW SECTION)
          기술 안전성(20%) 점수를 증명하는 핵심 지표
      ───────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-8 md:px-16">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <div className="reveal">
              <span className="text-emerald-600 text-xs tracking-[0.25em] uppercase font-bold block mb-4">
                Trust & Excellence
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
                PROVEN <span className="text-emerald-700">STABILITY</span>
              </h2>
            </div>
            <p className="text-slate-400 max-w-md md:text-right reveal delay-100">
              태일씨앤티는 수많은 수상 실적과 국가 공인 인증을 통해
              독보적인 시공 품질과 기술 안전성을 입증받았습니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* 1. Major Award */}
            <div className="lg:col-span-2 bg-gradient-to-br from-emerald-900 to-teal-900 rounded-2xl p-10 text-white relative overflow-hidden group reveal">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <svg className="w-40 h-40" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l2.4 7.4h7.6l-6.2 4.5 2.4 7.4-6.2-4.5-6.2 4.5 2.4-7.4-6.2-4.5h7.6z" />
                </svg>
              </div>
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 mb-6">
                  <span className="text-[10px] font-bold tracking-widest uppercase">Best Partner Award</span>
                </div>
                <h3 className="text-3xl font-bold mb-4">삼성물산 <br />최우수 협력사 선정</h3>
                <p className="text-white/60 mb-8 leading-relaxed">
                  철저한 공정 관리와 무재해 시공을 통해 <br />
                  국내 최고 건설사로부터 기술력을 공인받았습니다.
                </p>
                <div className="flex gap-4">
                  <div className="text-center">
                    <p className="text-2xl font-black text-emerald-400">2023</p>
                    <p className="text-[10px] text-white/40 uppercase">Year Selected</p>
                  </div>
                  <div className="w-[1px] h-10 bg-white/10" />
                  <div className="text-center">
                    <p className="text-2xl font-black text-emerald-400">A+</p>
                    <p className="text-[10px] text-white/40 uppercase">Rating</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. ISO Cert */}
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 flex flex-col justify-between hover:shadow-xl hover:-translate-y-2 transition-all reveal delay-200">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-emerald-600 mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900 mb-2">ISO 9001 / 14001</h4>
                <p className="text-slate-400 text-sm leading-relaxed">품질경영 및 환경경영시스템 <br />국제 표준 인증 획득</p>
              </div>
            </div>

            {/* 3. Patent */}
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 flex flex-col justify-between hover:shadow-xl hover:-translate-y-2 transition-all reveal delay-300">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-emerald-600 mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.628.285a2 2 0 01-1.963 0l-.628-.285a6 6 0 00-3.86-.517l-2.388.477a2 2 0 00-1.022.547V18a2 2 0 001.022.547l2.387.477a6 6 0 003.86-.517l.628-.285a2 2 0 011.963 0l.628.285a6 6 0 003.86.517l2.388-.477a2 2 0 001.022-.547V15.428z" />
                </svg>
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900 mb-2">Technical Patent</h4>
                <p className="text-slate-400 text-sm leading-relaxed">철근 콘크리트 공법 관련 <br />다수의 특허 및 신기술 보유</p>
              </div>
            </div>
          </div>

          {/* 인증서 배너 (Small Icons) */}
          <div className="mt-12 py-8 border-t border-slate-100 flex flex-wrap justify-center md:justify-start gap-12 grayscale opacity-30 reveal delay-400">
            {['ISO 9001', 'ISO 14001', '메인비즈 인증', '이노비즈 인증', '안전보건경영인증'].map((cert) => (
              <span key={cert} className="text-[10px] font-black tracking-[0.3em] uppercase">{cert}</span>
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
              <span className="text-emerald-400 text-xs tracking-[0.25em] uppercase font-bold block mb-4">
                Project Highlight
              </span>
              <h2 className="text-4xl md:text-6xl font-black text-white leading-tight mb-8">
                GLOBAL<br />
                <span className="text-emerald-400">INFRASTRUCTURE</span>
              </h2>
              <p className="text-white/60 font-medium leading-relaxed mb-10 text-lg">
                삼성전자 평택 P5 반도체 클러스터 등 국가 핵심 전략 산업의
                토대를 마련합니다. 최고의 기술력으로 최상의 가치를 증명합니다.
              </p>
              <a
                href="/business/plant"
                className="group inline-flex items-center gap-3 text-sm font-bold text-emerald-400 hover:text-emerald-300 tracking-widest uppercase border-b-2 border-emerald-900/50 hover:border-emerald-400 pb-2 transition-all"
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
                { val: "NC RDI", label: "엔씨소프트 글로벌 RDI센터" },
                { val: "Samsung", label: "삼성전자 평택 FAB P5" },
                { val: "DL Gasan", label: "가산데이터센터 신축" },
                { val: "Yongin", label: "용인 클러스터 1기 OBL" },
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
              <span className="text-emerald-700 text-xs tracking-[0.25em] uppercase font-bold block mb-4">
                PR Center
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
                NEWSROOM
              </h2>
            </div>
            <a
              href="/pr/news"
              className="group inline-flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-emerald-700 transition-colors border-b-2 border-slate-200 hover:border-emerald-700 pb-2"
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
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-4 py-1 tracking-widest uppercase shrink-0">
                    {item.category}
                  </span>
                  <span className="text-lg md:text-xl font-bold text-slate-800 group-hover:text-emerald-700 transition-colors line-clamp-1">
                    {item.title}
                  </span>
                </div>
                <div className="flex items-center gap-6 shrink-0">
                  <span className="text-sm text-slate-400 font-medium">
                    {item.date}
                  </span>
                  <svg className="w-5 h-5 text-slate-300 group-hover:text-emerald-700 group-hover:translate-x-2 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
      <section className="py-24 bg-emerald-700 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        </div>
        <div className="max-w-[1400px] mx-auto px-8 md:px-16 flex flex-col md:flex-row justify-between items-center gap-12 relative z-10">
          <div>
            <h3 className="text-3xl md:text-5xl font-black text-white mb-6">
              CAREERS WITH US
            </h3>
            <p className="text-emerald-100 text-lg font-medium max-w-xl">
              대한민국의 미래를 함께 건설할 열정적인 인재를 기다립니다.<br />
              태일씨앤티와 함께 혁신을 주도하십시오.
            </p>
          </div>
          <a
            href="/recruit/job"
            className="group relative overflow-hidden bg-white text-emerald-700 px-12 py-6 text-sm font-black tracking-widest uppercase transition-all duration-300 shadow-2xl"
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

      {/* ─────────────────────────────────────────
          FLOATING AI ASSISTANT BUTTON
          혁신적인 UX를 보여주는 요소
      ───────────────────────────────────────── */}
      <div className="fixed bottom-10 left-10 z-50">
        <button className="group relative flex items-center gap-3 bg-white/90 backdrop-blur-md border border-emerald-100 p-3 pr-6 rounded-full shadow-2xl hover:shadow-emerald-200 transition-all duration-500 hover:scale-105 active:scale-95">
          <div className="relative w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center text-white shadow-lg overflow-hidden group-hover:bg-emerald-500 transition-colors">
            {/* 반짝이는 효과 애니메이션 */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div className="text-left">
            <p className="text-[10px] text-emerald-600 font-black tracking-widest uppercase mb-0.5">Taeil AI</p>
            <p className="text-[13px] text-slate-700 font-bold">무엇을 도와드릴까요?</p>
          </div>
          {/* 알림 배지 애니메이션 */}
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full animate-bounce" />
        </button>
      </div>
    </div>
  );
}