import React from 'react';

function Location() {
  return (
    <main className="pt-32 pb-40 bg-white">
      {/* 상단 타이틀 */}
      <section className="max-w-[1600px] mx-auto px-12 mb-32 animate-fadeIn">
        <div className="border-b-2 border-slate-900 pb-12">
          <span className="text-emerald-600 text-xs tracking-[0.3em] uppercase mb-6 block font-black">Location</span>
          <h2 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight">
            태일씨앤티로 <br />
            <span className="text-emerald-600">오시는 길</span>입니다.
          </h2>
        </div>
      </section>

      {/* 지도 영역 */}
      <section className="max-w-[1600px] mx-auto px-12 mb-20">
        <div className="w-full h-[600px] bg-slate-100 relative group overflow-hidden border-2 border-slate-900 shadow-2xl">
          {/* 실제 지도 API 연동 시 이 부분을 지도의 container로 사용하세요 */}
          <div className="absolute inset-0 flex items-center justify-center bg-[url('https://api.vworld.kr/2.0/thumbnails/realtimes/126.8824/37.4795.jpg')] bg-cover bg-center opacity-90 group-hover:scale-105 transition-transform duration-1000">
            {/* 임시 마커 디자인 */}
            <div className="relative flex flex-col items-center">
              <div className="bg-slate-900 text-white px-8 py-4 shadow-2xl rounded-sm mb-6 border border-emerald-500/50">
                <span className="font-black text-sm tracking-tight">태일씨앤티 (한라원앤원타워)</span>
              </div>
              <div className="w-6 h-6 bg-emerald-500 rounded-full border-4 border-white shadow-lg animate-bounce"></div>
            </div>
          </div>
          
          {/* 지도 컨트롤 UI */}
          <div className="absolute right-10 top-10 flex flex-col gap-3">
            {['+', '-', 'R'].map((btn) => (
              <button key={btn} className="w-14 h-14 bg-white shadow-2xl flex items-center justify-center text-xl font-black hover:bg-emerald-500 hover:text-white transition-all">
                {btn}
              </button>
            ))}
          </div>
        </div>
        
        <div className="mt-6 flex justify-end">
          <button className="text-slate-400 border-b border-slate-200 pb-1 text-[15px] hover:text-emerald-600 hover:border-emerald-600 transition-all">
            지도 크게보기
          </button>
        </div>
      </section>

      {/* 주소 및 연락처 정보 */}
      <section className="max-w-[1600px] mx-auto px-12">
        <div className="grid md:grid-cols-2 gap-20 border-t-2 border-slate-900 pt-24">
          <div>
            <h3 className="text-3xl font-black text-slate-900 mb-12">ADDRESS</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-10">
                <span className="text-emerald-600 w-24 font-black uppercase text-xs tracking-widest mt-1">HQ</span>
                <p className="text-2xl text-slate-800 font-bold leading-tight tracking-tight">
                  서울시 금천구 가산디지털2로 101 <br />
                  한라원앤원타워 B동 17층 1701호
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-3xl font-black text-slate-900 mb-12">CONTACT</h3>
            <div className="space-y-10">
              <div className="flex items-center gap-10">
                <span className="text-emerald-600 w-24 font-black uppercase text-xs tracking-widest">Tel</span>
                <span className="text-4xl text-slate-900 font-black tracking-tight tabular-nums">070.8897.0761</span>
              </div>
              <div className="flex items-center gap-10">
                <span className="text-emerald-600 w-24 font-black uppercase text-xs tracking-widest">Fax</span>
                <span className="text-4xl text-slate-900 font-black tracking-tight tabular-nums">02.2101.2141</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 교통수단 안내 */}
      <section className="max-w-[1600px] mx-auto px-12 mt-40">
        <div className="bg-slate-950 p-16 grid md:grid-cols-3 gap-16 text-center border-t-4 border-emerald-500">
          <div>
            <span className="text-emerald-400 block mb-6 text-sm font-black tracking-widest uppercase">Subway</span>
            <p className="text-white text-lg font-bold">1·7호선 가산디지털단지역 <br /> 4번 출구 도보 10분</p>
          </div>
          <div>
            <span className="text-emerald-400 block mb-6 text-sm font-black tracking-widest uppercase">Bus</span>
            <p className="text-white text-lg font-bold">가산디지털단지역 하차 <br /> 일반 21, 571, 652번 등</p>
          </div>
          <div>
            <span className="text-emerald-400 block mb-6 text-sm font-black tracking-widest uppercase">Car</span>
            <p className="text-white text-lg font-bold">한라원앤원타워 B동 <br />지하 무료 주차 가능</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Location;