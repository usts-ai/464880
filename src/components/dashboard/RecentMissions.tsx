import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Mission {
  id: string;
  name: string;
  status: 'active' | 'completed' | 'pending' | 'failed';
  type: string;
  date: string;
  progress: number;
  calls: number;
  conversions: number;
}

const RecentMissions: React.FC = () => {
  const [missions] = useState<Mission[]>([
    {
      id: 'M-1001',
      name: 'Campagne promotionnelle janvier',
      status: 'active',
      type: 'Qualification',
      date: '15/01/2025',
      progress: 68,
      calls: 250,
      conversions: 47
    },
    {
      id: 'M-1002',
      name: 'Suivi clients VIP',
      status: 'completed',
      type: 'Suivi',
      date: '10/01/2025',
      progress: 100,
      calls: 80,
      conversions: 35
    },
    {
      id: 'M-1003',
      name: 'Invitation webinaire produit',
      status: 'pending',
      type: 'Événement',
      date: '25/01/2025',
      progress: 0,
      calls: 0,
      conversions: 0
    },
    {
      id: 'M-1004',
      name: 'Relance factures impayées',
      status: 'active',
      type: 'Recouvrement',
      date: '08/01/2025',
      progress: 42,
      calls: 120,
      conversions: 25
    },
    {
      id: 'M-1005',
      name: 'Enquête satisfaction Q4',
      status: 'failed',
      type: 'Sondage',
      date: '02/01/2025',
      progress: 23,
      calls: 45,
      conversions: 3
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'failed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'En cours';
      case 'completed': return 'Terminée';
      case 'pending': return 'En attente';
      case 'failed': return 'Échec';
      default: return status;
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
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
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
        <h2 className="text-lg font-bold text-gray-800">Missions Récentes</h2>
        <motion.button 
          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Voir toutes les missions
        </motion.button>
      </div>

      <div className="overflow-x-auto">
        <motion.table 
          className="min-w-full" 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <thead>
            <tr className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
              <th className="px-4 py-3">Mission</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Statut</th>
              <th className="px-4 py-3">Progression</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {missions.map((mission) => (
              <motion.tr 
                key={mission.id} 
                variants={item}
                whileHover={{ backgroundColor: "#f9fafb" }}
              >
                <td className="px-4 py-4">
                  <div>
                    <div className="font-medium text-gray-900">{mission.name}</div>
                    <div className="text-xs text-gray-500">ID: {mission.id}</div>
                  </div>
                </td>
                <td className="px-4 py-4 text-sm text-gray-700">{mission.type}</td>
                <td className="px-4 py-4 text-sm text-gray-700">{mission.date}</td>
                <td className="px-4 py-4">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(mission.status)}`}>
                    {getStatusText(mission.status)}
                  </span>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center">
                    <div className="w-32 bg-gray-200 rounded-full h-2.5 mr-2">
                      <motion.div 
                        className={`h-2.5 rounded-full ${
                          mission.status === 'failed' 
                            ? 'bg-red-500' 
                            : mission.status === 'completed'
                              ? 'bg-green-500'
                              : 'bg-blue-500'
                        }`}
                        initial={{ width: '0%' }}
                        whileInView={{ width: `${mission.progress}%` }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        viewport={{ once: true }}
                      />
                    </div>
                    <span className="text-xs text-gray-600 font-medium">{mission.progress}%</span>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="flex space-x-2">
                    <motion.button
                      className="p-1.5 rounded-full text-gray-600 hover:bg-gray-100"
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                        <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                      </svg>
                    </motion.button>
                    <motion.button
                      className="p-1.5 rounded-full text-gray-600 hover:bg-gray-100"
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                      </svg>
                    </motion.button>
                    <motion.button
                      className="p-1.5 rounded-full text-gray-600 hover:bg-gray-100"
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                    </motion.button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </motion.table>
      </div>
    </motion.div>
  );
};

export default RecentMissions;
