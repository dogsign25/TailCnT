import { useState } from "react";

const initialProjects = [
  { id: 1, title: "용인 Cluster 1기 OBL", category: "Plant", status: "In Progress", client: "SK하이닉스" },
  { id: 2, title: "평택 P5 RC공사 2공구", category: "Plant", status: "In Progress", client: "삼성전자" },
  { id: 3, title: "만도 NEXT M", category: "Medical", status: "Completed", client: "만도" },
  { id: 4, title: "가산 데이터센터", category: "Office", status: "In Progress", client: "DL건설" },
];

export default function ProjectAdmin() {
  const [projects, setProjects] = useState(initialProjects);

  const toggleStatus = (id) => {
    setProjects(projects.map(p => 
      p.id === id 
        ? { ...p, status: p.status === "In Progress" ? "Completed" : "In Progress" } 
        : p
    ));
  };

  return (
    <div className="space-y-12">
      <div>
        <h2 className="text-4xl font-black text-slate-900 tracking-tighter mb-2">Project Management</h2>
        <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Manage construction status and project visibility</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {projects.map((project) => (
          <div key={project.id} className="bg-white p-8 shadow-sm border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-8 group hover:border-emerald-500/50 transition-all">
            <div className="flex-1 flex gap-8 items-center">
              <span className="text-[10px] font-black text-slate-200 tabular-nums">#{project.id}</span>
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 px-2 py-0.5">
                    {project.category}
                  </span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                    {project.client}
                  </span>
                </div>
                <h3 className="text-xl font-black text-slate-900 tracking-tight">{project.title}</h3>
              </div>
            </div>

            <div className="flex items-center gap-12 shrink-0">
              <div className="text-center">
                <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-2">Status</p>
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${project.status === "In Progress" ? "bg-orange-500 animate-pulse" : "bg-emerald-500"}`}></span>
                  <span className="text-xs font-black uppercase tracking-widest text-slate-900">{project.status}</span>
                </div>
              </div>
              
              <div className="flex gap-4">
                <button 
                  onClick={() => toggleStatus(project.id)}
                  className="px-6 py-3 border-2 border-slate-900 text-[10px] font-black uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all"
                >
                  Toggle Status
                </button>
                <button className="px-6 py-3 bg-slate-100 text-[10px] font-black uppercase tracking-widest hover:bg-slate-200 transition-all">
                  Edit Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-emerald-50 p-10 text-center">
        <p className="text-emerald-700 font-bold text-sm">Need to add a new category or bulk update projects?</p>
        <button className="mt-4 text-[10px] font-black uppercase tracking-[0.3em] text-emerald-900 border-b-2 border-emerald-900 pb-1 hover:text-emerald-600 hover:border-emerald-600 transition-all">
          Contact IT Support
        </button>
      </div>
    </div>
  );
}
