import React from 'react';
import { Crown } from 'lucide-react';
import { motion } from 'motion/react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    'Kontakt os',
    'Ord og begreber',
    'Arbejdsgivere og uddannelsessteder',
    'Bestil tid',
    'Om nyidanmark',
    'For samarbejdspartnere',
    'Nyheder',
    'Cookies',
    'Presse',
    'Tal og statistik',
    'Lovstof',
    'Tilgængelighedserklæring'
  ];

  const agencies = [
    'Udlændingestyrelsen',
    'Styrelsen for International Rekruttering og Integration (SIRI)'
  ];

  return (
    <motion.footer 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="bg-footer-bg text-official-teal pt-12 pb-16"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 text-[11px]">
        {/* Main Footer Links */}
        <nav className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4 mb-16">
          <ul className="space-y-4">
            {footerLinks.slice(0, 4).map((link) => (
              <li key={link}>
                <a href="#" className="font-bold hover:underline transition-all">
                  {link}
                </a>
              </li>
            ))}
          </ul>
          <ul className="space-y-4">
            {footerLinks.slice(4, 8).map((link) => (
              <li key={link}>
                <a href="#" className="font-bold hover:underline transition-all">
                  {link}
                </a>
              </li>
            ))}
          </ul>
          <ul className="space-y-4">
            {footerLinks.slice(8).map((link) => (
              <li key={link}>
                <a href="#" className="font-bold hover:underline transition-all">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Agency Information */}
        <div className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
            {agencies.map((agency, index) => (
              <React.Fragment key={agency}>
                <div className="flex flex-col gap-1">
                   <h4 className="font-bold">{agency}</h4>
                </div>
                {index === 0 && <div className="hidden md:block w-px h-4 bg-official-teal/30"></div>}
              </React.Fragment>
            ))}
          </div>

          {/* Crown Icon / Government Logo */}
          <div className="pt-4">
            <Crown size={42} strokeWidth={1.2} className="text-official-teal opacity-60" />
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-official-teal/10 opacity-70">
          <p>© {currentYear} ny i danmark. Alle rettigheder forbeholdes.</p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
