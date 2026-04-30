import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Tag, ChevronRight } from 'lucide-react';
import { RECENT_NEWS } from '../../constants';

const NewsSection: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl font-bold text-trust-blue mb-2">Recent News & Updates</h2>
            <p className="text-slate-500">Stay informed about the latest immigration policy changes and service updates.</p>
          </div>
          <button className="flex items-center gap-2 text-trust-blue font-bold hover:text-sky-blue transition-colors">
            View All News <ChevronRight size={20} />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {RECENT_NEWS.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-1 border-b border-slate-100 hover:border-sky-blue transition-all"
            >
              <div className="flex flex-col gap-4 py-4">
                <div className="flex items-center gap-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <span className="flex items-center gap-1.5"><Calendar size={14} /> {item.date}</span>
                  <span className="flex items-center gap-1.5 px-2 py-0.5 bg-slate-50 rounded text-trust-blue group-hover:bg-sky-blue group-hover:text-white transition-colors"><Tag size={12} /> {item.category}</span>
                </div>
                <h3 className="text-xl font-bold text-trust-blue group-hover:text-sky-blue transition-colors leading-snug cursor-pointer">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-500 line-clamp-2">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...
                </p>
                <div className="flex items-center gap-2 text-sm font-bold text-trust-blue group-hover:underline mt-2 cursor-pointer">
                  Read more
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
