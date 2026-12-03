/**
 * Daily Interesting Facts & Unlockable Achievement Badges
 */

export const DAILY_FACTS = {
  'early-explorers': [
    {
      id: 'df-ee-1',
      title: 'Octopuses Have Three Hearts!',
      fact: 'An octopus swims in the blue sea with three little hearts and eight wiggly arms!',
      emoji: '🐙',
      category: 'Nature & Animals',
    },
    {
      id: 'df-ee-2',
      title: 'Rainbows Are Full Circles',
      fact: 'From high up in an airplane, a rainbow looks like a giant colorful ring in the sky!',
      emoji: '🌈',
      category: 'Science & Technology',
    },
    {
      id: 'df-ee-3',
      title: 'Bees Dance to Talk',
      fact: 'Honeybees do a happy wiggle dance to show their friends where yummy flowers are hiding!',
      emoji: '🐝',
      category: 'Nature & Animals',
    },
  ],
  'junior-discoverers': [
    {
      id: 'df-jd-1',
      title: 'A Day on Venus Is Longer Than Its Year',
      fact: 'Venus spins so slowly that it finishes one full trip around the Sun before it finishes spinning once!',
      emoji: '🪐',
      category: 'Space & Universe',
    },
    {
      id: 'df-jd-2',
      title: 'Bananas Are Naturally Slightly Glowing Under UV',
      fact: 'Ripe bananas glow a soft bright blue under ultraviolet light because of how chlorophyll breaks down!',
      emoji: '🍌',
      category: 'Amazing Facts',
    },
    {
      id: 'df-jd-3',
      title: 'Sea Otters Hold Hands While Sleeping',
      fact: 'Sea otters wrap up in kelp and hold paws so the ocean waves do not drift them apart while they nap!',
      emoji: '🦦',
      category: 'Nature & Animals',
    },
  ],
  'knowledge-seekers': [
    {
      id: 'df-ks-1',
      title: 'Trees Communicate Underground via Fungi',
      fact: 'Forests share nutrients and chemical warning signals through mycorrhizal fungal networks often called the "Wood Wide Web".',
      emoji: '🌲',
      category: 'Nature & Animals',
    },
    {
      id: 'df-ks-2',
      title: 'Hot Water Can Sometimes Freeze Faster Than Cold Water',
      fact: 'Known as the Mpemba effect, under specific conditions warm water cools and crystallizes faster due to evaporation and convection currents.',
      emoji: '❄️',
      category: 'Science & Technology',
    },
    {
      id: 'df-ks-3',
      title: 'The Eiffel Tower Grows Taller in Summer',
      fact: 'Thermal expansion makes the puddle-iron structure expand on hot Paris afternoons, adding up to 15 centimeters to its height.',
      emoji: '🗼',
      category: 'Amazing Facts',
    },
  ],
  'young-scholars': [
    {
      id: 'df-ys-1',
      title: 'Human DNA Shares ~60% Sequence Homology with Bananas',
      fact: 'Fundamental cellular machinery—such as DNA replication, ATP synthesis, and cell-cycle regulation—was conserved across a billion years of eukaryotic evolution.',
      emoji: '🧬',
      category: 'Science & Technology',
    },
    {
      id: 'df-ys-2',
      title: 'Neutron Stars Spin Hundreds of Times per Second',
      fact: 'Conservation of angular momentum during a supernova core collapse accelerates millisecond pulsars up to ~716 rotations per second.',
      emoji: '🌌',
      category: 'Space & Universe',
    },
    {
      id: 'df-ys-3',
      title: 'Oxford University Predates the Aztec Empire',
      fact: 'Teaching at Oxford began around 1096 CE, more than three centuries before the Triple Alliance founded Tenochtitlan’s imperial peak in 1428 CE.',
      emoji: '📜',
      category: 'History & Culture',
    },
  ],
};

export function getFactOfTheDay(ageTier) {
  const list = DAILY_FACTS[ageTier] || DAILY_FACTS['junior-discoverers'];
  const dayIndex = new Date().getDate() % list.length;
  return list[dayIndex];
}

export const BADGES = [
  {
    id: 'first-step',
    title: 'First Step',
    description: 'Complete your very first lesson or quiz on INTELLECTA.',
    emoji: '🌱',
    color: '#4CAF7D',
    bgSoft: '#E6F9EE',
    requirementText: '1 completed topic',
  },
  {
    id: 'star-collector',
    title: 'Star Collector',
    description: 'Earn 50 knowledge stars through reading and quizzes.',
    emoji: '⭐',
    color: '#E8A825',
    bgSoft: '#FFF5D9',
    requirementText: '50+ stars earned',
  },
  {
    id: 'quiz-whiz',
    title: 'Quiz Whiz',
    description: 'Score 100% on any topic quiz or daily challenge.',
    emoji: '🧠',
    color: '#7C69EF',
    bgSoft: '#EDE8FF',
    requirementText: '1 perfect quiz score',
  },
  {
    id: 'streak-master',
    title: 'Streak Master',
    description: 'Keep an active learning streak going across multiple days.',
    emoji: '🔥',
    color: '#F59E42',
    bgSoft: '#FFF2DF',
    requirementText: '3+ day streak',
  },
  {
    id: 'category-explorer',
    title: 'Category Explorer',
    description: 'Explore and complete topics across 5 different learning categories.',
    emoji: '🧭',
    color: '#3D8CE0',
    bgSoft: '#E7F4FF',
    requirementText: '5 categories explored',
  },
  {
    id: 'daily-champion',
    title: 'Daily Champion',
    description: 'Complete today’s Daily Knowledge Challenge.',
    emoji: '🏆',
    color: '#EC5CA4',
    bgSoft: '#FFEAF4',
    requirementText: 'Complete 1 Daily Challenge',
  },
  {
    id: 'polymath',
    title: 'Polymath Master',
    description: 'Complete topics across all 10 INTELLECTA categories.',
    emoji: '👑',
    color: '#6B5BE2',
    bgSoft: '#EDE8FF',
    requirementText: 'All 10 categories explored',
  },
  {
    id: 'galaxy-scholar',
    title: 'Galaxy Scholar',
    description: 'Reach 150 stars and complete 6 or more topics.',
    emoji: '🚀',
    color: '#2C9A94',
    bgSoft: '#E3FAF9',
    requirementText: '150+ stars & 6 topics',
  },
];
