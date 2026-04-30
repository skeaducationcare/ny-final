import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { JOURNEY_STEPS } from '../../constants';

const JourneyCards: React.FC = () => {
  const renderTitle = (title: string) => {
    // Logic to highlight the 'action' or 'status' part of the title in red
    const highlightWords = ['ansøge', 'venter svar', 'fået svar', 'forlænge', 'ændrer sig'];
    let highlightedTitle: React.ReactNode = title;
    
    for (const word of highlightWords) {
      if (title.toLowerCase().includes(word.toLowerCase())) {
        const regex = new RegExp(`(${word})`, 'gi');
        const parts = title.split(regex);
        highlightedTitle = parts.map((part, i) => 
          part.toLowerCase() === word.toLowerCase() 
            ? <span key={i} className="text-official-red">{part}</span> 
            : part
        );
        break;
      }
    }

    return highlightedTitle;
  };

  return (
    <section className="py-2 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-2 relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {JOURNEY_STEPS.map((step, index) => {
          const borderOpacity = 0.15 * (index + 1);
          return (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Link
                to={step.path}
                className="group h-full flex flex-col p-8 md:p-12 bg-white hover:bg-slate-50 transition-all relative border border-slate-100 shadow-sm"
              >
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-xl md:text-2xl font-bold text-official-teal leading-tight">
                    {renderTitle(step.title)}
                  </h3>
                  <Icons.ArrowRight size={32} strokeWidth={2.5} className="text-official-teal transition-transform group-hover:translate-x-2" />
                </div>
                <p className="text-base text-slate-600 leading-relaxed max-w-lg mb-4">
                  {step.description}
                </p>
                
                {/* Visual accent left line matches screenshot style - always visible */}
                <div 
                  className="absolute left-0 top-0 bottom-0 w-2.5 transition-all group-hover:w-3" 
                  style={{ backgroundColor: `rgba(5, 80, 108, ${borderOpacity})` }}
                />
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default JourneyCards;
