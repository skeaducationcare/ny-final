import React from 'react';
import { motion } from 'motion/react';
import Layout from '../components/layout/Layout';
import Hero from '../components/home/Hero';
import JourneyCards from '../components/home/JourneyCards';
import NewsSection from '../components/home/NewsSection';

const Home: React.FC = () => {
  return (
    <Layout>
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="bg-official-teal text-white pt-1 pb-10 border-b border-white/5"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[14px] md:text-[16px] font-medium max-w-2xl leading-relaxed opacity-90">
            Den officielle portal for udlændinge, der ønsker at besøge, bo eller arbejde i Danmark eller Grønland.
          </p>
        </div>
      </motion.section>
      <JourneyCards />
      <NewsSection />
    </Layout>
  );
};

export default Home;
