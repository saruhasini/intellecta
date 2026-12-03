/**
 * All 10 Learning Categories in INTELLECTA
 */

export const CATEGORIES = [
  {
    id: 'world-knowledge',
    title: 'World Knowledge',
    shortDesc: 'Continents, landmarks, traditions, and how our world connects.',
    icon: 'Globe',
    color: '#4C9BE8',
    bgSoft: '#E7F4FF',
    emoji: '🌍',
  },
  {
    id: 'science-tech',
    title: 'Science & Technology',
    shortDesc: 'Experiments, energy, inventions, coding, and how things work.',
    icon: 'Atom',
    color: '#3EB89A',
    bgSoft: '#E0F9F2',
    emoji: '🔬',
  },
  {
    id: 'history-culture',
    title: 'History & Culture',
    shortDesc: 'Ancient civilizations, art, inventions, and inspiring stories.',
    icon: 'Landmark',
    color: '#E07A5F',
    bgSoft: '#FFEDE8',
    emoji: '🏛️',
  },
  {
    id: 'sports',
    title: 'Sports',
    shortDesc: 'Teamwork, Olympic spirit, rules of the game, and movement.',
    icon: 'Trophy',
    color: '#F59E42',
    bgSoft: '#FFF2DF',
    emoji: '⚽',
  },
  {
    id: 'english-vocabulary',
    title: 'English Vocabulary',
    shortDesc: 'Expressive words, word roots, idioms, and storytelling power.',
    icon: 'BookOpen',
    color: '#7C69EF',
    bgSoft: '#EDE8FF',
    emoji: '📖',
  },
  {
    id: 'current-affairs',
    title: 'Current Affairs',
    shortDesc: 'Verified global news, climate progress, and modern breakthroughs.',
    icon: 'Newspaper',
    color: '#2C9A94',
    bgSoft: '#E3FAF9',
    emoji: '🗞️',
  },
  {
    id: 'geography',
    title: 'Geography',
    shortDesc: 'Mountains, rivers, oceans, ecosystems, and reading maps.',
    icon: 'Compass',
    color: '#3B9E6D',
    bgSoft: '#E6F9EE',
    emoji: '🧭',
  },
  {
    id: 'nature-animals',
    title: 'Nature & Animals',
    shortDesc: 'Amazing habitats, pollinators, ocean creatures, and biodiversity.',
    icon: 'Leaf',
    color: '#4CAF7D',
    bgSoft: '#E8FAEF',
    emoji: '🦋',
  },
  {
    id: 'space-universe',
    title: 'Space & Universe',
    shortDesc: 'Planets, stars, black holes, rockets, and cosmic mysteries.',
    icon: 'Rocket',
    color: '#5B68E6',
    bgSoft: '#EAEFFF',
    emoji: '🚀',
  },
  {
    id: 'amazing-facts',
    title: 'Amazing Facts',
    shortDesc: 'Mind-bending records, strange science, and surprising wonders.',
    icon: 'Sparkles',
    color: '#EC5CA4',
    bgSoft: '#FFEAF4',
    emoji: '✨',
  },
];

export function getCategoryById(id) {
  return CATEGORIES.find((cat) => cat.id === id) || CATEGORIES[0];
}
