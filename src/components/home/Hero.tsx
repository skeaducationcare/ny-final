import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="bg-official-teal pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-white"
        >
          <div className="flex items-center gap-3 mb-8">
            <span className="h-3 w-3 rounded-full bg-green-400"></span>
            <span className="text-sm font-bold uppercase tracking-widest opacity-80">Portal Status: Ready</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
            Welcome to the Immigration Portal
          </h1>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
