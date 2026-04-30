import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { MAIN_MENU } from '../../constants';
import { ChevronRight } from 'lucide-react';

const Sidebar: React.FC = () => {
  const location = useLocation();
  const rootPath = `/${location.pathname.split('/')[1]}`;
  
  const activeMenu = MAIN_MENU.find(item => item.path === rootPath);

  if (!activeMenu || !activeMenu.children) return null;

  return (
    <aside className="w-full lg:w-72 flex-shrink-0">
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm sticky top-8">
        <div className="bg-trust-blue px-6 py-5 text-white">
          <h3 className="font-bold text-sm uppercase tracking-widest">{activeMenu.title}</h3>
        </div>
        <nav className="py-2">
          {activeMenu.children.map((child) => (
            <NavLink
              key={child.path}
              to={child.path}
              className={({ isActive }) =>
                `flex items-center justify-between px-6 py-4 text-sm font-medium transition-all border-l-4 ${
                  isActive
                    ? 'bg-sky-blue/5 text-trust-blue border-sky-blue'
                    : 'text-slate-500 border-transparent hover:text-trust-blue hover:bg-slate-50'
                }`
              }
            >
              {child.title}
              <ChevronRight size={14} className="opacity-50" />
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="mt-8 bg-slate-50 p-6 rounded-lg border border-slate-200">
        <h4 className="font-bold text-trust-blue text-sm mb-4">Contact Support</h4>
        <p className="text-xs text-slate-500 mb-4 leading-relaxed">Need help with this specific category? Our advisors are ready to assist you.</p>
        <button className="w-full py-2 bg-white border border-slate-200 text-trust-blue text-xs font-bold rounded hover:bg-slate-50 transition-colors uppercase tracking-widest">
          Get Help
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
