import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home } from 'lucide-react';

const Breadcrumbs: React.FC = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  return (
    <div className="bg-slate-50 border-b border-slate-200">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center text-xs font-semibold uppercase tracking-wider text-slate-500">
        <Link to="/" className="flex items-center gap-1 hover:text-trust-blue transition-colors">
          <Home size={14} /> Home
        </Link>
        {pathnames.map((value, index) => {
          const to = `/${pathnames.slice(0, index + 1).join('/')}`;
          const isLast = index === pathnames.length - 1;

          return (
            <span key={to} className="breadcrumb-item flex items-center">
              {isLast ? (
                <span className="text-trust-blue font-bold">{value.replace(/-/g, ' ')}</span>
              ) : (
                <Link to={to} className="hover:text-trust-blue transition-colors">
                  {value.replace(/-/g, ' ')}
                </Link>
              )}
            </span>
          );
        })}
      </nav>
    </div>
  );
};

export default Breadcrumbs;
