import React, { useState } from 'react';
import { mapProjects } from './mapData';

const regions = [
  { id: 'seoul', name: 'Seoul', path: "M110,135 L120,135 L125,145 L115,155 L105,150 Z" }, // Simplified Seoul
  // ... I will use a better approach for the SVG path to make it look professional
];

export default function ProjectMap() {
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [filter, setFilter] = useState('All');
  const [hoveredProject, setHoveredProject] = useState(null);

  const filteredProjects = mapProjects.filter(p =>
    filter === 'All' || p.category === filter
  );

  return (
    <div className="flex flex-col lg:flex-row gap-12 animate-fadeIn min-h-[700px]">
      {/* LEFT: MAP VIEW */}
      <div className="lg:w-3/5 bg-slate-950 rounded-3xl p-12 relative overflow-hidden shadow-2xl border border-white/5">
        <div className="absolute top-10 left-10 z-10">
          <span className="text-emerald-500 text-[10px] font-black tracking-[0.4em] uppercase block mb-2">Footprint</span>
          <h2 className="text-3xl font-black text-white tracking-tighter">PROJECT <span className="text-emerald-500">MAP</span></h2>
        </div>

        {/* MAP SVG CONTAINER */}
        <div className="relative aspect-[3/4] w-full max-w-[500px] mx-auto mt-20">
          <svg viewBox="0 0 400 600" className="w-full h-full drop-shadow-2xl">
            {/* Background South Korea SVG (Stylized) */}
            <g fill="#1e293b" stroke="#334155" strokeWidth="1">
              {/* This is a simplified stylized map of KR */}
              <path d="M100,50 L250,50 L300,150 L350,300 L300,500 L150,550 L50,450 L30,200 Z" className="transition-all duration-700" />
              {/* Regions borders - abstracting for premium feel */}
              <line x1="100" y1="180" x2="330" y2="180" strokeOpacity="0.3" />
              <line x1="100" y1="350" x2="330" y2="350" strokeOpacity="0.3" />
            </g>

            {/* PROJECT MARKERS */}
            {filteredProjects.map((p) => (
              <g
                key={p.id}
                onMouseEnter={() => setHoveredProject(p)}
                onMouseLeave={() => setHoveredProject(null)}
                className="cursor-pointer"
              >
                {/* Ripple Effect */}
                <circle
                  cx={`${p.coords.x}%`}
                  cy={`${p.coords.y}%`}
                  r="12"
                  className={`fill-emerald-500/20 animate-ping ${p.status === 'In Progress' ? 'fill-orange-500/20' : 'fill-emerald-500/20'}`}
                />
                {/* Core Marker */}
                <circle
                  cx={`${p.coords.x}%`}
                  cy={`${p.coords.y}%`}
                  r="6"
                  className={`transition-all duration-300 ${hoveredProject?.id === p.id ? 'scale-150 r-8' : ''
                    } ${p.status === 'In Progress' ? 'fill-orange-500' : 'fill-emerald-500'}`}
                  stroke="white"
                  strokeWidth="2"
                />
              </g>
            ))}
          </svg>

          {/* HOVER TOOLTIP */}
          {hoveredProject && (
            <div
              className="absolute bg-white p-4 shadow-2xl border-l-4 border-emerald-500 z-30 pointer-events-none"
              style={{
                left: `${hoveredProject.coords.x}%`,
                top: `${hoveredProject.coords.y}%`,
                transform: 'translate(-50%, -120%)'
              }}
            >
              <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-1">{hoveredProject.category}</p>
              <p className="text-sm font-black text-slate-900 whitespace-nowrap">{hoveredProject.title}</p>
              <p className="text-[10px] text-slate-400 font-bold uppercase">{hoveredProject.location}</p>
            </div>
          )}
        </div>

        {/* MAP LEGEND */}
        <div className="absolute bottom-10 left-10 flex gap-6">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-orange-500" />
            <span className="text-[10px] text-white/40 font-black uppercase tracking-widest">In Progress</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-emerald-500" />
            <span className="text-[10px] text-white/40 font-black uppercase tracking-widest">Completed</span>
          </div>
        </div>
      </div>

      {/* RIGHT: LIST VIEW */}
      <div className="lg:w-2/5 flex flex-col gap-8">
        {/* FILTERS */}
        <div className="flex flex-wrap gap-3">
          {['All', 'Housing', 'Plant', 'Office', 'Retail'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-3 text-[10px] font-black uppercase tracking-widest transition-all ${filter === cat
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-400 border border-slate-100 hover:border-slate-900 hover:text-slate-900'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* PROJECT LIST */}
        <div className="flex-1 overflow-y-auto pr-4 space-y-4 max-h-[600px] custom-scrollbar">
          {filteredProjects.map((p) => (
            <div
              key={p.id}
              onMouseEnter={() => setHoveredProject(p)}
              onMouseLeave={() => setHoveredProject(null)}
              className={`p-8 bg-white border border-slate-100 transition-all duration-500 group cursor-pointer ${hoveredProject?.id === p.id ? 'border-emerald-500 translate-x-2' : ''
                }`}
            >
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">
                  {p.category}
                </span>
                <span className={`text-[10px] font-black px-2 py-0.5 uppercase ${p.status === 'In Progress' ? 'bg-orange-50 text-orange-600' : 'bg-emerald-50 text-emerald-600'
                  }`}>
                  {p.status}
                </span>
              </div>
              <h3 className="text-xl font-black text-slate-900 group-hover:text-emerald-700 transition-colors mb-4">
                {p.title}
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[10px] text-slate-300 uppercase font-black block mb-1">Location</span>
                  <p className="text-xs font-bold text-slate-600">{p.location}</p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-300 uppercase font-black block mb-1">Client</span>
                  <p className="text-xs font-bold text-slate-600">{p.client}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* STATS */}
        <div className="bg-slate-900 p-8 rounded-2xl text-white">
          <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-6">Regional Summary</p>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <p className="text-3xl font-black">{filteredProjects.length}</p>
              <p className="text-[10px] text-white/40 uppercase font-bold">Total Highlighted</p>
            </div>
            <div>
              <p className="text-3xl font-black text-orange-500">
                {filteredProjects.filter(p => p.status === 'In Progress').length}
              </p>
              <p className="text-[10px] text-white/40 uppercase font-bold">In Progress</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
