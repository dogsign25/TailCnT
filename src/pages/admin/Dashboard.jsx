export default function Dashboard() {
  const stats = [
    { label: "Total News", value: "128", trend: "+12", color: "text-emerald-600" },
    { label: "Active Projects", value: "42", trend: "0", color: "text-blue-600" },
    { label: "Pending Reviews", value: "5", trend: "-2", color: "text-orange-600" },
    { label: "Total Visits", value: "1.2k", trend: "+15%", color: "text-slate-900" },
  ];

  return (
    <div className="space-y-12 animate-fadeIn">
      <div>
        <h2 className="text-4xl font-black text-slate-900 tracking-tighter mb-2">Welcome Back, Admin</h2>
        <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Overview of Taeil C&T Digital Presence</p>
      </div>

      <div className="grid md:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-8 border-b-4 border-slate-900 shadow-sm hover:shadow-xl transition-all group">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">{stat.label}</p>
            <div className="flex items-end justify-between">
              <span className={`text-4xl font-black ${stat.color}`}>{stat.value}</span>
              <span className={`text-[10px] font-black p-1 ${
                stat.trend.startsWith('+') ? 'text-emerald-500 bg-emerald-50' : 'text-red-500 bg-red-50'
              }`}>
                {stat.trend}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        <div className="bg-white p-10 border border-slate-100 shadow-sm">
          <h3 className="text-xl font-black text-slate-900 mb-8 uppercase tracking-widest">Recent Activity</h3>
          <div className="space-y-6">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="flex gap-6 pb-6 border-b border-slate-50 last:border-0">
                <div className="w-12 h-12 bg-emerald-50 flex items-center justify-center text-emerald-600 font-black">
                  {i + 1}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">New project added: 삼성전자 평택 P5</p>
                  <p className="text-[10px] text-slate-400 font-black uppercase mt-1">2 hours ago · By System</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900 p-10 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-xl font-black mb-8 uppercase tracking-widest">System Status</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-400">Database Connection</span>
                <span className="text-[10px] bg-emerald-500 text-white px-2 py-0.5 font-black uppercase">Online</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-400">Content Server</span>
                <span className="text-[10px] bg-emerald-500 text-white px-2 py-0.5 font-black uppercase">Online</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-400">Backup System</span>
                <span className="text-[10px] bg-orange-500 text-white px-2 py-0.5 font-black uppercase">Syncing</span>
              </div>
            </div>
          </div>
          <div className="absolute right-[-10%] bottom-[-10%] text-[100px] text-white/5 font-black select-none pointer-events-none">
            STAT
          </div>
        </div>
      </div>
    </div>
  );
}
