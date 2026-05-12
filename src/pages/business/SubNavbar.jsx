import React from 'react';
import { NavLink } from 'react-router-dom';

const subMenus = [
  { name: '전체', slug: 'all', path: '/business/all' },
  { name: '주택', slug: 'housing', path: '/business/housing' },
  { name: '업무시설', slug: 'office', path: '/business/office' },
  { name: '교육/의료', slug: 'medical', path: '/business/medical' },
  { name: '플랜트', slug: 'plant', path: '/business/plant' },
  { name: '초고층', slug: 'highrise', path: '/business/highrise' },
  { name: '판매시설', slug: 'retail', path: '/business/retail' },
  { name: '기타', slug: 'etc', path: '/business/etc' },
  { name: '프로젝트 맵', slug: 'map', path: '/business/map' },
];

function SubNavbar() {
  return (
    <nav className="flex flex-wrap gap-x-16 gap-y-8 border-b-2 border-slate-900 pb-10 mb-20">
      {subMenus.map((menu) => (
        <NavLink
          key={menu.slug}
          to={menu.path}
          className={({ isActive }) => 
            `text-lg transition-all duration-300 relative cursor-pointer py-2 tracking-[0.2em] uppercase ${
              isActive 
                ? "text-emerald-600 font-black" 
                : "text-slate-300 font-black hover:text-slate-900"
            }`
          }
        >
          {({ isActive }) => (
            <>
              {menu.name}
              {isActive && (
                <span className="absolute bottom-[-10px] left-0 w-full h-[6px] bg-emerald-600 z-10" />
              )}
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}

export default SubNavbar;