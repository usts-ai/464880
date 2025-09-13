import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Voice {
  id: string;
  name: string;
  gender: 'male' | 'female';
  language: string;
  accent: string;
  preview: string;
  tags: string[];
  rating: number;
}

const VoiceLibrary: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>('all');

  const voices: Voice[] = [
    {
      id: 'v1',
      name: 'Thomas',
      gender: 'male',
      language: 'Français',
      accent: 'Standard',
      preview: 'https://example.com/audio/thomas.mp3',
      tags: ['professionnel', 'clair', 'formel'],
      rating: 4.8
    },
    {
      id: 'v2',
      name: 'Sophie',
      gender: 'female',
      language: 'Français',
      accent: 'Standard',
      preview: 'https://example.com/audio/sophie.mp3',
      tags: ['chaleureuse', 'amicale', 'naturelle'],
      rating: 4.9
    },
    {
      id: 'v3',
      name: 'Marc',
      gender: 'male',
      language: 'Français',
      accent: 'Suisse',
      preview: 'https://example.com/audio/marc.mp3',
      tags: ['calme', 'posé', 'rassurant'],
      rating: 4.5
    },
    {
      id: 'v4',
      name: 'Claire',
      gender: 'female',
      language: 'Français',
      accent: 'Canadien',
      preview: 'https://example.com/audio/claire.mp3',
      tags: ['dynamique', 'jeune', 'énergique'],
      rating: 4.7
    },
    {
      id: 'v5',
      name: 'Antoine',
      gender: 'male',
      language: 'Français',
      accent: 'Belge',
      preview: 'https://example.com/audio/antoine.mp3',
      tags: ['sérieux', 'confiant', 'mature'],
      rating: 4.6
    }
  ];

  const filteredVoices = filter === 'all' 
    ? voices 
    : voices.filter(voice => voice.gender === filter);

  const togglePlay = (id: string) => {
    if (isPlaying === id) {
      setIsPlaying(null);
    } else {
      setIsPlaying(id);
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
        <h2 className="text-lg font-bold text-gray-800">Bibliothèque de Voix</h2>
        <div className="flex space-x-2">
          <motion.button 
            className={`px-3 py-1 text-sm rounded-full ${filter === 'all' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700'}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setFilter('all')}
          >
            Toutes
          </motion.button>
          <motion.button 
            className={`px-3 py-1 text-sm rounded-full ${filter === 'male' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700'}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setFilter('male')}
          >
            Hommes
          </motion.button>
          <motion.button 
            className={`px-3 py-1 text-sm rounded-full ${filter === 'female' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700'}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setFilter('female')}
          >
            Femmes
          </motion.button>
        </div>
      </div>

      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {filteredVoices.map((voice) => (
          <motion.div 
            key={voice.id}
            className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            variants={item}
            whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
          >
            <div className="flex items-center mb-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${voice.gender === 'male' ? 'bg-blue-100 text-blue-600' : 'bg-pink-100 text-pink-600'}`}>
                {voice.gender === 'male' ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                )}
              </div>
              <div className="ml-3">
                <h3 className="font-medium text-gray-800">{voice.name}</h3>
                <p className="text-sm text-gray-500">{voice.language} • {voice.accent}</p>
              </div>
            </div>

            <div className="flex flex-wrap mb-3 gap-1">
              {voice.tags.map(tag => (
                <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <svg 
                    key={i} 
                    xmlns="http://www.w3.org/2000/svg" 
                    className={`h-4 w-4 ${i < Math.floor(voice.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                    viewBox="0 0 20 20" 
                    fill="currentColor"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
                <span className="ml-1 text-xs text-gray-600">{voice.rating}</span>
              </div>

              <motion.button
                className={`p-2 rounded-full ${isPlaying === voice.id ? 'bg-red-500 text-white' : 'bg-blue-500 text-white'}`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => togglePlay(voice.id)}
              >
                {isPlaying === voice.id ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h4a1 1 0 001-1V8a1 1 0 00-1-1H8z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                  </svg>
                )}
              </motion.button>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div 
        className="mt-6 text-center"
        whileHover={{ scale: 1.05 }}
      >
        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors">
          Ajouter une nouvelle voix
        </button>
      </motion.div>
    </motion.div>
  );
};

export default VoiceLibrary;
