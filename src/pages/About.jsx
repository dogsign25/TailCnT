import { useEffect, useState } from "react";
import OptimizedImage from "../components/OptimizedImage";

export default function About() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    // 스크롤 리빌 관찰자 설정
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("active");
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll(".reveal");
    revealElements.forEach((el) => observer.observe(el));

    return () => revealElements.forEach((el) => observer.unobserve(el));
  }, []);

  return (
    <main className="bg-white overflow-hidden">
      {/* 서브 히어로 섹션 */}
      <section className="relative pt-64 pb-32 bg-slate-950 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ 
            backgroundImage: `radial-gradient(circle at 2px 2px, #10b981 1px, transparent 0)`,
            backgroundSize: '60px 60px' 
          }} />
        </div>
        <div className="max-w-[1400px] mx-auto px-8 md:px-16 relative z-10">
          <span className={`text-emerald-400 text-xs tracking-[0.4em] uppercase font-black block mb-8 transition-all duration-1000 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
            About Us
          </span>
          <h2 className={`text-5xl md:text-8xl font-black text-white leading-[1.1] tracking-tight transition-all duration-1000 delay-200 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            신뢰와 기술로 <br />
            <span className="text-emerald-500">더 나은 미래</span>를 건설합니다.
          </h2>
        </div>
      </section>

      {/* CEO 메시지 본문 */}
      <section className="py-24 md:py-32">
        <div className="max-w-[1400px] mx-auto px-8 md:px-16">
          <div className="grid lg:grid-cols-12 gap-16 md:gap-24 items-start">
            
            {/* 왼쪽: 이미지 영역 */}
            <div className="lg:col-span-5 reveal">
              <div className="relative aspect-[3/4] bg-slate-100 overflow-hidden group shadow-2xl">
                <div className="absolute inset-0 bg-slate-200 flex items-center justify-center text-slate-400 font-bold italic tracking-widest text-xs uppercase">
                  CEO Portrait Image
                </div>
                {/* 데코레이션 */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 -translate-y-1/2 translate-x-1/2 rounded-full" />
                <div className="absolute bottom-12 left-12 w-20 h-20 border-b-4 border-l-4 border-emerald-500/40" />
              </div>
              <div className="mt-12 text-right">
                <p className="text-emerald-600 text-xs font-black uppercase tracking-[0.3em] mb-3">President & CEO</p>
                <h4 className="text-4xl font-black text-slate-900 tracking-tighter">김경수 · 배준희</h4>
              </div>
            </div>

            {/* 오른쪽: 인사말 본문 */}
            <div className="lg:col-span-7 pt-4">
              <div className="space-y-12">
                <div className="space-y-8 reveal">
                  <h3 className="text-3xl md:text-5xl text-slate-900 font-black leading-tight tracking-tight">
                    태일씨앤티는 <span className="text-emerald-600">1994년 설립</span> 이래 <br />
                    건설 시공의 정점을 향해 달려왔습니다.
                  </h3>
                  <div className="w-24 h-[6px] bg-emerald-500" />
                </div>

                <div className="space-y-8 text-slate-600 text-lg md:text-xl font-medium leading-[1.8] tracking-tight reveal delay-200">
                  <p>
                    우리가 짓는 모든 건축물의 기초는 단순한 콘크리트가 아닙니다. 
                    지난 30여 년간 쌓아온 현장의 노하우와 안전에 대한 타협 없는 원칙, 
                    그리고 고객과의 약속이 태일의 진짜 기초입니다.
                  </p>
                  
                  <p>
                    급변하는 건설 환경 속에서도 우리는 최신 공법 연구를 멈추지 않으며, 
                    디지털 기술을 접목한 정밀 시공으로 업계의 새로운 기준을 제시하고 있습니다. 
                    사람이 머무는 공간이기에, 우리는 보이지 않는 곳까지 완벽함을 추구합니다.
                  </p>

                  <p>
                    태일씨앤티의 기술력은 단순히 건물을 올리는 것에 그치지 않고, 
                    그 안에서 삶을 영위할 사람들의 안전과 행복을 지탱하는 가치가 될 것입니다. 
                    언제나 변치 않는 정직한 시공으로 보답하겠습니다.
                  </p>
                </div>

                {/* 하단 강조 문구 */}
                <div className="pt-16 border-t-2 border-slate-900 flex gap-10 items-start reveal delay-400">
                  <span className="text-8xl leading-none text-emerald-200 font-serif -mt-4">“</span>
                  <p className="text-2xl md:text-3xl text-slate-900 font-black italic leading-tight tracking-tighter">
                    기술에는 한계가 있을 수 있으나, <br />
                    품질에 대한 진심에는 한계가 없어야 합니다.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

