export const callsData = {
  labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep'],
  datasets: [
    {
      label: 'Appels réalisés',
      data: [1200, 1900, 1500, 2500, 2100, 3100, 2800, 3500, 3482],
      borderColor: '#3B82F6',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      fill: true,
    },
    {
      label: 'Conversions',
      data: [320, 480, 410, 590, 640, 780, 710, 850, 864],
      borderColor: '#10B981',
      backgroundColor: 'rgba(16, 185, 129, 0.1)',
      fill: true,
    }
  ],
};

export const conversionRateData = {
  labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep'],
  datasets: [
    {
      label: 'Taux de conversion (%)',
      data: [22.5, 24.1, 23.8, 22.9, 25.2, 24.8, 24.6, 25.7, 24.8],
      borderColor: '#10B981',
      backgroundColor: '#10B981',
    }
  ],
};

export const voiceTypeData = {
  labels: ['Femme - Standard', 'Homme - Standard', 'Femme - Régional', 'Homme - Régional', 'Femme - Étranger', 'Homme - Étranger'],
  datasets: [
    {
      label: 'Taux de conversion par type de voix (%)',
      data: [26.4, 23.2, 25.7, 22.1, 21.5, 20.8],
      backgroundColor: [
        'rgba(244, 114, 182, 0.7)',
        'rgba(59, 130, 246, 0.7)',
        'rgba(248, 167, 197, 0.7)',
        'rgba(142, 183, 246, 0.7)',
        'rgba(252, 231, 243, 0.7)',
        'rgba(224, 242, 254, 0.7)',
      ],
      borderWidth: 1,
    }
  ],
};

export const interactionTimeData = {
  labels: ['Moins de 1 min', '1-2 min', '2-3 min', '3-4 min', 'Plus de 4 min'],
  datasets: [
    {
      label: 'Nombre d\'appels',
      data: [850, 1260, 940, 320, 112],
      backgroundColor: [
        'rgba(59, 130, 246, 0.7)',
        'rgba(16, 185, 129, 0.7)',
        'rgba(245, 158, 11, 0.7)',
        'rgba(239, 68, 68, 0.7)',
        'rgba(124, 58, 237, 0.7)',
      ],
      borderWidth: 1,
    }
  ],
};
