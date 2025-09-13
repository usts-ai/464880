import React from 'react';
import { motion } from 'framer-motion';

interface Integration {
  id: string;
  name: string;
  logo: string;
  status: 'connected' | 'disconnected' | 'pending';
  lastSync: string;
  recordsCount: number;
}

const CrmIntegration: React.FC = () => {
  const integrations: Integration[] = [
    {
      id: 'int1',
      name: 'Salesforce',
      logo: 'https://images.pexels.com/photos/18169163/pexels-photo-18169163.jpeg',
      status: 'connected',
      lastSync: 'Il y a 5 minutes',
      recordsCount: 3452
    },
    {
      id: 'int2',
      name: 'HubSpot',
      logo: 'https://images.pexels.com/photos/5849596/pexels-photo-5849596.jpeg',
      status: 'connected',
      lastSync: 'Il y a 1 heure',
      recordsCount: 2187
    },
    {
      id: 'int3',
      name: 'Microsoft Dynamics',
      logo: 'https://images.pexels.com/photos/5849537/pexels-photo-5849537.jpeg',
      status: 'pending',
      lastSync: 'En attente',
      recordsCount: 0
    },
    {
      id: 'int4',
      name: 'Zoho CRM',
      logo: 'https://images.pexels.com/photos/18613589/pexels-photo-18613589.jpeg',
      status: 'disconnected',
      lastSync: 'Non connecté',
      recordsCount: 0
    }
  ];

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'connected':
        return (
          <span className="flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>
            Connecté
          </span>
        );
      case 'pending':
        return (
          <span className="flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
            <span className="w-2 h-2 bg-yellow-500 rounded-full mr-1"></span>
            En cours
          </span>
        );
      case 'disconnected':
        return (
          <span className="flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
            <span className="w-2 h-2 bg-gray-500 rounded-full mr-1"></span>
            Déconnecté
          </span>
        );
      default:
        return null;
    }
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0 }
  };

  return (
    <motion.div 
      className="bg-white rounded-xl shadow-lg p-6"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-bold text-gray-800">Intégrations CRM</h2>
        <motion.button 
          className="px-4 py-1 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors flex items-center"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          Ajouter
        </motion.button>
      </div>

      <motion.div 
        className="space-y-4"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {integrations.map((integration) => (
          <motion.div 
            key={integration.id} 
            className="flex items-center justify-between bg-gray-50 p-4 rounded-lg border border-gray-100"
            variants={item}
            whileHover={{ y: -3, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
          >
            <div className="flex items-center">
              <div className="w-10 h-10 rounded overflow-hidden">
                <img 
                  src={integration.logo} 
                  alt={`${integration.name} logo`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="ml-3">
                <h3 className="font-medium text-gray-800">{integration.name}</h3>
                <div className="flex items-center space-x-2">
                  {getStatusBadge(integration.status)}
                  {integration.status === 'connected' && (
                    <p className="text-xs text-gray-500">
                      Dernière synchro: {integration.lastSync}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              {integration.status === 'connected' && (
                <div className="text-right mr-4">
                  <p className="text-sm font-semibold text-gray-800">{integration.recordsCount.toLocaleString()}</p>
                  <p className="text-xs text-gray-500">Contacts</p>
                </div>
              )}
              
              <motion.button
                className={`p-2 rounded-lg ${
                  integration.status === 'connected' ? 'bg-gray-100 text-gray-700' : 
                  integration.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 
                  'bg-blue-100 text-blue-700'
                }`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                {integration.status === 'connected' ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2h-1.528A6 6 0 004 9.528V4z" />
                    <path fillRule="evenodd" d="M8 10a4 4 0 00-3.446 6.032l-1.261 1.26a1 1 0 101.414 1.415l1.261-1.261A4 4 0 108 10zm-2 4a2 2 0 114 0 2 2 0 01-4 0z" clipRule="evenodd" />
                  </svg>
                ) : integration.status === 'pending' ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </motion.button>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default CrmIntegration;
