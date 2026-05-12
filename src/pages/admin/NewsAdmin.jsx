import { useState } from "react";

const initialNews = [
  { id: 1, category: "수상", title: "삼성물산 공사수행 역량평가 최우수상", date: "2026.03.23", status: "Published" },
  { id: 2, category: "행사소식", title: "한국청소년육성회 금천지구회 장학금 수여", date: "2025.12.16", status: "Published" },
  { id: 3, category: "행사소식", title: "김경수 대표님 KIBA 서울 회장 취임", date: "2025.12.09", status: "Draft" },
];

export default function NewsAdmin() {
  const [news, setNews] = useState(initialNews);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-12">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tighter mb-2">News Management</h2>
          <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Create and update corporate news articles</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-emerald-600 text-white px-8 py-4 text-xs font-black uppercase tracking-widest hover:bg-emerald-700 transition-all shadow-lg"
        >
          Add New Post
        </button>
      </div>

      <div className="bg-white border-b-4 border-slate-900 shadow-xl overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-900 text-white">
              <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest">ID</th>
              <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest">Category</th>
              <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest">Title</th>
              <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest">Date</th>
              <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest">Status</th>
              <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {news.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50 transition-colors group">
                <td className="px-8 py-6 text-sm font-bold text-slate-400 tabular-nums">{item.id}</td>
                <td className="px-8 py-6">
                  <span className="bg-slate-100 text-slate-600 text-[10px] font-black px-3 py-1 uppercase tracking-widest">
                    {item.category}
                  </span>
                </td>
                <td className="px-8 py-6 text-sm font-black text-slate-800">{item.title}</td>
                <td className="px-8 py-6 text-sm font-bold text-slate-400 tabular-nums">{item.date}</td>
                <td className="px-8 py-6">
                  <span className={`text-[10px] font-black px-2 py-0.5 uppercase tracking-widest ${
                    item.status === "Published" ? "bg-emerald-50 text-emerald-600" : "bg-orange-50 text-orange-600"
                  }`}>
                    {item.status}
                  </span>
                </td>
                <td className="px-8 py-6 text-right space-x-4">
                  <button className="text-[10px] font-black uppercase tracking-widest text-blue-600 hover:underline">Edit</button>
                  <button className="text-[10px] font-black uppercase tracking-widest text-red-600 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mock Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-white max-w-2xl w-full p-12 shadow-2xl relative">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-8 right-8 text-slate-300 hover:text-slate-900 transition-colors"
            >
              ✕
            </button>
            <h3 className="text-3xl font-black text-slate-900 mb-8 tracking-tighter">Add Corporate News</h3>
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Category</label>
                  <select className="w-full px-6 py-4 bg-slate-50 border-0 text-sm font-bold outline-none">
                    <option>수상</option>
                    <option>행사소식</option>
                    <option>공고</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Publish Date</label>
                  <input type="text" placeholder="2026.05.12" className="w-full px-6 py-4 bg-slate-50 border-0 text-sm font-bold outline-none" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Title</label>
                <input type="text" placeholder="Article Title" className="w-full px-6 py-4 bg-slate-50 border-0 text-sm font-bold outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Description</label>
                <textarea rows="4" placeholder="Brief summary of the news" className="w-full px-6 py-4 bg-slate-50 border-0 text-sm font-bold outline-none resize-none"></textarea>
              </div>
              <div className="pt-6 flex gap-4">
                <button className="flex-1 bg-slate-900 text-white py-5 font-black tracking-widest uppercase hover:bg-emerald-600 transition-all">Publish Post</button>
                <button onClick={() => setIsModalOpen(false)} className="flex-1 border-2 border-slate-900 py-5 font-black tracking-widest uppercase hover:bg-slate-50 transition-all">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
