export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 pt-32 pb-16 border-t border-white/5 relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-8 md:px-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 mb-24">
          <div>
            <h2 className="text-white text-4xl font-black mb-10 tracking-tighter italic">
              TAEIL <span className="text-emerald-500">CNT</span>
            </h2>
            <p className="max-w-md mb-12 leading-relaxed text-lg font-bold tracking-tight text-slate-500">
              우리는 정직과 신뢰를 바탕으로 사람을 위한 가치를 짓습니다. <br />
              전문건설산업의 새로운 기준, 태일씨앤티가 열어갑니다.
            </p>
            <div className="flex gap-4">
              <button className="w-12 h-12 bg-white/5 flex items-center justify-center hover:bg-emerald-600 transition-all">
                <span className="text-xs font-black">FB</span>
              </button>
              <button className="w-12 h-12 bg-white/5 flex items-center justify-center hover:bg-emerald-600 transition-all">
                <span className="text-xs font-black">IN</span>
              </button>
              <button className="w-12 h-12 bg-white/5 flex items-center justify-center hover:bg-emerald-600 transition-all">
                <span className="text-xs font-black">YT</span>
              </button>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h4 className="text-emerald-500 font-black mb-8 uppercase tracking-[0.3em] text-xs">Contact Us</h4>
              <ul className="space-y-4 text-lg font-bold text-white tabular-nums">
                <li>T. 070-8897-0761</li>
                <li>F. 02-2101-2141</li>
                <li>E. recruit@taeilcnt.co.kr</li>
              </ul>
            </div>
            <div>
              <h4 className="text-emerald-500 font-black mb-8 uppercase tracking-[0.3em] text-xs">Headquarters</h4>
              <p className="text-lg font-bold text-white leading-tight">
                서울시 금천구 가산디지털2로 101 <br />
                한라원앤원타워 B동 17층 1701호
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-black tracking-[0.2em] uppercase">
          <p className="text-slate-600">© {new Date().getFullYear()} TAEILCNT. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-10">
            <span className="hover:text-emerald-400 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-emerald-400 cursor-pointer transition-colors">Terms of Use</span>
            <a href="/admin" className="hover:text-emerald-400 cursor-pointer transition-colors">Admin Access</a>
          </div>
        </div>
      </div>
      {/* 배경 장식 */}
      <div className="absolute right-[-5%] top-[-10%] text-[300px] text-white/5 font-black select-none pointer-events-none tracking-tighter">
        TAEIL
      </div>
    </footer>
  );
}
