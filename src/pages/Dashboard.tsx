import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import PerformanceStats from '../components/dashboard/PerformanceStats';
import PerformanceChart from '../components/dashboard/PerformanceChart';
import RecentMissions from '../components/dashboard/RecentMissions';
import VoiceLibrary from '../components/dashboard/VoiceLibrary';
import CrmIntegration from '../components/dashboard/CrmIntegration';
import { callsData, conversionRateData, voiceTypeData, interactionTimeData } from '../data/chartData';

const Dashboard: React.FC = () => {
  useEffect(() => {
    // Animation pour le titre au chargement de la page
    const animateHeading = () => {
      const heading = document.querySelector('.main-heading');
      if (heading) {
        heading.classList.add('animate-in');
      }
    };
    
    setTimeout(animateHeading, 300);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="mb-12 text-center"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <motion.h1 
              className="text-3xl sm:text-4xl font-bold text-gray-900 main-heading mb-2"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              Dashboard CallBot Pro
            </motion.h1>
            <motion.p 
              className="text-gray-600 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              Suivez les performances de votre solution d'appels automatisés et optimisez vos campagnes en temps réel.
            </motion.p>
          </motion.div>

          <motion.div
            className="mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            <PerformanceStats />
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
          >
            <PerformanceChart 
              type="line"
              title="Évolution des appels"
              labels={callsData.labels}
              datasets={callsData.datasets}
              height={300}
            />
            <PerformanceChart 
              type="bar"
              title="Taux de conversion mensuel"
              labels={conversionRateData.labels}
              datasets={conversionRateData.datasets}
              height={300}
            />
          </motion.div>

          <motion.div 
            className="mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1 }}
          >
            <RecentMissions />
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.2 }}
          >
            <PerformanceChart 
              type="bar"
              title="Performance par type de voix"
              labels={voiceTypeData.labels}
              datasets={voiceTypeData.datasets}
              height={300}
            />
            <PerformanceChart 
              type="bar"
              title="Distribution de la durée d'appels"
              labels={interactionTimeData.labels}
              datasets={interactionTimeData.datasets}
              height={300}
            />
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.4 }}
          >
            <CrmIntegration />
            <motion.div
              className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl shadow-lg p-6 text-white relative overflow-hidden"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white rounded-full opacity-10"></div>
              <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-64 h-64 bg-white rounded-full opacity-10"></div>
              
              <h2 className="text-2xl font-bold mb-4">Optimisez vos performances</h2>
              <p className="mb-6 text-blue-100">
                Avec notre analyse avancée basée sur l'IA, identifiez les facteurs de succès de vos campagnes et améliorez vos taux de conversion.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="bg-white/20 p-2 rounded-lg mr-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold">Analyse des taux de conversion</h3>
                    <p className="text-sm text-blue-100">Identifiez les moments-clés de conversion</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="bg-white/20 p-2 rounded-lg mr-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold">Planification intelligente</h3>
                    <p className="text-sm text-blue-100">Programmez les appels aux moments optimaux</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="bg-white/20 p-2 rounded-lg mr-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold">Alertes personnalisées</h3>
                    <p className="text-sm text-blue-100">Recevez des notifications sur les KPI critiques</p>
                  </div>
                </div>
              </div>
              
              <motion.button 
                className="mt-6 px-6 py-2 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Activer l'analyse avancée
              </motion.button>
            </motion.div>
          </motion.div>

          <motion.div 
            className="mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.6 }}
          >
            <VoiceLibrary />
          </motion.div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Dashboard;
