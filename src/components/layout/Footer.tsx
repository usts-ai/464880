import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const footerLinks = [
    {
      title: 'Produits',
      links: ['Callbot Pro', 'Callbot Standard', 'Intégration CRM', 'Voix personnalisées', 'Analytics']
    },
    {
      title: 'Entreprise',
      links: ['À propos', 'Équipe', 'Carrières', 'Contactez-nous', 'Blog']
    },
    {
      title: 'Support',
      links: ['Centre d\'aide', 'Documentation', 'Status', 'Tarifs', 'Formations']
    },
    {
      title: 'Légal',
      links: ['Conditions générales', 'Politique de confidentialité', 'Mentions légales', 'RGPD', 'Cookies']
    }
  ];

  return (
    <motion.footer 
      className="bg-[#0D2149] text-white mt-16 py-12"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            <motion.div 
              className="flex items-center space-x-2 mb-4"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#007BFF]" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 2a8 8 0 100 16 8 8 0 000-16zm0 14a6 6 0 110-12 6 6 0 010 12zm-1-5a1 1 0 011-1h2a1 1 0 110 2h-2a1 1 0 01-1-1zm1-3a1 1 0 100 2 1 1 0 000-2z" clipRule="evenodd" />
                </svg>
              </div>
              <h2 className="text-xl font-bold">CallBot Pro</h2>
            </motion.div>
            <p className="text-gray-300 mb-4">
              Solution innovante de callbot 100% locale et prête à l'emploi. 
              Interactions automatisées via synthèse vocale naturelle pour une expérience client optimale.
            </p>
            <div className="flex space-x-4">
              {['facebook', 'twitter', 'linkedin', 'instagram'].map((social) => (
                <motion.a 
                  key={social} 
                  href="#" 
                  className="bg-[#1A3A6C] hover:bg-[#007BFF] p-2 rounded-full"
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </motion.a>
              ))}
            </div>
          </div>

          {footerLinks.map((column) => (
            <div key={column.title}>
              <h3 className="text-lg font-semibold mb-4 text-[#40E0D0]">{column.title}</h3>
              <ul className="space-y-2">
                {column.links.map((link) => (
                  <li key={link}>
                    <motion.a 
                      href="#" 
                      className="text-gray-300 hover:text-white transition-colors duration-200"
                      whileHover={{ x: 5 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-700 mt-10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} CallBot Pro. Tous droits réservés.
          </p>
          <div className="flex space-x-4">
            <motion.select 
              className="bg-[#1A3A6C] text-gray-300 text-sm px-3 py-1 rounded-md border border-gray-700"
              whileHover={{ scale: 1.05 }}
            >
              <option value="fr">Français</option>
              <option value="en">English</option>
              <option value="es">Español</option>
            </motion.select>
            <motion.select 
              className="bg-[#1A3A6C] text-gray-300 text-sm px-3 py-1 rounded-md border border-gray-700"
              whileHover={{ scale: 1.05 }}
            >
              <option value="eur">EUR €</option>
              <option value="usd">USD $</option>
            </motion.select>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
