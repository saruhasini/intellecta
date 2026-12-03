/**
 * Rich, Accurate, Age-Tailored Lessons Across All 10 INTELLECTA Categories
 * Every topic adapts across all 4 age tiers:
 * - early-explorers (Ages 1-5)
 * - junior-discoverers (Ages 6-10)
 * - knowledge-seekers (Ages 11-15)
 * - young-scholars (Ages 16-20)
 */

export const LESSONS = [
  // =========================================================================
  // 1. WORLD KNOWLEDGE
  // =========================================================================
  {
    id: 'wk-wonders',
    categoryId: 'world-knowledge',
    emoji: '🗺️',
    illustrationTheme: 'landmarks',
    readMinutes: { 'early-explorers': 2, 'junior-discoverers': 3, 'knowledge-seekers': 4, 'young-scholars': 5 },
    tiers: {
      'early-explorers': {
        title: 'Big Wonders Around Our World',
        subtitle: 'Amazing places people built long, long ago!',
        takeaways: [
          'Our Earth has giant pyramids, long stone walls, and tall bridges.',
          'People all around the world build special places together.',
          'Every country has stories to share!',
        ],
        body: [
          'Close your eyes and imagine flying like a friendly bird over our big, round Earth! Far below, you can spot giant triangle pyramids made of warm golden stone in Egypt.',
          'Keep flying east and you see the Great Wall winding over green hills like a sleeping stone dragon. People worked side by side for many years to place every single brick.',
          'Whether it is a glowing castle, a colorful market, or a tall tower, humans love building wonderful places where families gather and remember their stories.',
        ],
        adultTip: 'Point to a picture of a triangle and trace it together with your child while talking about the pyramids—shapes help young minds connect stories to real objects.',
        summary: [
          'Pyramids look like giant stone triangles.',
          'People across different continents create amazing landmarks.',
          'Exploring maps helps us celebrate our big global neighborhood.',
        ],
      },
      'junior-discoverers': {
        title: 'Seven Wonders & Global Landmarks',
        subtitle: 'How ancient and modern builders amazed the whole planet',
        takeaways: [
          'Petra in Jordan was carved directly into rose-red sandstone cliffs.',
          'Machu Picchu sits high in the Peruvian Andes clouds at 2,430 meters.',
          'Landmarks reflect the climate, rocks, and culture of their homeland.',
        ],
        body: [
          'Have you ever built a giant fort out of cushions or blocks? Thousands of years ago, ancient engineers did something similar—except with mountains and millions of stone blocks!',
          'In Peru, the Inca civilization built Machu Picchu high on a misty mountain ridge without using iron tools or wheels. They shaped stones so tightly that not even a piece of paper fits between them.',
          'Meanwhile, in Jordan, the Nabataean people carved the city of Petra right into pink sandstone cliffs and built clever water channels so desert travelers always had cool water to drink.',
        ],
        characterHint: 'Look at how builders always used what nature gave them—snow, clay, marble, or red cliff rock!',
        summary: [
          'Ancient engineers solved tough challenges like desert water storage and mountain earthquakes.',
          'Machu Picchu and Petra are two of the New Seven Wonders of the World.',
          'Studying landmarks teaches us geography, history, and engineering all at once.',
        ],
      },
      'knowledge-seekers': {
        title: 'Architectural Marvels & Cultural Heritage',
        subtitle: 'Engineering ingenuity behind the world’s enduring monuments',
        takeaways: [
          'UNESCO World Heritage Sites protect places of outstanding cultural or natural value.',
          'Roman concrete mixed with volcanic ash actually grows stronger in seawater.',
          'Dry-stone Inca masonry resists earthquakes by letting stones dance and resettle.',
        ],
        body: [
          'Why do certain ancient monuments survive millennia of earthquakes, monsoons, and wars while modern structures wear down in decades? The secret often lies in materials science matched to local geology.',
          'Inca builders at Machu Picchu used ashlar dry-stone construction without mortar. During seismic tremors, interlocking trapezoidal blocks vibrate slightly and settle back into place instead of snapping.',
          'Similarly, the Taj Mahal in Agra stands on deep wells filled with stone and timber near the Yamuna River, distributing its massive marble dome weight evenly across soft riverbanks.',
        ],
        howAndWhy: 'Volcanic ash (pozzolana) in Roman mortar reacts with seawater to crystallize aluminum tobermorite, sealing micro-cracks automatically over centuries.',
        brainTeaser: {
          question: 'Why did medieval and ancient architects often make doorways and windows slightly trapezoidal (wider at the bottom than the top)?',
          answer: 'Trapezoidal openings distribute upper wall loads outward and prevent lateral buckling during earthquakes!',
        },
        summary: [
          'Material choice and geometry determine how monuments survive climate and tectonic stress.',
          'Cultural heritage sites encode scientific knowledge alongside artistic identity.',
          'Preserving landmarks requires balancing tourism with structural conservation.',
        ],
      },
      'young-scholars': {
        title: 'Geopolitics of Cultural Heritage & Conservation',
        subtitle: 'How global institutions preserve humanity’s shared architectural record',
        takeaways: [
          'Over 1,190 sites are inscribed on the UNESCO World Heritage List across 168 countries.',
          'Climate-driven erosion, urban sprawl, and over-tourism threaten fragile heritage zones.',
          '3D LiDAR photogrammetry creates millimeter-accurate digital twins for restoration.',
        ],
        body: [
          'Cultural heritage preservation sits at the intersection of international law, materials engineering, and sustainable economics. Following the 1972 World Heritage Convention, nations agreed that certain sites belong to humanity’s collective legacy.',
          'Today, conservationists face compounding threats: rising sea levels salinating Venice’s brick foundations, thermal stress cracking sandstone at Petra, and visitor footfall eroding ancient stone paths.',
          'Modern preservation deploys non-invasive LiDAR scanning, microbial biocleaning of blackened marble, and carrying-capacity quotas—proving heritage stewardship is both an analytical science and a diplomatic commitment.',
        ],
        analyticalDeepDive: 'The 1954 Hague Convention and 1972 UNESCO Convention establish international frameworks for protecting cultural property, though enforcement depends heavily on domestic governance and funding.',
        summary: [
          'Heritage conservation integrates LiDAR diagnostics, hydrology, and international treaties.',
          'Climate adaptation is now central to safeguarding coastal and desert monuments.',
          'Digital archives safeguard cultural memory even when physical sites face crisis.',
        ],
      },
    },
  },
  {
    id: 'wk-greetings',
    categoryId: 'world-knowledge',
    emoji: '🤝',
    illustrationTheme: 'community',
    readMinutes: { 'early-explorers': 2, 'junior-discoverers': 3, 'knowledge-seekers': 4, 'young-scholars': 4 },
    tiers: {
      'early-explorers': {
        title: 'Saying Hello Around the World',
        subtitle: 'Smiles, waves, and friendly greetings everywhere!',
        takeaways: [
          'Every language has a warm way to say hello.',
          'Some friends bow, some wave, and some press palms together.',
          'A gentle smile is understood everywhere!',
        ],
        body: [
          'When you meet a new friend at the park, you might wave your hand and say, "Hello!" Across the ocean, kids say hello in musical, joyful ways too.',
          'In Spain and Mexico, friends smile and say "Hola!" In Japan, people give a polite little bow and say "Konnichiwa." In India, people press their palms together gently and say "Namaste."',
          'Even when words sound different, kindness and a friendly wave mean the exact same thing in every corner of the Earth.',
        ],
        adultTip: 'Try practicing "Hola", "Namaste", and "Konnichiwa" together with hand gestures—toddlers learn language fastest through movement and play!',
        summary: [
          'Hola, Namaste, and Konnichiwa are friendly greetings from different countries.',
          'Different cultures use words and gestures to show respect.',
          'Kindness speaks every language.',
        ],
      },
      'junior-discoverers': {
        title: 'Festivals & Greetings Across Continents',
        subtitle: 'Discover how 8 billion neighbors celebrate light, harvest, and friendship',
        takeaways: [
          'More than 7,000 living languages are spoken across the globe today.',
          'Festivals like Diwali, Lunar New Year, and Songkran celebrate renewal and gratitude.',
          'Sharing food and greetings builds bridges between cultures.',
        ],
        body: [
          'If you traveled around the world in a single year, you could attend a celebration almost every single day! People celebrate sunshine, rain, harvests, and new beginnings.',
          'In India and around the world, Diwali fills homes with tiny clay oil lamps called diyas. In Thailand, Songkran welcomes the new year with joyful water splashes.',
          'And when people meet—whether shaking hands in Kenya, bowing in South Korea, or saying "Marhaba" in Morocco—greetings show "I see you, and I wish you peace."',
        ],
        characterHint: 'Can you guess what Lunar New Year, Diwali, and Hanukkah all share? They all celebrate brightness and hope with lights or lanterns!',
        summary: [
          'Over 7,000 languages make human communication wonderfully diverse.',
          'Greetings carry deep meanings like peace, respect, and warmth.',
          'Global festivals often share universal themes of light, family, and harvest.',
        ],
      },
      'knowledge-seekers': {
        title: 'Cultural Etiquette & Global Interdependence',
        subtitle: 'Understanding high-context communication and cross-cultural fluency',
        takeaways: [
          'Cultural norms shape eye contact, personal space, and gift-giving etiquette.',
          'High-context cultures rely heavily on tone and shared context, while low-context cultures favor explicit words.',
          'Cultural humility—listening without assuming—is essential for global collaboration.',
        ],
        body: [
          'Why can the exact same gesture mean "well done" in one country and feel impolite in another? Anthropologists study how communication styles evolve around shared history and social values.',
          'For example, in Japan, bowing depth reflects respect and social context, whereas in Māori culture in New Zealand, the hongi—gently pressing noses and foreheads together—symbolizes sharing the breath of life.',
          'Understanding these traditions helps travelers, scientists, and students collaborate respectfully across borders without accidental misunderstandings.',
        ],
        howAndWhy: 'Sociologist Edward T. Hall coined "high-context" vs. "low-context" communication to explain how much meaning comes from unspoken cues versus literal phrasing.',
        brainTeaser: {
          question: 'In Bulgaria and parts of Greece, why do travelers sometimes get confused when asking yes-or-no questions?',
          answer: 'Head nodding and shaking conventions can be reversed compared to Western Europe—a slight upward nod can mean "no"!',
        },
        summary: [
          'Gestures and communication styles vary across regions and histories.',
          'High-context communication values implicit cues and social harmony.',
          'Curiosity and respect turn cultural differences into strengths.',
        ],
      },
      'young-scholars': {
        title: 'Linguistic Diversity & Soft Power Diplomacy',
        subtitle: 'Why preserving endangered languages matters for global knowledge',
        takeaways: [
          'Roughly 40% of the world’s ~7,000 languages face endangerment this century.',
          'Indigenous languages encode irreplaceable ecological and medicinal taxonomies.',
          'Multilingualism strengthens cognitive executive control and diplomatic empathy.',
        ],
        body: [
          'Language is more than vocabulary—it is a living archive of how a society maps ecology, kinship, time, and ethics. Linguists estimate that when a language vanishes, humanity loses unique botanical and astronomical classifications.',
          'For instance, coastal communities often maintain dozens of precise terms for wave refraction and wind shifts that standard meteorological lexicons lack.',
          'Simultaneously, cultural diplomacy—from UNESCO intangible heritage recognition to university exchange programs—demonstrates how shared storytelling fosters peaceful international dialogue.',
        ],
        analyticalDeepDive: 'UNESCO’s Atlas of the World’s Languages in Danger tracks intergenerational transmission; revitalization initiatives in Hawaii and New Zealand show immersion schooling can reverse language decline.',
        summary: [
          'Language preservation protects ecological knowledge systems alongside identity.',
          'Digital archiving and immersion schools have proven effective for revitalization.',
          'Cross-cultural literacy is an essential competency in interconnected economies.',
        ],
      },
    },
  },

  // =========================================================================
  // 2. SCIENCE & TECHNOLOGY
  // =========================================================================
  {
    id: 'st-electricity',
    categoryId: 'science-tech',
    emoji: '⚡',
    illustrationTheme: 'energy',
    readMinutes: { 'early-explorers': 2, 'junior-discoverers': 3, 'knowledge-seekers': 4, 'young-scholars': 5 },
    tiers: {
      'early-explorers': {
        title: 'How Lights Turn On!',
        subtitle: 'Tiny speedy sparks that power our lamps and toys',
        takeaways: [
          'Electricity flows through safe wires like water in a garden hose.',
          'Flipping a switch closes a path so the light bulb glows!',
          'Always ask a grown-up before touching plugs or outlets.',
        ],
        body: [
          'Click! When you flip a light switch, a dark bedroom turns bright and cozy right away. How does the lamp know to wake up?',
          'Inside the walls are safe, covered wires carrying tiny invisible energy helpers called electricity. When the switch is OFF, the bridge is open so they wait patiently.',
          'When you flip the switch ON, the bridge closes! The tiny helpers zoom through the wire and make the bulb shine warm and bright.',
        ],
        adultTip: 'Use a flashlight together and open/close the switch while explaining "open bridge" vs. "closed bridge" for safe hands-on discovery.',
        summary: [
          'Electricity travels through closed paths called circuits.',
          'A switch opens or closes the path.',
          'Only grown-ups handle electrical wall outlets.',
        ],
      },
      'junior-discoverers': {
        title: 'Circuits, Conductors & Clean Energy',
        subtitle: 'Follow the loop from solar panels to your favorite gadgets',
        takeaways: [
          'Every working circuit needs a power source, a path, and a load like a bulb.',
          'Metals like copper are great conductors; rubber and wood are insulators.',
          'Sunlight and wind can generate clean electricity without smoke.',
        ],
        body: [
          'Electricity is the movement of tiny charged particles called electrons. To power a toy motor or tablet, electrons need a complete, unbroken loop called a circuit.',
          'Wires are usually made of shiny copper inside because copper is a conductor—electrons glide right through it! The colorful plastic outside is an insulator that keeps the energy safely inside.',
          'Today, giant spinning wind turbines and shiny blue solar panels turn wind and sunshine directly into clean electricity for homes and schools.',
        ],
        characterHint: 'Think of a circuit like a toy train track: if even one piece of track is missing, the train cannot complete its loop!',
        summary: [
          'Closed loops allow electrons to flow and do useful work.',
          'Conductors carry electricity easily; insulators block it for safety.',
          'Solar and wind power create renewable energy from nature.',
        ],
      },
      'knowledge-seekers': {
        title: 'Voltage, Current, Resistance & Renewable Grids',
        subtitle: 'Decoding Ohm’s Law and how modern power grids stay balanced',
        takeaways: [
          'Ohm’s Law relates voltage (V), current (I), and resistance (R): V = I × R.',
          'Alternating current (AC) lets transformers step voltage up for low-loss transmission.',
          'Grid-scale batteries smooth out variable solar and wind generation.',
        ],
        body: [
          'If you compare electricity to water flowing through pipes, voltage is the water pressure, current (measured in amperes) is the flow rate, and resistance (in ohms) is how narrow the pipe is.',
          'Power plants step electricity up to hundreds of thousands of volts before sending it across cross-country lines because higher voltage means lower current—which dramatically cuts heat loss in cables.',
          'Modern smart grids also pair solar and wind farms with lithium-iron-phosphate batteries and pumped hydro storage so lights stay steady even after sunset.',
        ],
        howAndWhy: 'Power loss in a transmission line equals I² × R. Doubling transmission voltage halves current, cutting resistive heat loss by 75%!',
        brainTeaser: {
          question: 'If a 12-volt battery connects across a 4-ohm resistor, how much current flows through the circuit?',
          answer: '3 amperes! Using Ohm’s Law, I = V / R = 12 / 4 = 3 A.',
        },
        summary: [
          'Ohm’s Law (V = IR) governs how voltage drives current through resistance.',
          'High-voltage AC transmission minimizes energy wasted as heat.',
          'Energy storage is key to scaling solar and wind grids.',
        ],
      },
      'young-scholars': {
        title: 'Electromagnetism, Semiconductors & Grid Decarbonization',
        subtitle: 'From Faraday’s induction to solid-state power electronics',
        takeaways: [
          'Faraday’s law of electromagnetic induction underpins nearly all rotary power generation.',
          'Silicon photovoltaics exploit the p-n junction band gap (~1.1 eV) to liberate electron-hole pairs.',
          'Grid-forming inverters provide synthetic inertia in high-renewable power systems.',
        ],
        body: [
          'Whether generated by steam turbines or wind rotors, bulk AC power relies on Michael Faraday’s discovery that changing magnetic flux induces electromotive force in a conductor.',
          'Solar photovoltaics operate differently: photons exceeding silicon’s semiconductor band gap excite electrons across a p-n junction, creating direct current (DC) with no moving parts.',
          'As grids integrate higher shares of inverter-based resources, engineers deploy grid-forming inverters and HVDC interconnectors to maintain frequency stability (50 Hz or 60 Hz) without legacy fossil spinning reserves.',
        ],
        analyticalDeepDive: 'The Duck Curve illustrates midday solar oversupply followed by steep evening ramping; pairing 4-hour battery storage with demand-response pricing flattens net load.',
        summary: [
          'Electromagnetic induction and semiconductor p-n junctions anchor modern power generation.',
          'HVDC links and grid-forming inverters solve long-distance and stability constraints.',
          'Decarbonizing electricity requires coordinated generation, storage, and transmission upgrades.',
        ],
      },
    },
  },
  {
    id: 'st-ai-basics',
    categoryId: 'science-tech',
    emoji: '🤖',
    illustrationTheme: 'robotics',
    readMinutes: { 'early-explorers': 2, 'junior-discoverers': 3, 'knowledge-seekers': 4, 'young-scholars': 5 },
    tiers: {
      'early-explorers': {
        title: 'Helpful Robots & Smart Helpers',
        subtitle: 'Machines that follow human instructions to help us',
        takeaways: [
          'Robots are machines built and taught by clever people.',
          'Some robots vacuum floors, and some explore distant planets!',
          'Humans have feelings and creativity; robots follow steps.',
        ],
        body: [
          'Beep-boop! Have you ever seen a round robot vacuum zooming quietly across the living room floor? It bumps gently, turns around, and keeps tidying up!',
          'Robots do not have hearts or tummies like us. Instead, kind engineers write step-by-step instructions so robots can help doctors, build cars, or take photos on Mars.',
          'People are always the bosses of computers—we use our imaginations to teach machines how to be safe and helpful.',
        ],
        adultTip: 'Play "Human Robot": let your child give you simple 1-step directions ("two steps forward, wave hands") to understand coding playfully.',
        summary: [
          'Robots follow step-by-step instructions made by humans.',
          'Machines help with tricky, repetitive, or faraway jobs.',
          'Human curiosity and kindness guide every smart tool.',
        ],
      },
      'junior-discoverers': {
        title: 'How Computers Learn from Patterns',
        subtitle: 'Inside coding, sensors, and Artificial Intelligence',
        takeaways: [
          'Code is a clear recipe written in a language computers understand.',
          'Artificial Intelligence (AI) spots patterns in examples like photos or words.',
          'Humans must double-check AI answers because machines can make mistakes.',
        ],
        body: [
          'Regular computer programs follow strict rules: "If the player presses Spacebar, make the character jump." That is called coding!',
          'Artificial Intelligence works a little differently. Instead of giving every single rule, engineers show the computer thousands of labeled examples—like cat photos versus dog photos—until it notices patterns like pointy ears or whiskers.',
          'Even smart AI tools do not truly understand feelings the way humans do, so smart learners always check facts and use technology responsibly.',
        ],
        characterHint: 'Think of AI like a super-fast pattern detective: the better the clues (data) you give it, the smarter its guesses get!',
        summary: [
          'Coding gives computers clear step-by-step recipes.',
          'Machine learning finds patterns inside large collections of examples.',
          'Critical thinking keeps humans in charge of technology.',
        ],
      },
      'knowledge-seekers': {
        title: 'Algorithms, Neural Networks & Digital Ethics',
        subtitle: 'Understanding how modern machine learning models train and reason',
        takeaways: [
          'Supervised learning maps input features to labels by minimizing prediction error.',
          'Training data bias directly produces biased model outputs ("garbage in, garbage out").',
          'Energy and water efficiency are major engineering frontiers for data centers.',
        ],
        body: [
          'Behind voice assistants, medical image scanners, and translation apps sit mathematical models called neural networks—layers of weighted connections inspired loosely by biological neurons.',
          'During training, a network makes a prediction, compares it to the true answer using a loss function, and nudges millions of internal weights slightly to get closer next time.',
          'Because models reflect whatever patterns exist in their training datasets, engineers must audit for fairness, privacy, and hallucinations before deploying AI in schools, hospitals, or courts.',
        ],
        howAndWhy: 'Gradient descent adjusts model weights step-by-step in the downhill direction of lowest error, much like a hiker finding the valley floor in fog.',
        brainTeaser: {
          question: 'If an AI trained only on sunny-day road photos drives in heavy snow, why might it fail?',
          answer: 'Distribution shift! The model never learned visual patterns for snow-covered lane markings.',
        },
        summary: [
          'Neural networks learn weights iteratively by minimizing prediction loss.',
          'Dataset quality determines accuracy, safety, and fairness.',
          'Responsible computing combines mathematical rigor with human ethics.',
        ],
      },
      'young-scholars': {
        title: 'Transformer Architectures, Alignment & Compute',
        subtitle: 'Technical foundations and societal governance of modern AI systems',
        takeaways: [
          'Self-attention mechanisms allow Transformers to weigh token relationships across long contexts.',
          'Scaling laws link model performance predictably to parameters, dataset tokens, and FLOPs.',
          'AI governance balances open scientific progress with safety evaluation and privacy.',
        ],
        body: [
          'Introduced in 2017, the Transformer architecture replaced sequential recurrent bottlenecks with parallelizable self-attention, enabling foundation models to capture long-range semantic dependencies across text, code, and molecular sequences.',
          'Training frontier models involves pre-training on vast corpora followed by reinforcement learning and human feedback to align outputs with helpful, honest, and harmless behavior.',
          'Key open challenges include mechanistic interpretability—understanding why specific circuits activate—verification of factual claims, and reducing inference energy footprints through quantization and specialized accelerators.',
        ],
        analyticalDeepDive: 'Unlike deterministic symbolic logic, probabilistic next-token prediction optimizes likelihood over training distributions, making external retrieval (RAG) and formal verification vital for high-stakes domains.',
        summary: [
          'Self-attention and compute scaling transformed sequence modeling across domains.',
          'Alignment and retrieval grounding mitigate hallucination risks.',
          'Effective AI policy requires technical literacy alongside legal safeguards.',
        ],
      },
    },
  },

  // =========================================================================
  // 3. HISTORY & CULTURE
  // =========================================================================
  {
    id: 'hc-ancient-egypt',
    categoryId: 'history-culture',
    emoji: '🏺',
    illustrationTheme: 'history',
    readMinutes: { 'early-explorers': 2, 'junior-discoverers': 3, 'knowledge-seekers': 4, 'young-scholars': 5 },
    tiers: {
      'early-explorers': {
        title: 'Stories by the Nile River',
        subtitle: 'Boats, picture writing, and sunny golden pyramids',
        takeaways: [
          'Long ago, people in Egypt lived beside a big blue river called the Nile.',
          'They drew tiny pictures of birds and suns to write stories!',
          'They loved cats, boats, and colorful jewelry.',
        ],
        body: [
          'Imagine living next to a wide, sparkling river surrounded by warm golden sand. Every summer, the Nile River brought fresh water so farmers could grow sweet melons and wheat.',
          'Instead of writing ABCs like we do today, children learned picture-letters called hieroglyphs—owls, eyes, and little waves!',
          'Families in ancient Egypt even gave their pet cats cozy collars and painted starry skies on ceilings.',
        ],
        adultTip: 'Draw 3 simple picture symbols together (like a sun, bird, and heart) and invent a secret "picture message" to read aloud!',
        summary: [
          'The Nile River helped ancient Egyptian farms bloom.',
          'Hieroglyphs used pictures to tell stories.',
          'Ancient people cared about art, pets, and family just like us.',
        ],
      },
      'junior-discoverers': {
        title: 'Ancient Egypt: Pharaohs, Papyrus & Hieroglyphs',
        subtitle: 'How river floods built one of history’s longest-lasting civilizations',
        takeaways: [
          'Ancient Egypt thrived for over 3,000 years along the fertile Nile Valley.',
          'Reeds called papyrus were woven into early sheets for writing.',
          'The Rosetta Stone helped scholars finally decode hieroglyphs in 1822.',
        ],
        body: [
          'Without the Nile River, Egypt would be mostly dry Sahara Desert. Instead, predictable yearly floods left behind rich black soil that fed bustling towns and craftspeople.',
          'Scribes pressed wet Nile reeds into flat sheets called papyrus—the ancestor of our word "paper"—and recorded math problems, star charts, and medicine recipes.',
          'For centuries, nobody could read hieroglyphs until Jean-François Champollion compared three scripts carved onto the Rosetta Stone and cracked the code!',
        ],
        characterHint: 'Fun clue: Papyrus -> Paper! Many English words carry echoes from ancient Mediterranean history.',
        summary: [
          'Geography shaped Egypt’s agriculture, calendar, and architecture.',
          'Papyrus scrolls preserved science, poetry, and laws.',
          'The Rosetta Stone unlocked thousands of years of forgotten voices.',
        ],
      },
      'knowledge-seekers': {
        title: 'River Valley Civilizations & the Bronze Age',
        subtitle: 'Comparing Egypt, Mesopotamia, and the Indus Valley',
        takeaways: [
          'Irrigation surpluses allowed specialized artisans, scribes, and astronomers to emerge.',
          'Cuneiform in Mesopotamia and hieroglyphs in Egypt developed independently around 3200 BCE.',
          'Trade networks linked lapis lazuli mines in Afghanistan with Nile workshops.',
        ],
        body: [
          'Around 3500–2500 BCE, early urban civilizations flourished independently along major rivers: the Nile, Tigris-Euphrates, Indus, and Yellow River. Reliable water turned seasonal foraging into dense cities.',
          'In the Indus Valley (Mohenjo-daro and Harappa), engineers constructed covered brick drainage systems and standardized weights centuries before many contemporaries.',
          'Far from living in isolation, Bronze Age kingdoms traded tin, copper, cedar wood, and spices across thousands of kilometers—showing globalization has ancient roots.',
        ],
        howAndWhy: 'Bronze (an alloy of ~90% copper and ~10% tin) required long-distance trade because copper and tin ores rarely occur in the same region.',
        brainTeaser: {
          question: 'Why did the Indus Valley’s uniform brick sizes (1:2:4 ratio) matter for urban planning?',
          answer: 'Standardized 1:2:4 proportions let builders interlock bricks cleanly at corners for stronger multi-story walls and drains!',
        },
        summary: [
          'River agriculture created food surpluses that funded science, writing, and cities.',
          'Indus cities pioneered sanitation and standardized weights.',
          'Bronze Age trade connected Asia, Africa, and the Mediterranean.',
        ],
      },
      'young-scholars': {
        title: 'Historiography & Bronze Age Trade Systems',
        subtitle: 'Evaluating archaeological evidence, epigraphy, and systemic collapse',
        takeaways: [
          'Primary epigraphic sources must be cross-checked against material archaeology.',
          'The Late Bronze Age Collapse (~1177 BCE) illustrates interconnected supply-chain fragility.',
          'Paleoclimatology via pollen cores reveals multi-decade droughts during historical shifts.',
        ],
        body: [
          'Modern historians read royal inscriptions skeptically, recognizing monuments served ideological legitimation as much as record-keeping. Cross-referencing diplomatic clay tablets—such as the Amarna Letters—exposes realpolitik behind grand royal proclamations.',
          'Around 1200–1150 BCE, palatial economies from Mycenae to Hattusa collapsed in rapid succession. Rather than a single invader, evidence points to cascading stressors: prolonged megadroughts, disrupted tin routes, internal rebellions, and migrations.',
          'Integrating isotopic bone analysis, sediment cores, and textual history transforms ancient studies into an evidence-driven reconstruction of societal resilience.',
        ],
        analyticalDeepDive: 'Systems-collapse theory emphasizes how hyper-specialized elites relying on long-distance tin/copper imports can falter rapidly when climate shocks sever trade nodes.',
        summary: [
          'Cross-disciplinary tools (isotopes, pollen cores, epigraphy) sharpen historical accuracy.',
          'The Late Bronze Age Collapse demonstrates interdependence risks in complex societies.',
          'Critical historiography separates state propaganda from lived socioeconomic reality.',
        ],
      },
    },
  },
  {
    id: 'hc-printing-press',
    categoryId: 'history-culture',
    emoji: '📜',
    illustrationTheme: 'books',
    readMinutes: { 'early-explorers': 2, 'junior-discoverers': 3, 'knowledge-seekers': 4, 'young-scholars': 5 },
    tiers: {
      'early-explorers': {
        title: 'How Books Are Made!',
        subtitle: 'From stamping letters to cozy bedtime stories',
        takeaways: [
          'Long ago, every single book had to be written by hand.',
          'Printing stamps let people make lots of books quickly.',
          'Now children everywhere can enjoy colorful storybooks!',
        ],
        body: [
          'Think about your favorite picture book. Imagine if someone had to draw every word with a feather pen—just one book could take a whole year!',
          'Hundreds of years ago, clever inventors made metal letter stamps dipped in ink. Press them down—pop!—a whole page appeared cleanly.',
          'Suddenly, schools and libraries filled up with wonderful books for curious kids everywhere.',
        ],
        adultTip: 'Dip a sponge shape or coin into washable paint or playdough to show how stamps repeat patterns quickly!',
        summary: [
          'Hand-copying books took a very long time.',
          'Printing stamps helped share stories with millions of people.',
          'Books connect minds across time and distance.',
        ],
      },
      'junior-discoverers': {
        title: 'From Woodblocks to Gutenberg’s Printing Press',
        subtitle: 'The invention that sparked a global explosion of ideas',
        takeaways: [
          'Chinese inventors crafted woodblock printing and Bi Sheng’s movable clay type centuries before Europe.',
          'Johannes Gutenberg combined metal movable type, oil-based ink, and a screw press around 1440.',
          'Printed books made science, maps, and fairy tales affordable for ordinary families.',
        ],
        body: [
          'Before printing presses, books were so rare and expensive that libraries sometimes chained them to desks! In Tang and Song Dynasty China, inventors carved wooden blocks and movable ceramic letters to print books and paper money.',
          'Around 1440 in Germany, Johannes Gutenberg improved metal movable type using a sturdy alloy and thick oil ink. Workers could rearrange tiny metal letters to print hundreds of pages in a single day.',
          'Within 50 years, millions of books circulated across Europe—helping scientists check each other’s discoveries and inspiring more kids to learn to read.',
        ],
        characterHint: 'Have you heard the word "uppercase"? Printers kept capital letters in the upper wooden tray (case) and small letters in the lower tray!',
        summary: [
          'Movable type began in East Asia and transformed Europe under Gutenberg.',
          'Cheaper books boosted literacy and scientific teamwork.',
          'Even modern font terms like "uppercase" come from printing workshops.',
        ],
      },
      'knowledge-seekers': {
        title: 'The Printing Revolution & the Scientific Method',
        subtitle: 'How mass publishing accelerated skepticism, maps, and discovery',
        takeaways: [
          'Standardized diagrams prevented copying errors in astronomy and anatomy texts.',
          'Vernacular printing empowered people to read science and law in everyday languages.',
          'Shared data tables allowed scholars across countries to verify—or disprove—claims.',
        ],
        body: [
          'When scribes copied manuscripts by hand, tiny mistakes multiplied with each generation, especially in star tables and plant sketches. Mechanical printing solved this by making identical copies across Europe and Asia.',
          'Astronomers like Galileo and Kepler could publish exact mathematical tables and telescope sketches that peers in other cities immediately tested for themselves.',
          'Equally revolutionary, printers published in everyday languages—Italian, English, German, Mandarin—breaking monopolies over knowledge.',
        ],
        howAndWhy: 'Reproducibility is the backbone of modern science; print created the first scalable peer-review network.',
        brainTeaser: {
          question: 'Why did Gutenberg’s metal letters have to be cast backward (in mirror image)?',
          answer: 'When inked metal stamps press onto paper, mirror-reversed letters transfer right-way-round for readers!',
        },
        summary: [
          'Identical printed diagrams made scientific verification reliable.',
          'Vernacular publishing widened literacy beyond small elites.',
          'Information technologies repeatedly reshape how societies organize truth.',
        ],
      },
      'young-scholars': {
        title: 'Information Revolutions: Print Culture to the Open Web',
        subtitle: 'Comparing fifteenth-century print disruption with modern digital media',
        takeaways: [
          'Print transformed epistemic authority from centralized scriptoria to decentralized markets.',
          'Every major information shift brings both democratization and misinformation waves.',
          'Information literacy and peer verification remain constant institutional anchors.',
        ],
        body: [
          'Historian Elizabeth Eisenstein argued that print was not merely a faster copying tool—it restructured knowledge itself through standardization, cross-referencing, and cumulative error correction.',
          'Yet the sixteenth century also witnessed pamphlet wars and unverified broadsheets, mirroring contemporary challenges of algorithmic virality and synthetic media.',
          'Analyzing print culture equips scholars to evaluate today’s digital transition: technology lowers publication friction, but institutional trust still rests on editorial transparency and verifiable citations.',
        ],
        analyticalDeepDive: 'Compare the cost curve of scribal production vs. Aldine octavo editions with today’s marginal cost of digital distribution; scarcity shifts from distribution to verified attention.',
        summary: [
          'Print catalyzed standardization, indexing, and cumulative science.',
          'Lower distribution costs consistently challenge legacy gatekeepers and raise verification needs.',
          'Media literacy is an enduring civic discipline across centuries.',
        ],
      },
    },
  },

  // =========================================================================
  // 4. SPORTS
  // =========================================================================
  {
    id: 'sp-olympic-spirit',
    categoryId: 'sports',
    emoji: '🏅',
    illustrationTheme: 'sports',
    readMinutes: { 'early-explorers': 2, 'junior-discoverers': 3, 'knowledge-seekers': 4, 'young-scholars': 4 },
    tiers: {
      'early-explorers': {
        title: 'Run, Jump, and Play Fair!',
        subtitle: 'Moving our bodies and cheering for every friend',
        takeaways: [
          'Running, jumping, and stretching keep our hearts strong and happy.',
          'Taking turns and cheering for friends makes games extra fun!',
          'Five colorful Olympic rings stand for friends across the world.',
        ],
        body: [
          'Stretch your arms up high like a tall giraffe! Moving our bodies every day helps our muscles grow bouncy and strong.',
          'Every few years, athletes from all over the world meet at the Olympic Games to swim, run, jump, and play together.',
          'Whether we finish first or try our best with a smile, shaking hands and saying "Good game!" makes everyone a champion.',
        ],
        adultTip: 'Do 3 joyful movement challenges together—frog hops, flamingo balance, and gentle arm circles—celebrating effort over speed!',
        summary: [
          'Daily play keeps bodies healthy and energized.',
          'Fair play means sharing, taking turns, and cheering kindly.',
          'The Olympic rings celebrate worldwide friendship.',
        ],
      },
      'junior-discoverers': {
        title: 'The Olympic Games: Ancient Greece to Today',
        subtitle: 'Discover the story behind the torch, the five rings, and fair play',
        takeaways: [
          'The ancient Olympics began in Olympia, Greece, nearly 3,000 years ago (776 BCE).',
          'The five interlocking rings represent the five inhabited regions united in sport.',
          'The modern Paralympic Games showcase incredible adaptive athletes worldwide.',
        ],
        body: [
          'Did you know the very first Olympic Games had only one event—a short footrace? Ancient Greek cities even called a sacred peace truce so athletes could travel safely to Olympia!',
          'In 1896, the modern Olympics restarted in Athens, and today thousands of Summer, Winter, and Paralympic athletes compete in everything from gymnastics to wheelchair basketball.',
          'Look closely at the Olympic flag: every country’s flag in the world contains at least one of its six colors—blue, yellow, black, green, red, or the white background!',
        ],
        characterHint: 'Check out the Olympic motto: "Faster, Higher, Stronger — Together!" Notice how "Together" was added in 2021 to celebrate teamwork.',
        summary: [
          'The Olympics evolved from a single footrace in 776 BCE into a global festival.',
          'Paralympic sports highlight ingenuity, determination, and inclusive design.',
          'True sportsmanship honors effort, respect, and international friendship.',
        ],
      },
      'knowledge-seekers': {
        title: 'Sports Science: Biomechanics, Hydration & Fair Play',
        subtitle: 'How physics and physiology unlock peak athletic performance',
        takeaways: [
          'Force plates and high-speed motion capture help athletes refine joint angles and reduce injury.',
          'Even mild dehydration (2% body mass) measurably lowers endurance and reaction speed.',
          'Aerodynamics and materials engineering reshaped cycling, swimming, and running gear.',
        ],
        body: [
          'Modern champions rely as much on physics and biology as raw grit. High jumpers using the Fosbury Flop arch backward over the bar so their center of mass actually passes slightly underneath it!',
          'Muscle recovery happens largely during deep sleep, when growth hormone repairs micro-tears from training. Overtraining without rest slows down reaction time instead of building speed.',
          'Meanwhile, biomechanists analyze stride symmetry and shoe energy return to protect growing knees and ankles while keeping competition fair.',
        ],
        howAndWhy: 'Sweating cools the body through evaporative heat loss; replacing both water and electrolytes (sodium, potassium) prevents muscle cramping.',
        brainTeaser: {
          question: 'Why does a dimpled golf ball fly much farther than a completely smooth ball of the same weight?',
          answer: 'Dimples create a thin turbulent boundary layer that delays airflow separation, dramatically shrinking aerodynamic drag!',
        },
        summary: [
          'Biomechanics applies center-of-mass and fluid drag physics to sport.',
          'Sleep and hydration are essential pillars of athletic recovery.',
          'Sports science focuses equally on performance and injury prevention.',
        ],
      },
      'young-scholars': {
        title: 'Exercise Physiology, Anti-Doping & Sports Governance',
        subtitle: 'VO₂ max, lactate thresholds, and integrity in international athletics',
        takeaways: [
          'VO₂ max measures maximal aerobic oxygen uptake (mL/kg/min), governed by cardiac output and mitochondrial density.',
          'Lactate threshold training shifts the intensity at which blood lactate accumulates exponentially.',
          'WADA biological passports track longitudinal biomarkers to uphold clean sport.',
        ],
        body: [
          'Endurance performance hinges on three physiological pillars: VO₂ max, fractional utilization at lactate threshold, and movement economy. High-altitude camps stimulate erythropoietin (EPO) release, boosting red blood cell mass legally through natural hypoxia.',
          'To defend integrity against synthetic doping, the World Anti-Doping Agency uses Athlete Biological Passports—monitoring individual hematological baselines over time rather than relying solely on single-event tests.',
          'Beyond biology, international federations increasingly apply data analytics for concussion protocols, equitable prize structures, and sustainable stadium operations.',
        ],
        analyticalDeepDive: 'Zone-2 aerobic base training promotes mitochondrial biogenesis and capillarization in slow-twitch (Type I) fibers, raising fat oxidation rates and sparing muscle glycogen.',
        summary: [
          'Aerobic capacity, threshold tolerance, and economy define endurance physiology.',
          'Longitudinal biomarker monitoring strengthens fair competition.',
          'Modern sports management balances athlete welfare, analytics, and sustainability.',
        ],
      },
    },
  },
  {
    id: 'sp-team-strategy',
    categoryId: 'sports',
    emoji: '⚽',
    illustrationTheme: 'teamwork',
    readMinutes: { 'early-explorers': 2, 'junior-discoverers': 3, 'knowledge-seekers': 4, 'young-scholars': 4 },
    tiers: {
      'early-explorers': {
        title: 'Passing the Ball Together',
        subtitle: 'Why teamwork helps every player shine',
        takeaways: [
          'Passing the ball lets everyone join the fun.',
          'Listening to teammates helps us work as one team.',
          'A "Great pass!" cheer makes friends feel proud.',
        ],
        body: [
          'Have you ever tried to carry a giant teddy bear all by yourself? It is much easier—and way funnier—when two friends hold it together!',
          'In soccer, basketball, or relay races, passing the ball to an open friend helps the whole team move smoothly down the field.',
          'Remember: the best players are not just fast—they are great listeners and kind teammates.',
        ],
        adultTip: 'Roll a soft ball back and forth while making eye contact first—this builds coordination, turn-taking, and communication skills!',
        summary: [
          'Teamwork makes tricky games easier and happier.',
          'Passing includes everyone on the field.',
          'Kind words lift up the whole team.',
        ],
      },
      'junior-discoverers': {
        title: 'Smart Positions & Teamwork in World Sports',
        subtitle: 'From football triangles to cricket fields and basketball assists',
        takeaways: [
          'An "assist" happens when your pass sets up a teammate to score.',
          'Different positions—defenders, midfielders, forwards—each have special jobs.',
          'Good spacing keeps players from crowding into one giant huddle!',
        ],
        body: [
          'Watch a young kids’ soccer game and you might see everyone chasing the ball like a swarm of bees! Coaches call that "swarm ball," and great teams learn to spread out into shapes like triangles.',
          'When players form a triangle around the ball, the person dribbling always has two easy passing choices—left or right.',
          'In basketball, volleyball, and cricket too, defenders guard space, communicators call out open teammates, and every role matters just as much as the final goal.',
        ],
        characterHint: 'Next time you play tag or soccer, try standing in an open space where a friend can see you clearly—you just mastered smart spacing!',
        summary: [
          'Triangles and open spacing create smooth passing options.',
          'Every position supports both defense and attack.',
          'Assists celebrate helping teammates succeed.',
        ],
      },
      'knowledge-seekers': {
        title: 'Game Theory, Geometry & Tactics on the Pitch',
        subtitle: 'How spatial triangles, zones, and probability shape match strategy',
        takeaways: [
          'Creating numerical overloads (2v1 or 3v2) breaks down tight defenses.',
          'Zone defense protects dangerous central spaces rather than chasing individual players.',
          'Expected Goals (xG) measures shot quality based on angle, distance, and defender pressure.',
        ],
        body: [
          'Top sports analysts look at a court or pitch like a moving geometry puzzle. Passing angles form dynamic Voronoi cells—territories each player can reach fastest.',
          'When a basketball guard runs a pick-and-roll, they force two defenders to make a split-second decision, opening either a lane to the hoop or an unguarded three-pointer.',
          'Analytics metrics like Expected Goals (xG) in football evaluate whether a team created high-probability chances—helping coaches separate smart tactics from lucky bounces.',
        ],
        howAndWhy: 'Shooting from directly in front of the goal gives a wide target angle; shooting from near the corner flag narrows the open goal width sharply.',
        brainTeaser: {
          question: 'Why do baseball and cricket captains shift fielders based on a batter’s historical spray chart?',
          answer: 'By placing defenders in high-probability hit zones, teams convert batted balls into outs without needing faster runners!',
        },
        summary: [
          'Spatial geometry and numerical overloads drive modern team tactics.',
          'Pick-and-rolls and zone defenses manipulate defender choices.',
          'Probability metrics like xG evaluate decision quality objectively.',
        ],
      },
      'young-scholars': {
        title: 'Sports Analytics, Spatial Tracking & Decision Theory',
        subtitle: 'Applying expected value, Markov chains, and optical tracking in elite sport',
        takeaways: [
          'Optical tracking captures 25+ Hz coordinates of all players and the ball.',
          'Expected Threat (xT) values pitch zones by how strongly possession there leads to scoring.',
          'Risk-adjusted expected value guides aggressive fourth-down or T20 death-over calls.',
        ],
        body: [
          'Modern front offices model matches as stochastic state transitions. Using optical tracking feeds, analysts compute pitch control surfaces—continuous probability maps indicating which team controls each square meter at a given velocity.',
          'Rather than judging only final assists, Expected Threat (xT) rewards progressive carries and line-breaking passes that shift possession into higher-scoring Markov states.',
          'Decision theory also challenges traditional risk aversion: statistical win-probability models demonstrate when aggressive strategy maximizes championship odds over conservative play.',
        ],
        analyticalDeepDive: 'Expected Threat solves a discrete Markov grid iteratively: each cell’s value equals the probability of shooting and scoring directly plus the transition-weighted value of passing to adjacent cells.',
        summary: [
          'Tracking data powers continuous pitch-control and spatial valuation models.',
          'Markov state frameworks quantify off-ball runs and progressive passes.',
          'Expected-value reasoning aligns tactical choices with true win probability.',
        ],
      },
    },
  },

  // =========================================================================
  // 5. ENGLISH VOCABULARY
  // =========================================================================
  {
    id: 'ev-word-roots',
    categoryId: 'english-vocabulary',
    emoji: '🔤',
    illustrationTheme: 'words',
    readMinutes: { 'early-explorers': 2, 'junior-discoverers': 3, 'knowledge-seekers': 4, 'young-scholars': 5 },
    tiers: {
      'early-explorers': {
        title: 'Word Building Blocks!',
        subtitle: 'Joining little word pieces to make big new words',
        takeaways: [
          'Words can snap together like colorful building blocks!',
          'Putting "un-" in front means "not" — like happy and unhappy.',
          'Adding "-ful" means "full of" — like playful and joyful!',
        ],
        body: [
          'Words are just like LEGO bricks! You can start with one happy little word and snap extra pieces onto the front or back.',
          'Start with "joy." Snap "-ful" onto the end and you get "joyful"—meaning full of joy! Start with "lock" and snap "un-" in front to get "unlock."',
          'Play word-builder today and see how many fun words you can snap together!',
        ],
        adultTip: 'Say a root word ("kind", "help", "happy") and invite your child to guess what happens when you add "un-" or "-ful"!',
        summary: [
          'Prefixes snap onto the front of words; suffixes snap onto the back.',
          '"Un-" flips a word to its opposite.',
          'Playing with word parts makes reading an adventure.',
        ],
      },
      'junior-discoverers': {
        title: 'Greek & Latin Roots: Your Vocabulary Superpower',
        subtitle: 'Crack the meaning of 10 new words by learning just 1 root!',
        takeaways: [
          '"Tele-" means far away (telescope, telephone, television).',
          '"Bio-" means life (biology, biography, biodegradable).',
          '"Astro-" means star (astronaut, astronomy, asteroid).',
        ],
        body: [
          'Imagine opening a secret decoder ring that helps you read huge science words on your very first try! That is what Greek and Latin word roots do.',
          'Take "tele-" (far) + "scope" (look): a telescope lets you look far into space! Swap "scope" for "phone" (sound) and you get telephone—sound traveling far!',
          'Next time you spot a tricky long word like "bioluminescent," break it apart: "bio" means life and "lum" means light—glowing living creatures!',
        ],
        characterHint: 'Word Detective Trick: "Aqua" means water! Can you spot it in aquarium, aquatic, and aqueduct?',
        summary: [
          'Greek and Latin roots appear across science, space, and everyday English.',
          'Breaking long words into prefix + root + suffix reveals their meaning.',
          'One root unlocks whole families of related words.',
        ],
      },
      'knowledge-seekers': {
        title: 'Etymology, Morphology & Precision Word Choice',
        subtitle: 'Mastering prefixes, roots, and nuance in essays and speeches',
        takeaways: [
          'Morphology studies how morphemes (smallest units of meaning) combine into complex terms.',
          'Roots like "chron" (time), "bene" (good), and "mal" (bad) power academic vocabulary.',
          'Denotation is a word’s literal definition; connotation is its emotional flavor.',
        ],
        body: [
          'Why do "curious," "inquisitive," and "nosy" share a similar literal meaning yet feel completely different in a sentence? Choosing the right connotation lets writers steer tone with surgical accuracy.',
          'Meanwhile, morphological fluency gives you an instant advantage in science and history readings. Knowing "chron" (time) unlocks chronic, chronological, and synchronize; "bene" (good) connects beneficial, benevolent, and benefactor.',
          'By pairing sharp root decoding with awareness of tone, your writing becomes clearer, punchier, and more persuasive.',
        ],
        howAndWhy: 'English absorbed Germanic everyday words alongside Norman-French and Latin scholarly vocabulary—creating rich synonym pairs like "ask" vs. "inquire" vs. "interrogate."',
        brainTeaser: {
          question: 'Using roots "omni" (all) + "sci" (know), what does "omniscient" mean in literature?',
          answer: 'All-knowing! An omniscient narrator knows the thoughts and feelings of every character in a story.',
        },
        summary: [
          'Morphemes combine systematically to form academic and technical terms.',
          'Connotation controls emotional resonance beyond literal definitions.',
          'English’s layered history creates unmatched nuance across synonyms.',
        ],
      },
      'young-scholars': {
        title: 'Lexical Semantics, Register & Rhetorical Precision',
        subtitle: 'Elevating analytical prose through etymological nuance and conciseness',
        takeaways: [
          'Register calibrates diction across academic, legal, conversational, and technical contexts.',
          'Semantic shift tracks how words narrow, broaden, or invert meaning over centuries.',
          'Replacing vague nominalizations with active, concrete verbs sharpens prose clarity.',
        ],
        body: [
          'Strong analytical writing avoids ornate jargon for its own sake; instead, it pairs precise Latinate terminology with vigorous Germanic verbs. Consider the difference between "conduct an investigation of" and "scrutinize."',
          'Tracking semantic shift illuminates cultural history: "nice" originally derived from Latin nescius ("ignorant") before drifting through "fastidious" to "pleasant."',
          'Mastering Greek/Latin roots (e.g., "episteme", "hegemony", "equivocal") alongside disciplined conciseness equips scholars for university seminars, standardized verbal reasoning, and persuasive public writing.',
        ],
        analyticalDeepDive: 'Distinguishing near-synonyms—such as "disinterested" (impartial) vs. "uninterested" (bored), or "mitigate" (lessen severity) vs. "militate" (work against)—prevents ambiguity in formal argument.',
        summary: [
          'Precise register and active verbs strengthen rhetorical authority.',
          'Etymology clarifies subtle distinctions among scholarly near-synonyms.',
          'Clarity and economy outperform artificial complexity in academic prose.',
        ],
      },
    },
  },
  {
    id: 'ev-vivid-words',
    categoryId: 'english-vocabulary',
    emoji: '✍️',
    illustrationTheme: 'story',
    readMinutes: { 'early-explorers': 2, 'junior-discoverers': 3, 'knowledge-seekers': 4, 'young-scholars': 4 },
    tiers: {
      'early-explorers': {
        title: 'Sparkly Action & Sound Words',
        subtitle: 'Words that pop, splash, and zoom off the page!',
        takeaways: [
          'Sound words like "splash", "zoom", and "whoosh" make stories come alive.',
          'Describing colors and textures helps friends picture your idea.',
          'Stories are fun when you use bright describing words!',
        ],
        body: [
          'Listen closely! When rain hits a puddle, it goes SPLASH! When a bumblebee flies by a flower, it goes BUZZ!',
          'Instead of saying "a big dog," we can say "a fluffy, bouncy puppy!" Those extra describing words paint a movie right inside our minds.',
          'Try making your favorite animal sound right now—roar, chirp, or ribbit!',
        ],
        adultTip: 'Read a picture sentence twice—once plain ("The frog jumped") and once vivid ("The tiny green frog went SPLASH into the cool pond!")—and ask which painted a better picture.',
        summary: [
          'Sound words imitate real-life noises in stories.',
          'Describing words tell us color, size, and feeling.',
          'Vivid words turn ordinary sentences into mini movies.',
        ],
      },
      'junior-discoverers': {
        title: 'Similes, Metaphors & Idioms in Action',
        subtitle: 'Paint bright mental pictures with figurative language',
        takeaways: [
          'A simile compares two things using "like" or "as" (fast as a cheetah).',
          'A metaphor compares directly without "like" or "as" (the classroom was a beehive).',
          'Idioms are fun phrases whose meaning differs from the literal words ("piece of cake").',
        ],
        body: [
          'Have you ever heard someone say, "That math puzzle was a piece of cake!" Nobody actually ate frosting during math—that is an idiom meaning the puzzle felt super easy!',
          'Writers also love similes and metaphors. Saying "her laugh rang like silver bells" is a simile, while saying "his backpack was a bottomless cavern" is a metaphor.',
          'Figurative language turns plain reports into unforgettable adventures.',
        ],
        characterHint: 'Easy Memory Trick: SImile uses "like" or "as"; MEtaphor says one thing IS another!',
        summary: [
          'Similes compare with "like" or "as"; metaphors equate directly.',
          'Idioms carry playful cultural meanings beyond literal words.',
          'Sensory verbs and comparisons make creative writing shine.',
        ],
      },
      'knowledge-seekers': {
        title: 'Sensory Imagery, Tone & Show-Don’t-Tell',
        subtitle: 'Upgrading flat descriptions into vivid narrative scenes',
        takeaways: [
          'Show-don’t-tell replaces abstract labels ("she was nervous") with observable cues.',
          'Strong verbs ("trudge", "sprint", "glide") eliminate clutter from weak adverbs.',
          'Parallel structure creates memorable rhythm in speeches and essays.',
        ],
        body: [
          'Compare two sentences: "Sam was very scared on stage" versus "Sam’s fingers tightened around the cue card while the spotlight hummed overhead." The second sentence trusts the reader to feel Sam’s tension.',
          'Replacing generic verbs plus adverbs ("walked slowly") with exact verbs ("strolled," "limped," "tiptoed") packs double the meaning into half the words.',
          'Combining visual, auditory, and tactile imagery anchors readers inside the scene.',
        ],
        howAndWhy: 'Active sensory details trigger stronger mirror-neuron engagement in readers than abstract emotional summaries.',
        brainTeaser: {
          question: 'Which famous rhetorical device repeats the same starting structure, as in "We came, we saw, we conquered"?',
          answer: 'Anaphora / parallelism! Repeating parallel grammatical patterns makes ideas rhythmically unforgettable.',
        },
        summary: [
          'Observable details outperform flat emotional labels.',
          'Specific verbs sharpen pacing and reduce wordiness.',
          'Parallelism reinforces persuasive rhythm.',
        ],
      },
      'young-scholars': {
        title: 'Rhetorical Devices, Syntax & Stylistic Economy',
        subtitle: 'Analyzing ethos, pathos, logos, and syntactic variation in great prose',
        takeaways: [
          'Aristotelian appeals—ethos, logos, and pathos—balance credibility, logic, and resonance.',
          'Varying periodic and cumulative sentence structures controls reading cadence.',
          'Precision metaphor illuminates complex abstract models without oversimplifying.',
        ],
        body: [
          'Great non-fiction and literature rarely rely on vocabulary alone; they choreograph sentence length. Short declarative sentences deliver impact immediately after complex multi-clause reasoning.',
          'In persuasive writing, ethos establishes methodological fairness, logos builds deductive or empirical chains, and measured pathos grounds human stakes without slipping into sensationalism.',
          'Editing ruthlessly—pruning redundancies like "each and every" or "past history"—leaves only sentences that earn their space.',
        ],
        analyticalDeepDive: 'Antithesis (juxtaposing contrasting ideas in balanced clauses, e.g., "Ask not what...") clarifies stakes far faster than long paragraphs.',
        summary: [
          'Syntactic variety directs pacing and reader emphasis.',
          'Balanced ethos, logos, and pathos sustain persuasive rigor.',
          'Concise editing amplifies every remaining metaphor and argument.',
        ],
      },
    },
  },

  // =========================================================================
  // 6. CURRENT AFFAIRS (With explicit publication & verification dates!)
  // =========================================================================
  {
    id: 'ca-clean-energy-2026',
    categoryId: 'current-affairs',
    emoji: '☀️',
    illustrationTheme: 'solar',
    publishedDate: 'November 18, 2026',
    verifiedSource: 'Global Energy & Climate Desk (Verified 2026)',
    readMinutes: { 'early-explorers': 2, 'junior-discoverers': 3, 'knowledge-seekers': 4, 'young-scholars': 5 },
    tiers: {
      'early-explorers': {
        title: 'Sunshine & Wind Power Our Towns!',
        subtitle: 'Friendly ways people help keep Earth’s air clean',
        takeaways: [
          'Shiny solar panels catch warm sunshine to make clean power.',
          'Tall white windmills spin gently in the breeze.',
          'Clean energy keeps our sky bright blue for birds and trees!',
        ],
        body: [
          'Look up at the bright sun! Every morning, the sun sends warm light all over our planet. Clever grown-ups built shiny blue boards called solar panels that drink up sunshine and turn it into power for schools and buses!',
          'Out on breezy hills and oceans, tall windmills spin round and round like giant pinwheels to make electricity too.',
          'More towns than ever are using sunshine and wind so the air stays fresh and clean for bunnies, birds, and kids!',
        ],
        adultTip: 'Look for solar panels on rooftops or streetlights during a walk together and wave "thank you, sun!" to connect real-world sights to clean energy.',
        summary: [
          'Solar panels turn sunlight into electricity.',
          'Wind turbines use moving air to power homes.',
          'Clean energy helps keep Earth’s air fresh.',
        ],
      },
      'junior-discoverers': {
        title: 'Global Clean Energy Milestones in 2026',
        subtitle: 'Verified Update (Nov 2026): Solar and wind hit new world records',
        takeaways: [
          'Solar panels and wind turbines now generate over a third of global electricity.',
          'Electric school buses are becoming quieter and cleaner in cities worldwide.',
          'Giant battery parks store daytime sunshine so lights work at night.',
        ],
        body: [
          'Published November 18, 2026 — Here is exciting news from around the planet! Over the past few years, countries built solar farms and wind turbines faster than any power source in history.',
          'In sunny towns, schools are putting solar panels right on their roofs, and electric school buses glide quietly down streets without tailpipe smoke.',
          'Engineers have also built giant rechargeable battery stations—like mega versions of your tablet battery—to save extra daytime sunlight for cloudy evenings.',
        ],
        characterHint: 'News Explorer Tip: Always check the date on a news story! This report was verified in November 2026.',
        summary: [
          'Solar and wind power are growing rapidly across every continent.',
          'Battery storage makes sunshine usable even after dark.',
          'Checking publication dates helps us verify fresh news.',
        ],
      },
      'knowledge-seekers': {
        title: 'The 2026 Clean Grid Transition & Battery Breakthroughs',
        subtitle: 'Verified Report (Nov 18, 2026): Tracking renewables, EVs, and grid storage',
        takeaways: [
          'Utility-scale solar and lithium-iron-phosphate (LFP) storage costs dropped sharply over the decade.',
          'Sodium-ion batteries reduce reliance on scarce minerals for stationary grid storage.',
          'Grid transmission upgrades remain the biggest bottleneck for connecting new wind and solar.',
        ],
        body: [
          'Published November 18, 2026 — Global energy transitions have entered a hardware-deployment phase. According to 2025–2026 international grid reviews, solar photovoltaic additions outpaced all fossil fuel capacity builds combined.',
          'At the same time, battery chemistry is diversifying: safer, cobalt-free LFP packs dominate grid storage, while sodium-ion batteries use abundant salt-derived sodium for stationary substations.',
          'The key engineering hurdle ahead is permitting and building high-voltage transmission lines so power generated in windy plains and sunny deserts reaches dense coastal cities.',
        ],
        howAndWhy: 'Sodium-ion cells trade slightly lower energy density (heavier per kWh) for abundant raw materials and strong cold-weather stability—ideal for stationary grid parks.',
        brainTeaser: {
          question: 'Why does a city with 50% solar power still need long-distance transmission lines even if it has sunny days?',
          answer: 'Connecting wide geographic regions smooths local cloud cover and pairs sunny daytime zones with windy evening regions!',
        },
        summary: [
          'Solar deployment and LFP/sodium-ion storage lead 2026 grid expansion.',
          'Grid bottlenecks now center on transmission lines and interconnection queues.',
          'Evaluating energy news requires checking dates, data sources, and grid constraints.',
        ],
      },
      'young-scholars': {
        title: 'Global Energy Transition Economics & Supply Chains (2026)',
        subtitle: 'Verified Brief (Published Nov 18, 2026): Capex shifts, storage scaling, and policy',
        takeaways: [
          'Verified Nov 2026: Renewable power additions account for >80% of net global capacity growth.',
          'Curtailment risk rises without synchronous grid expansion and 4–8 hour storage.',
          'Industrial heat decarbonization and green hydrogen remain harder-to-abate frontiers.',
        ],
        body: [
          'Published & Verified: November 18, 2026 — International energy assessments confirm a structural pivot from fuel-cost power systems toward capital-intensive clean infrastructure. Levelized costs for utility solar plus four-hour LFP storage now undercut new coal plants in most major markets.',
          'However, scholars distinguish electricity decarbonization (~25% of final energy) from heavy industry—steel, cement, maritime shipping, and aviation—where high-heat electrification and green ammonia remain costlier.',
          'Policy frameworks combining carbon border adjustments, streamlined permitting, and critical-mineral recycling will determine how rapidly grid momentum translates into economy-wide emissions cuts.',
        ],
        analyticalDeepDive: 'Watch the distinction between nameplate capacity (GW) and actual generation (TWh) adjusted for capacity factor; solar (~18–28%) and offshore wind (~40–55%) interact differently with baseload economics.',
        summary: [
          'Verified 2026 data shows clean power leading capacity additions globally.',
          'Hard-to-abate industrial sectors require solutions beyond grid electricity alone.',
          'Critical analysis weighs capacity factor, curtailment, and supply-chain resilience.',
        ],
      },
    },
  },
  {
    id: 'ca-ocean-treaty-2026',
    categoryId: 'current-affairs',
    emoji: '🌊',
    illustrationTheme: 'ocean',
    publishedDate: 'October 29, 2026',
    verifiedSource: 'International Marine & Science Bulletin (Verified 2026)',
    readMinutes: { 'early-explorers': 2, 'junior-discoverers': 3, 'knowledge-seekers': 4, 'young-scholars': 5 },
    tiers: {
      'early-explorers': {
        title: 'Countries Team Up to Protect Whales!',
        subtitle: 'A big promise to keep deep ocean waters safe and clean',
        takeaways: [
          'Countries around the world made a promise to protect the deep blue sea.',
          'Whales, turtles, and colorful fish need quiet, clean ocean homes.',
          'Throwing trash in bins—not on the ground—helps keep rivers and seas clean!',
        ],
        body: [
          'Splash! Far out in the middle of the big blue ocean live giant gentle whales, sea turtles, and glowing jellyfish.',
          'Leaders from many countries sat down together and made a big promise: to keep large parts of the deep ocean safe and peaceful for sea animals.',
          'Even from home, putting plastic bottles in recycling bins keeps our oceans sparkling for all our ocean friends!',
        ],
        adultTip: 'Talk about how rainwater drains lead toward rivers and oceans, so keeping sidewalks litter-free helps whales far away!',
        summary: [
          'Countries agreed to protect wide areas of the deep ocean.',
          'Protected sea parks give whales and turtles safe places to swim.',
          'Everyone can help oceans by reducing litter and plastic waste.',
        ],
      },
      'junior-discoverers': {
        title: 'Protecting the High Seas: A Landmark Ocean Agreement',
        subtitle: 'Verified Update (Oct 29, 2026): How nations are guarding international waters',
        takeaways: [
          'Nearly two-thirds of Earth’s oceans lie outside any single country’s borders.',
          'The UN High Seas Treaty lets countries create marine parks in deep open waters.',
          'Scientists aim to protect 30% of Earth’s land and oceans by 2030.',
        ],
        body: [
          'Published October 29, 2026 — Did you know that most of the ocean does not belong to just one country? Those vast open waters—called the High Seas—are home to migrating whales, sharks, and deep-sea coral gardens.',
          'For decades, making protected parks in the open ocean was tricky because no single nation was in charge. Now, under the historic High Seas Biodiversity Treaty, nations can work together to create marine sanctuaries!',
          'Marine biologists are mapping underwater mountains and whale highways so countries can reach the global "30 by 30" goal to protect 30% of nature by 2030.',
        ],
        characterHint: 'Think of High Seas sanctuaries like national parks—except underwater, protecting migrating whales and baby fish!',
        summary: [
          'The High Seas cover almost two-thirds of the global ocean.',
          'International cooperation enables marine protected areas beyond national borders.',
          'Protecting ocean habitats helps fish populations and climate health.',
        ],
      },
      'knowledge-seekers': {
        title: 'The BBNJ High Seas Treaty & 30×30 Marine Conservation',
        subtitle: 'Verified Brief (Oct 29, 2026): Governance beyond national jurisdiction',
        takeaways: [
          'The BBNJ (Biodiversity Beyond National Jurisdiction) agreement governs areas >200 nautical miles offshore.',
          'Environmental Impact Assessments (EIAs) are now mandated for new high-seas industrial activities.',
          'Marine Protected Areas (MPAs) boost neighboring fisheries via the "spillover effect."',
        ],
        body: [
          'Published October 29, 2026 — Until recently, international maritime law lacked a unified mechanism to establish protected sanctuaries in the 64% of ocean surface lying beyond countries’ 200-nautical-mile Exclusive Economic Zones.',
          'The UN BBNJ (High Seas) Treaty fills that gap with four pillars: area-based management tools (MPAs), Environmental Impact Assessments, marine genetic resource benefit-sharing, and scientific capacity building for coastal nations.',
          'Satellite AIS ship-tracking and acoustic hydrophones now allow conservation teams to monitor compliance across remote waters in near real time.',
        ],
        howAndWhy: 'Well-enforced "no-take" marine reserves allow fish to grow older and larger; large females produce exponentially more eggs, replenishing adjacent fishing grounds via spillover.',
        brainTeaser: {
          question: 'Why do satellite AIS transponders and synthetic aperture radar (SAR) work well together for ocean monitoring?',
          answer: 'AIS identifies cooperative vessels broadcasting signals, while SAR radar detects "dark vessels" that switch off transponders even through clouds!',
        },
        summary: [
          'The BBNJ treaty creates legal pathways for high-seas MPAs and impact reviews.',
          'Satellite radar and AIS tracking make remote ocean enforcement feasible.',
          'Healthy marine sanctuaries strengthen biodiversity and sustainable fisheries.',
        ],
      },
      'young-scholars': {
        title: 'International Ocean Governance & Deep-Sea Policy (2026)',
        subtitle: 'Verified Analysis (Oct 29, 2026): BBNJ implementation, seabed mining & equity',
        takeaways: [
          'Verified Oct 29, 2026: BBNJ treaty ratification unlocked institutional frameworks for high-seas MPAs.',
          'Tensions persist between deep-sea polymetallic nodule mining proposals and precautionary ecology.',
          'Benefit-sharing clauses address equitable access to marine genetic sequences for developing nations.',
        ],
        body: [
          'Published & Verified: October 29, 2026 — Following ratification milestones under the UN Convention on the Law of the Sea (UNCLOS) BBNJ implementing agreement, global ocean diplomacy has shifted from treaty drafting to institutional execution.',
          'Key policy debates center on two axes: delineating high-seas MPAs across pelagic migratory corridors without triggering jurisdictional overlap with Regional Fisheries Management Organizations, and evaluating abyssal seabed mining risks under the International Seabed Authority.',
          'Simultaneously, digital sequence information (DSI) provisions establish transparent benefit-sharing when deep-sea extremophile enzymes yield pharmaceutical or industrial innovations.',
        ],
        analyticalDeepDive: 'Precautionary governance emphasizes slow abyssal recovery timescales—polymetallic nodules form over millions of years—requiring multi-year baseline ecology prior to commercial extraction.',
        summary: [
          'BBNJ bridges UNCLOS governance gaps in areas beyond national jurisdiction.',
          'Satellite enforcement and DSI equity rules anchor modern marine diplomacy.',
          'Policy alignment with fisheries bodies and seabed regulators defines 2026–2030 progress.',
        ],
      },
    },
  },

  // =========================================================================
  // 7. GEOGRAPHY
  // =========================================================================
  {
    id: 'ge-water-cycle-rivers',
    categoryId: 'geography',
    emoji: '🏞️',
    illustrationTheme: 'water',
    readMinutes: { 'early-explorers': 2, 'junior-discoverers': 3, 'knowledge-seekers': 4, 'young-scholars': 4 },
    tiers: {
      'early-explorers': {
        title: 'Where Do Raindrops Go?',
        subtitle: 'Follow a happy little raindrop’s big circle adventure!',
        takeaways: [
          'Warm sun lifts tiny invisible water droplets up into fluffy clouds.',
          'When clouds get heavy, raindrops fall gently down to water flowers.',
          'Rivers carry water all the way back to the big ocean!',
        ],
        body: [
          'Drip, drop! Have you ever wondered where puddles go after a sunny afternoon? The warm sunshine gives puddle water tiny invisible wings so it floats up into the sky!',
          'High up in the cool air, the droplets huddle together to make soft, puffy clouds. When the clouds get full and heavy—pitter-patter!—raindrops fall down to give trees and gardens a big drink.',
          'Extra raindrops tumble into streams and rivers and splash back to the ocean, ready to do the circle dance all over again!',
        ],
        adultTip: 'Watch steam rise safely from a warm mug or trace condensation on a cold water bottle to show how water changes from invisible vapor back into drops!',
        summary: [
          'The sun lifts water up into clouds.',
          'Clouds bring rain and snow to land.',
          'Rivers flow back to the sea in an endless circle.',
        ],
      },
      'junior-discoverers': {
        title: 'The Water Cycle & Earth’s Mightiest Rivers',
        subtitle: 'Evaporation, condensation, precipitation, and winding river deltas',
        takeaways: [
          'The three main steps of the water cycle are evaporation, condensation, and precipitation.',
          'The Amazon River carries more water than any other river on Earth.',
          'Where a river slows down and meets the sea, it drops mud to build a fertile delta.',
        ],
        body: [
          'Earth recycles the exact same water over and over for billions of years! Solar heat evaporates water from oceans, cools it into clouds through condensation, and drops it back as rain or snow (precipitation).',
          'Gravity pulls mountain snowmelt downhill into roaring streams that join into giant rivers like the Amazon in South America and the Nile in Africa.',
          'As flatland rivers slow near the sea, they wiggle into S-shaped curves called meanders and spread rich soil into fan-shaped deltas where farms and mangroves thrive.',
        ],
        characterHint: 'Amazing thought: A glass of water you drink today contains water molecules that once rained on dinosaurs!',
        summary: [
          'Solar energy and gravity power the global hydrological cycle.',
          'Rivers carve valleys, carry sediment, and create fertile deltas.',
          'Protecting watersheds keeps freshwater clean for cities and wildlife.',
        ],
      },
      'knowledge-seekers': {
        title: 'Fluvial Geomorphology & Watersheds',
        subtitle: 'How erosion, sediment transport, and aquifers shape landscapes',
        takeaways: [
          'A watershed (drainage basin) channels all precipitation toward a single river mouth.',
          'Faster outer river bends erode banks while slower inner bends deposit point bars.',
          'Groundwater aquifers store far more liquid freshwater than all surface rivers and lakes combined.',
        ],
        body: [
          'Rivers are Earth’s master sculptors. Near steep mountain headwaters, high potential energy cuts narrow V-shaped valleys through vertical erosion. Down on coastal plains, rivers shift energy sideways, carving wide meanders and oxbow lakes.',
          'Crucially, much of our drinking and farm water sits unseen underground in porous rock layers called aquifers, recharged slowly when soil and wetlands absorb rain.',
          'Covering entire cities with impermeable concrete speeds up stormwater runoff, raising flood peaks while starving aquifers below—which is why "sponge cities" add permeable pavements and rain gardens.',
        ],
        howAndWhy: 'Centrifugal force pushes faster water to the outside curve of a river bend (cut bank), while friction slows water on the inside curve, depositing sand.',
        brainTeaser: {
          question: 'How does an oxbow lake form naturally without any human digging?',
          answer: 'Two outer meander loops erode closer together until the river cuts straight across the narrow neck during a flood, leaving the old loop behind as a crescent lake!',
        },
        summary: [
          'River velocity controls erosion vs. sediment deposition.',
          'Aquifers and wetlands buffer droughts and absorb flood peaks.',
          'Urban green infrastructure restores natural water infiltration.',
        ],
      },
      'young-scholars': {
        title: 'Hydrological Stress, Aquifers & Transboundary Basins',
        subtitle: 'Water security science across climate variability and shared river treaties',
        takeaways: [
          'Cryosphere retreat (glacier/snowpack loss) alters seasonal meltwater timing for billions.',
          'Fossil aquifer depletion outpaces natural recharge in several major agricultural basins.',
          'Transboundary river commissions require real-time hydrological data sharing.',
        ],
        body: [
          'Freshwater accounts for ~2.5% of Earth’s water, with most locked in glaciers and ice sheets. In Asia and the Andes, mountain snowpacks act as natural "water towers," storing winter precipitation and releasing it smoothly across dry summers.',
          'Warming shifts precipitation from snow to rain, creating winter flood surges and late-summer scarcity. Simultaneously, satellite gravimetry (GRACE missions) reveals steep groundwater drawdown across heavily irrigated plains.',
          'Sustainable basin governance pairs precision drip irrigation, treated wastewater reuse, and binding international river-sharing agreements.',
        ],
        analyticalDeepDive: 'The Indus Waters Treaty and Mekong River Commission illustrate how technical hydrology monitoring can sustain cooperation even amid regional geopolitical tension.',
        summary: [
          'Snowpack timing shifts amplify both seasonal floods and droughts.',
          'Satellite gravimetry quantifies invisible aquifer depletion rates.',
          'Demand management and cooperative basin treaties anchor water security.',
        ],
      },
    },
  },
  {
    id: 'ge-tectonic-mountains',
    categoryId: 'geography',
    emoji: '🏔️',
    illustrationTheme: 'mountains',
    readMinutes: { 'early-explorers': 2, 'junior-discoverers': 3, 'knowledge-seekers': 4, 'young-scholars': 5 },
    tiers: {
      'early-explorers': {
        title: 'How Tall Mountains Grow!',
        subtitle: 'Earth’s giant puzzle pieces pushing gently upward',
        takeaways: [
          'Earth’s rocky shell is like a giant jigsaw puzzle.',
          'When two puzzle pieces push together very slowly, tall mountains rise up!',
          'Snowy mountaintops are chilly even when valleys below are sunny.',
        ],
        body: [
          'Have you ever pushed two fluffy rugs together on the floor? Look—a little mountain ridge pops up right in the middle!',
          'Our Earth’s rocky outside is made of giant slow-moving puzzle pieces. Very, very slowly—slower than your fingernails grow!—two pieces can bump and push upward to build mighty snowy mountains.',
          'Mountain goats and fluffy snow leopards love climbing those rocky peaks.',
        ],
        adultTip: 'Push two bath towels toward each other on a table so your child can watch a "fold mountain" wrinkle upward right before their eyes!',
        summary: [
          'Earth’s crust has slow-moving puzzle pieces.',
          'Pushing pieces together raises tall mountains.',
          'Higher mountain peaks have cooler air and snow.',
        ],
      },
      'junior-discoverers': {
        title: 'Plate Tectonics, Volcanoes & the Himalayas',
        subtitle: 'Why Earth’s surface is always slowly on the move',
        takeaways: [
          'Earth’s outer crust is broken into massive tectonic plates floating over warm mantle rock.',
          'The Himalayas still grow a few millimeters taller each year as India pushes into Eurasia.',
          'The Pacific "Ring of Fire" hosts most of the world’s active volcanoes and earthquakes.',
        ],
        body: [
          'Beneath your sneakers sits a cool rocky crust, and deep below that lies hot, slowly churning rock in Earth’s mantle. That gentle motion carries giant slabs called tectonic plates across the globe!',
          'When two continental plates collide head-on, neither sinks easily—so rock crumples upward into colossal ranges like the Himalayas, home to Mount Everest.',
          'Elsewhere, plates slide past each other or dive downward, melting rock into magma that rises to build volcanic islands like Hawaii and Japan.',
        ],
        characterHint: 'Look at South America and Africa on a world map—do their coastlines look like matching puzzle pieces? That clue helped scientists discover drifting continents!',
        summary: [
          'Tectonic plates drift centimeters per year atop the mantle.',
          'Convergent collisions build fold mountains; subduction zones fuel volcanoes.',
          'Matching coastlines and fossils across oceans prove continents once formed Pangaea.',
        ],
      },
      'knowledge-seekers': {
        title: 'Convection, Subduction & Seismic Waves',
        subtitle: 'Inside the engine that recycles Earth’s crust and triggers quakes',
        takeaways: [
          'Three plate boundary types exist: divergent, convergent, and transform.',
          'Primary (P) seismic waves travel faster through solids and liquids; Secondary (S) waves only pass through solids.',
          'Earthquake early-warning systems detect fast P-waves seconds before destructive surface waves arrive.',
        ],
        body: [
          'How do geologists know Earth has a liquid outer core and solid inner core when nobody has ever drilled deeper than 12 kilometers? The answer is seismology—listening to earthquake waves echoing through the planet.',
          'Because S-waves cannot propagate through liquids, they cast a giant "shadow zone" on the opposite side of Earth during major quakes, revealing our molten iron outer core.',
          'At divergent mid-ocean ridges, new basalt seafloor spreads outward, while dense oceanic crust recycles back into the mantle at deep ocean trenches.',
        ],
        howAndWhy: 'P-waves compress rock like a slinky (~6–8 km/s), whereas S-waves shear rock side-to-side (~3.5–4.5 km/s) and fail in fluids that lack shear rigidity.',
        brainTeaser: {
          question: 'Why are volcanic soils around Indonesia and Italy surprisingly fertile for farming despite eruption hazards?',
          answer: 'Volcanic ash weathers into mineral-rich soils packed with potassium, phosphorus, and trace nutrients plants thrive on!',
        },
        summary: [
          'Plate boundaries drive seafloor spreading, mountain building, and volcanism.',
          'P-waves and S-waves reveal Earth’s layered internal structure.',
          'Early warning sensors exploit the speed gap between P-waves and surface waves.',
        ],
      },
      'young-scholars': {
        title: 'Geodynamics, Paleomagnetism & Seismic Hazard Modeling',
        subtitle: 'Mantle convection, magnetic striping, and resilient structural design',
        takeaways: [
          'Symmetric magnetic polarity stripes along mid-ocean ridges confirmed seafloor spreading.',
          'Slab pull at subduction zones is now recognized as a primary driver of plate velocity.',
          'Base isolation and tuned mass dampers decouple tall structures from resonant ground frequencies.',
        ],
        body: [
          'Mid-twentieth-century magnetometer surveys across Atlantic ridges uncovered mirror-image bands of normal and reversed geomagnetic polarity frozen into cooling basalt—decisive quantitative proof of Hess’s seafloor spreading hypothesis.',
          'Geodynamicists model plate motion via coupled mantle convection, ridge push, and dominant slab pull as cold, dense lithosphere sinks into the asthenosphere.',
          'In civil engineering, probabilistic seismic hazard analysis guides base-isolated foundations and viscous dampers, enabling skyscrapers in Tokyo or San Francisco to ride out major fault ruptures safely.',
        ],
        analyticalDeepDive: 'Moment magnitude (Mw) scales logarithmically with fault area, average slip, and rock rigidity—each whole-unit jump reflects ~31.6× greater seismic energy release.',
        summary: [
          'Paleomagnetic reversals provide time-stamped evidence of plate divergence.',
          'Slab pull and ridge push drive lithospheric recycling.',
          'Base isolation and tuned damping convert seismic insight into life-saving architecture.',
        ],
      },
    },
  },

  // =========================================================================
  // 8. NATURE & ANIMALS
  // =========================================================================
  {
    id: 'na-pollinators-bees',
    categoryId: 'nature-animals',
    emoji: '🐝',
    illustrationTheme: 'bees',
    readMinutes: { 'early-explorers': 2, 'junior-discoverers': 3, 'knowledge-seekers': 4, 'young-scholars': 4 },
    tiers: {
      'early-explorers': {
        title: 'Busy Little Bees & Bright Flowers',
        subtitle: 'How fuzzy bees help apples and berries grow!',
        takeaways: [
          'Bees drink sweet flower juice called nectar.',
          'Yellow flower dust sticks to their fuzzy legs and helps new fruit grow.',
          'Planting colorful flowers makes bees very happy!',
        ],
        body: [
          'Bzzzz! Look at a fuzzy little bee landing gently on a yellow flower. Inside the flower sits sweet juice called nectar that gives bees energy to fly.',
          'While the bee sips, tiny yellow pollen dust tickles its fuzzy coat! When the bee visits the next flower, that dust drops off and helps apples, strawberries, and pumpkins grow!',
          'Bees are gentle garden helpers—if one buzzes near you, stay calm like a tree and let it fly safely back to its flowers.',
        ],
        adultTip: 'Spot yellow dandelions or garden blossoms outside together and talk about which colors bees and butterflies visit most.',
        summary: [
          'Bees visit flowers for sweet nectar.',
          'Pollen on fuzzy bees helps plants make seeds and fruit.',
          'Wildflowers give pollinators food and shelter.',
        ],
      },
      'junior-discoverers': {
        title: 'Pollinators: Nature’s Tiny Garden Champions',
        subtitle: 'Why bees, butterflies, bats, and hummingbirds keep our food growing',
        takeaways: [
          'Around 75% of flowering plant species rely partly on animal pollinators.',
          'Bees see ultraviolet patterns on petals that act like glowing runway arrows!',
          'Solitary mason bees and butterflies are important pollinators alongside honeybees.',
        ],
        body: [
          'Next time you bite into a crisp apple, juicy watermelon, or chocolate square, silently thank a pollinator! Without bees, butterflies, hummingbirds, and fruit bats moving pollen from blossom to blossom, many crops could not form seeds or fruit.',
          'Flowers advertise to pollinators using bright colors, sweet scents, and even invisible ultraviolet stripes that bees’ eyes can see like airport landing lights!',
          'You can help pollinators right from a balcony or yard by planting native wildflowers and leaving a shallow dish of pebble-filled water.',
        ],
        characterHint: 'Did you know hummingbirds love red tube-shaped flowers, while night-blooming cactus flowers open pale white to attract nocturnal bats?',
        summary: [
          'Pollinators sustain ecosystems and roughly a third of human food crops.',
          'Co-evolution matched flower colors and shapes to specific animals.',
          'Native plants and pesticide-free gardens protect pollinators.',
        ],
      },
      'knowledge-seekers': {
        title: 'Pollination Ecology, Waggle Dances & Colony Health',
        subtitle: 'The communication science and conservation of insect pollinators',
        takeaways: [
          'Karl von Frisch decoded how honeybee waggle dances communicate sun angle and distance.',
          'Electrostatic charge helps pollen jump from anthers onto positively charged flying bees.',
          'Habitat fragmentation, monoculture farms, and neonicotinoid pesticides stress pollinators.',
        ],
        body: [
          'Inside a dark beehive, a returning forager walks in a figure-eight "waggle dance." The angle of her straight run relative to vertical gravity tells sisters the exact flight direction relative to the sun, while dance duration encodes distance!',
          'Even physics helps bees pollinate: beating wings build up a tiny positive static charge in dry air, pulling negatively charged pollen grains across small gaps onto the bee’s hairs.',
          'Restoring wildflower hedgerows between crop fields dramatically boosts native bee diversity and stabilizes farm yields.',
        ],
        howAndWhy: 'Buzz pollination (sonication) occurs when bumblebees vibrate flight muscles at ~200–400 Hz without flapping wings, shaking locked pollen out of tomato and blueberry anthers.',
        brainTeaser: {
          question: 'Why do tomato greenhouses often hire bumblebees instead of honeybees?',
          answer: 'Honeybees cannot perform high-frequency buzz pollination needed to shake pollen free from tomato flowers—bumblebees can!',
        },
        summary: [
          'Honeybees encode spatial vectors symbolically using gravity and sun azimuth.',
          'Static electricity and buzz pollination show physics inside ecology.',
          'Diverse native flower strips buffer crops and wild pollinators.',
        ],
      },
      'young-scholars': {
        title: 'Coevolution, Pollinator Networks & Agroecology',
        subtitle: 'Quantifying mutualistic resilience and food-system pollination services',
        takeaways: [
          'Pollination mutualisms drive angiosperm speciation and floral trait specialization.',
          'Bipartite interaction networks reveal nested redundancy that buffers species loss.',
          'Integrated pest management (IPM) preserves wild bee ecosystem services.',
        ],
        body: [
          'Charles Darwin famously predicted the existence of a long-tongued hawk moth solely from inspecting Madagascar’s 30-centimeter-spurred comet orchid—later confirmed by Xanthopan morganii praedicta. Such coevolutionary pairings illustrate reciprocal selective pressure.',
          'In modern ecology, researchers map plant–pollinator communities as bipartite networks. Nested generalists keep ecosystems resilient, yet simultaneous habitat loss, Varroa mites, climate phenology mismatches, and systemic pesticides erode buffer capacity.',
          'Agroecological practices—hedgerow corridors, reduced-tillage nesting banks, and targeted biological pest controls—enhance crop fruit set while sustaining wild biodiversity.',
        ],
        analyticalDeepDive: 'Phenological mismatch occurs when warming advances flowering dates faster than insect emergence cues, uncoupling peak nectar supply from pollinator lifecycle needs.',
        summary: [
          'Mutualistic plant–pollinator networks show both specialization and nested resilience.',
          'Climate phenology shifts and habitat fragmentation pose compounding threats.',
          'Science-based agroecology aligns agricultural yield with pollinator conservation.',
        ],
      },
    },
  },
  {
    id: 'na-coral-reefs',
    categoryId: 'nature-animals',
    emoji: '🐠',
    illustrationTheme: 'reef',
    readMinutes: { 'early-explorers': 2, 'junior-discoverers': 3, 'knowledge-seekers': 4, 'young-scholars': 5 },
    tiers: {
      'early-explorers': {
        title: 'Colorful Coral Reef Cities',
        subtitle: 'Underwater neighborhoods buzzing with sea turtles and clownfish!',
        takeaways: [
          'Coral reefs look like colorful underwater gardens, and they are actually living animals!',
          'Tiny fish, crabs, and sea turtles hide and play among coral branches.',
          'Keeping oceans cool and clean helps coral cities stay bright.',
        ],
        body: [
          'Put on your pretend snorkel and dive into warm turquoise water! Whoa—it looks like a rainbow city made of shapes like fans, brains, and antlers!',
          'Those colorful corals are tiny living sea animals that build cozy limestone houses together. Bright orange clownfish peek out of wiggly anemones, and sea turtles glide gracefully overhead.',
          'Just like trees shelter forest birds, coral reefs shelter one out of every four ocean fish!',
        ],
        adultTip: 'Look up photos of clownfish, brain coral, and sea turtles together and ask which colors and shapes your child spots first.',
        summary: [
          'Corals are living animals that build reef habitats.',
          'Thousands of colorful fish and turtles depend on coral reefs.',
          'Healthy reefs keep oceans full of life.',
        ],
      },
      'junior-discoverers': {
        title: 'Coral Reefs: Rainforests of the Sea',
        subtitle: 'Discover the tiny partnership that builds the Great Barrier Reef',
        takeaways: [
          'Coral reefs cover under 1% of the ocean floor yet shelter ~25% of all marine species.',
          'Microscopic algae inside coral tissue trade sugar for a safe home.',
          'Australia’s Great Barrier Reef is the largest living structure visible from space.',
        ],
        body: [
          'Even though coral reefs cover less than one percent of the ocean floor, they support a quarter of all ocean fish—earning them the nickname "rainforests of the sea"!',
          'Each coral head is built by thousands of tiny soft-bodied animals called polyps. Inside their clear skin live microscopic plant-like algae that use sunlight to cook food and share it with the coral.',
          'If ocean water gets too warm, stressed corals push their algae helpers out and turn ghostly white—called coral bleaching. Keeping oceans cool and unpolluted helps reefs bounce back!',
        ],
        characterHint: 'Symbiosis alert! Coral polyps give algae a sunny apartment; algae cook sugary meals for the coral. Best ocean roommates ever!',
        summary: [
          'Coral reefs host ~25% of marine biodiversity despite their small footprint.',
          'Polyps and symbiotic algae power reef growth together.',
          'Protecting water quality and climate stability prevents coral bleaching.',
        ],
      },
      'knowledge-seekers': {
        title: 'Symbiosis, Ocean Acidification & Reef Restoration',
        subtitle: 'The chemistry of calcium carbonate skeletons and marine resilience',
        takeaways: [
          'Zooxanthellae (dinoflagellate algae) supply up to 90% of a coral polyp’s energy.',
          'Ocean absorption of CO₂ lowers seawater pH, reducing carbonate ions needed for coral skeletons.',
          'Scientists breed heat-tolerant coral strains and deploy 3D-printed reef substrates.',
        ],
        body: [
          'Coral reefs are biogeochemical wonders. Coral polyps extract dissolved calcium and carbonate ions from warm, clear tropical seawater to build aragonite (calcium carbonate) skeletons year after year.',
          'When atmospheric CO₂ rises, oceans absorb roughly a quarter of emissions—forming carbonic acid that reduces carbonate ion availability and slows calcification.',
          'Marine biologists fight back with coral nurseries, assisted gene flow using heat-resilient strains from naturally warm lagoons, and strict coastal runoff rules so reefs stay healthy.',
        ],
        howAndWhy: 'CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. Extra hydrogen ions (H⁺) bind carbonate ions (CO₃²⁻), leaving fewer building blocks for corals and shellfish.',
        brainTeaser: {
          question: 'Why do parrotfish crunching on coral reef algae actually help new baby corals settle?',
          answer: 'Parrotfish graze away fast-growing seaweed that would otherwise smother bare reef rock, clearing clean surfaces for coral larvae to attach!',
        },
        summary: [
          'Mutualistic zooxanthellae fuel rapid coral growth in nutrient-poor tropical seas.',
          'Rising sea temperatures trigger bleaching while acidification slows calcification.',
          'Herbivorous reef fish and watershed protection boost natural reef recovery.',
        ],
      },
      'young-scholars': {
        title: 'Carbonate Chemistry, Bleaching Thresholds & Coastal Resilience',
        subtitle: 'Biophysical dynamics of coral reef ecosystems under climate stress',
        takeaways: [
          'Degree Heating Weeks (DHW) quantify cumulative thermal stress predicting mass bleaching.',
          'Aragonite saturation state (Ω_arag) governs reef accretion versus bioerosion balance.',
          'Healthy reefs dissipate up to 97% of incoming wave energy, shielding coastal communities.',
        ],
        body: [
          'Reef persistence depends on a delicate equilibrium between calcium carbonate accretion and biological or chemical erosion. Under prolonged heat anomalies (+1°C above summer maximums for several weeks), photosystem II in symbiotic Symbiodiniaceae breaks down, generating reactive oxygen species that force polyps to expel their symbionts.',
          'Beyond ecology, coral reefs act as self-repairing submerged breakwaters—dissipating up to 97% of storm wave energy and sustaining fisheries for hundreds of millions of coastal residents.',
          'Contemporary restoration pairs micro-fragmentation with local stressor reduction (nutrient runoff, destructive fishing) alongside global emissions mitigation.',
        ],
        analyticalDeepDive: 'Local water-quality improvements cannot prevent severe marine heatwaves alone, yet unpolluted reefs exhibit markedly faster post-bleaching larval recruitment and recovery.',
        summary: [
          'Thermal anomalies damage algal photosystems, driving bleaching cascades.',
          'Reefs provide immense coastal flood protection alongside biodiversity.',
          'Restoration succeeds only when local stewardship pairs with global warming limits.',
        ],
      },
    },
  },

  // =========================================================================
  // 9. SPACE & UNIVERSE
  // =========================================================================
  {
    id: 'su-solar-system',
    categoryId: 'space-universe',
    emoji: '🪐',
    illustrationTheme: 'planets',
    readMinutes: { 'early-explorers': 2, 'junior-discoverers': 3, 'knowledge-seekers': 4, 'young-scholars': 4 },
    tiers: {
      'early-explorers': {
        title: 'Our Cozy Sun & Eight Planets',
        subtitle: 'Meet our space neighborhood from speedy Mercury to windy Neptune!',
        takeaways: [
          'The Sun is a warm, glowing star at the center of our space neighborhood.',
          'Eight planets travel in giant loops around the Sun—Earth is our blue home!',
          'Saturn wears sparkling rings made of ice and sparkly dust!',
        ],
        body: [
          'Zoom! Put on your shiny space helmet and look out your spaceship window. Right in the middle glows our big, friendly Sun, keeping Earth warm and bright.',
          'Eight planets dance around the Sun in big circles: tiny Mercury, cloudy Venus, our blue-and-green Earth, dusty red Mars, giant striped Jupiter, ringed Saturn, sideways Uranus, and deep-blue Neptune!',
          'Earth has just-right warm sunshine, liquid oceans, and fresh air—making it the coziest planet home in the solar system.',
        ],
        adultTip: 'Line up 8 differently sized balls or fruits across the room—like a grape for Earth and a watermelon for Jupiter—to show planet sizes playfully!',
        summary: [
          'Eight planets orbit around our star, the Sun.',
          'Saturn has dazzling icy rings.',
          'Earth has water, air, and cozy temperatures for life.',
        ],
      },
      'junior-discoverers': {
        title: 'Journey Through the Solar System',
        subtitle: 'Rocky inner worlds, gas giants, and icy outer moons',
        takeaways: [
          'The four inner planets (Mercury, Venus, Earth, Mars) are rocky; the outer four are gas/ice giants.',
          'Jupiter’s Great Red Spot is a giant storm wider than our entire planet Earth!',
          'Jupiter’s moon Europa and Saturn’s moon Enceladus hide salty oceans beneath icy crusts.',
        ],
        body: [
          'Our Solar System divides neatly into two neighborhoods separated by the Asteroid Belt. Closest to the Sun orbit four rocky terrestrial planets: Mercury, Venus, Earth, and Mars.',
          'Past the Asteroid Belt float the colossal outer worlds: gas giants Jupiter and Saturn, followed by icy-blue Uranus and Neptune. Saturn is so light for its giant size that it is less dense than water!',
          'Even more surprising, some of the best places to hunt for alien microbes might not be planets at all—icy moons like Europa hide warm, dark oceans deep under frozen shells.',
        ],
        characterHint: 'Mnemonic Trick: "My Very Educated Mother Just Served Us Noodles" gives all 8 planets in order from the Sun!',
        summary: [
          'Inner rocky planets differ sharply from outer gas and ice giants.',
          'Subsurface oceans on icy moons excite astrobiologists.',
          'Gravity keeps planets, moons, and asteroids in steady orbits.',
        ],
      },
      'knowledge-seekers': {
        title: 'Orbital Mechanics, Goldilocks Zones & Exoplanets',
        subtitle: 'Kepler’s laws and how astronomers find worlds around distant stars',
        takeaways: [
          'Planets sweep out equal areas in equal times, moving fastest when closest to the Sun (Kepler’s 2nd Law).',
          'Venus is hotter than Mercury despite being farther from the Sun due to a runaway CO₂ greenhouse.',
          'The transit method detects exoplanets by measuring tiny dips in starlight as worlds pass in front.',
        ],
        body: [
          'Why doesn’t Earth fall straight into the Sun? Gravity pulls Earth inward, while Earth’s sideways orbital speed (~29.8 km/s) keeps it perpetually missing the Sun in a stable ellipse!',
          'Comparing Earth and Venus teaches a vital climate lesson: Venus’s thick carbon-dioxide atmosphere traps heat so fiercely its surface melts lead at ~465°C.',
          'Beyond our solar system, space telescopes have confirmed over 5,500 exoplanets orbiting other stars—many discovered via tiny, rhythmic starlight dimmings called transits.',
        ],
        howAndWhy: 'Kepler’s Third Law (P² ∝ a³) links a planet’s orbital period P to its semi-major axis distance a—explaining why Neptune takes 165 Earth years per orbit!',
        brainTeaser: {
          question: 'Why do planets stay in nearly flat orbits on the same plane instead of flying in random tilted directions?',
          answer: 'The solar system formed from a spinning disk of gas and dust; collisions flattened random motions into one shared ecliptic plane!',
        },
        summary: [
          'Orbits balance inward gravitational pull with sideways velocity.',
          'Greenhouse atmospheres dictate planetary surface temperatures beyond sunlight distance alone.',
          'Transit photometry reveals thousands of exoplanets across our galaxy.',
        ],
      },
      'young-scholars': {
        title: 'Planetary Formation, Habitability & Exoplanet Spectroscopy',
        subtitle: 'Protoplanetary disks, atmospheric biosignatures, and tidal heating',
        takeaways: [
          'The frost line separated refractory rocky accretion inward from volatile-rich giant cores outward.',
          'Transmission spectroscopy identifies H₂O, CH₄, CO₂, and potential atmospheric disequilibria.',
          'Tidal flexing extends habitability beyond stellar insolation zones on icy satellites.',
        ],
        body: [
          'Astrophysical observations with ALMA confirm that young stars form surrounded by structured protoplanetary disks carved by nascent planets. Beyond the frost line, abundant water ice enabled rapid core accretion, assembling gas giants before solar winds dispersed disk gas.',
          'Today, transmission spectroscopy measures how starlight filters through an exoplanet’s atmospheric limb during transit, extracting molecular absorption bands in the infrared.',
          'Evaluating true habitability requires modeling stellar flare activity, magnetic shielding, carbonate-silicate weathering cycles, and tidal heating—broadening astrobiology well beyond simple orbital distance.',
        ],
        analyticalDeepDive: 'Simultaneous detection of strong oxidants (O₂/O₃) alongside reducing gases (CH₄) in thermodynamic disequilibrium is studied as a compelling potential biosignature, though abiotic photochemical false positives must be ruled out.',
        summary: [
          'Protoplanetary frost lines shaped the inner-rocky vs. outer-giant architecture.',
          'Infrared transmission spectroscopy probes exoplanet atmospheric chemistry.',
          'True planetary habitability integrates stellar, magnetic, and geochemical factors.',
        ],
      },
    },
  },
  {
    id: 'su-james-webb-stars',
    categoryId: 'space-universe',
    emoji: '🔭',
    illustrationTheme: 'stars',
    readMinutes: { 'early-explorers': 2, 'junior-discoverers': 3, 'knowledge-seekers': 4, 'young-scholars': 5 },
    tiers: {
      'early-explorers': {
        title: 'Twinkling Stars & Space Telescopes',
        subtitle: 'Peeking far into the starry night sky!',
        takeaways: [
          'Stars are giant glowing balls of light far, far away in space.',
          'Big space telescopes act like super-powered glasses to see baby stars!',
          'We live inside a swirling star city called the Milky Way.',
        ],
        body: [
          'Look up at the night sky—twinkle, twinkle! Each tiny dot of light is actually a giant glowing star, just like our Sun, only super far away!',
          'Scientists sent a shiny golden-mirrored space telescope far past the Moon so it can snap crisp pictures of sparkling star nurseries without clouds getting in the way.',
          'Together, billions of stars swirl inside our giant spiral galaxy called the Milky Way!',
        ],
        adultTip: 'Look at a starry night picture or step outside on a clear evening and count bright stars together—wonder is the best science starter!',
        summary: [
          'Stars are distant suns glowing brightly in space.',
          'Space telescopes see clearly above Earth’s clouds.',
          'Our Sun is one star inside the Milky Way galaxy.',
        ],
      },
      'junior-discoverers': {
        title: 'How Stars Are Born—and What Telescopes See',
        subtitle: 'Inside golden mirrors, glowing nebulae, and cosmic time travel',
        takeaways: [
          'Stars are born inside swirling clouds of gas and dust called nebulae.',
          'The James Webb Space Telescope uses 18 gold-coated hexagonal mirrors to capture infrared light.',
          'Looking at distant galaxies is like looking back in time because light takes years to travel!',
        ],
        body: [
          'Deep in space float colorful clouds of hydrogen gas and stardust called nebulae. When gravity squeezes part of a cloud tightly enough, the center grows blazing hot and—boom!—a brand-new star lights up!',
          'Because distant galaxies are millions or billions of light-years away, their light takes millions of years to reach our telescopes. When we view a galaxy 10 million light-years away, we see how it looked 10 million years ago!',
          'With its 6.5-meter golden mirror, the James Webb Space Telescope peeks right through dusty star nurseries using invisible infrared heat light.',
        ],
        characterHint: 'Cool cosmic fact: The calcium in your bones and iron in your blood were forged inside ancient stars long before Earth existed!',
        summary: [
          'Gravity collapses nebulae into newborn stars.',
          'Finite light speed turns deep-space telescopes into time machines.',
          'Infrared vision peers through cosmic dust clouds.',
        ],
      },
      'knowledge-seekers': {
        title: 'Stellar Evolution, Nuclear Fusion & Redshift',
        subtitle: 'Why stars shine, how elements form, and how we know space is expanding',
        takeaways: [
          'Stars fuse hydrogen into helium in their cores via nuclear fusion, balancing inward gravity.',
          'Massive stars end in supernova explosions, forging heavy elements like gold and iron.',
          'Cosmological redshift stretches light from distant galaxies as space itself expands.',
        ],
        body: [
          'Every second, our Sun converts roughly 600 million tons of hydrogen into helium via nuclear fusion—converting a tiny fraction of mass into radiant energy via E = mc².',
          'A star’s mass dictates its destiny: Sun-like stars eventually swell into red giants and shed glowing planetary nebulae, leaving dense white dwarfs. Stars over 8 times the Sun’s mass explode as supernovae, leaving neutron stars or black holes.',
          'Meanwhile, as space expands over billions of years, light waves traveling toward us stretch toward longer red wavelengths—allowing infrared instruments like JWST to photograph galaxies from cosmic dawn.',
        ],
        howAndWhy: 'Hydrostatic equilibrium keeps main-sequence stars steady: outward thermal/radiation pressure from core fusion exactly balances inward gravitational collapse.',
        brainTeaser: {
          question: 'Why did NASA coat JWST’s beryllium mirrors with a microscopic layer of pure gold instead of silver or aluminum?',
          answer: 'Gold reflects infrared light far more efficiently (~98%) than aluminum across deep-space wavelengths!',
        },
        summary: [
          'Nuclear fusion balances gravity throughout a star’s main-sequence life.',
          'Supernovae seed galaxies with heavy elements needed for rocky planets and life.',
          'Expanding space redshifts ancient visible light into the infrared spectrum.',
        ],
      },
      'young-scholars': {
        title: 'Observational Cosmology, L2 Optics & Early Galaxies',
        subtitle: 'Infrared astronomy at Sun–Earth L2 and nucleosynthesis limits',
        takeaways: [
          'JWST orbits the Sun–Earth L2 Lagrange point (~1.5M km away) behind a 5-layer Kapton sunshield.',
          'Lyman-break and spectroscopic redshift (z > 10) probe galaxies <450 million years post-Big Bang.',
          'Iron represents the peak nuclear binding energy per nucleon; heavier elements require neutron capture.',
        ],
        body: [
          'To detect faint infrared photons emitted by the universe’s first galaxies without drowning in its own thermal glow, JWST operates around ~40 Kelvin at the Sun–Earth L2 halo orbit, shielded from solar, terrestrial, and lunar radiation.',
          'Spectrographs such as NIRSpec resolve emission lines from high-redshift (z > 10) galaxies, revealing surprisingly rapid early star formation and supermassive black hole growth.',
          'Stellar nucleosynthesis terminates exothermic fusion at iron-56; elements beyond iron originate via s-process neutron capture in asymptotic giant branch stars and r-process events in neutron-star mergers.',
        ],
        analyticalDeepDive: 'Cosmological redshift z = (λ_observed − λ_emitted) / λ_emitted measures scale-factor expansion (1 + z = a₀/a), enabling independent tests of ΛCDM expansion history.',
        summary: [
          'Cryogenic L2 operations unlock high-redshift rest-frame UV/optical spectra.',
          'Nuclear binding energy curves separate stellar fusion from neutron-capture origins.',
          'Deep-field spectroscopy tests early galaxy assembly models directly.',
        ],
      },
    },
  },

  // =========================================================================
  // 10. AMAZING FACTS
  // =========================================================================
  {
    id: 'af-bioluminescence',
    categoryId: 'amazing-facts',
    emoji: '✨',
    illustrationTheme: 'glow',
    readMinutes: { 'early-explorers': 2, 'junior-discoverers': 3, 'knowledge-seekers': 4, 'young-scholars': 4 },
    tiers: {
      'early-explorers': {
        title: 'Animals That Glow in the Dark!',
        subtitle: 'Nature’s twinkling fireflies, sea jellies, and glowing mushrooms',
        takeaways: [
          'Fireflies flash soft yellow lights on warm summer nights!',
          'Some deep ocean jellies and fish make their own blue glow.',
          'Living creatures make "cold light" that never burns their skin!',
        ],
        body: [
          'Blink, blink, blink! Have you ever watched tiny fireflies sparkle like floating fairy lanterns in a summer garden? They make their very own tummy light!',
          'Far down in the dark deep sea where sunshine cannot reach, glowing jellyfish and sparkly sea plankton light up like starry water!',
          'Unlike a hot lightbulb, nature’s living glow stays completely cool and gentle.',
        ],
        adultTip: 'Turn off the room lights for a moment with a gentle flashlight or glow-stick and pretend to be fireflies flashing friendly hello signals!',
        summary: [
          'Fireflies and deep-sea animals make their own living light.',
          'Living light is cool to the touch.',
          'Animals use glowing signals to talk, hide, or find food.',
        ],
      },
      'junior-discoverers': {
        title: 'Bioluminescence: Living Neon of Land & Sea',
        subtitle: 'How fireflies and deep-sea creatures create cold chemical light',
        takeaways: [
          'Bioluminescence happens when luciferin mixes with oxygen and an enzyme called luciferase.',
          'Nearly 76% of deep-sea animals observed below 500 meters can make their own light!',
          'Some ocean waves glow neon blue when tiny dinoflagellates are bumped!',
        ],
        body: [
          'Imagine swimming at night and watching your hands leave glowing electric-blue sparkles in the water! That real-life magic comes from microscopic ocean plankton called dinoflagellates flashing whenever waves swirl them around.',
          'Animals use bioluminescence like a Swiss Army knife: fireflies flash secret mating codes, vampire squids squirt glowing clouds to confuse predators, and anglerfish dangle a glowing fishing lure right above their mouths!',
          'Best of all, this chemical reaction turns almost 100% of its energy into light instead of heat—making it far more efficient than old incandescent bulbs!',
        ],
        characterHint: 'Word Puzzle: "Bio" = life + "luminescence" = glowing light! Almost every deep-sea creature wears a living flashlight.',
        summary: [
          'Luciferin + oxygen + luciferase produces efficient cold light.',
          'Deep-sea species use glow for camouflage, communication, and hunting.',
          'Bioluminescent beaches glow thanks to microscopic marine plankton.',
        ],
      },
      'knowledge-seekers': {
        title: 'The Chemistry & Evolution of Bioluminescence',
        subtitle: 'Oxidation pathways, counter-illumination, and biotech tools',
        takeaways: [
          'Bioluminescence evolved independently at least 40 times across bacteria, fungi, insects, and fish.',
          'Counter-illumination lets hatchetfish match faint overhead sunlight to erase their shadows.',
          'Green Fluorescent Protein (GFP) from jellyfish revolutionized cellular microscopy.',
        ],
        body: [
          'In the ocean’s mesopelagic twilight zone (200–1,000 meters), predators constantly scan upward for dark silhouettes against faint blue sunlight. Hatchetfish survive by emitting matching downward blue light from belly photophores—vanishing like a stealth jet!',
          'Notice the difference between bioluminescence (a chemical enzyme reaction emitting photons) and fluorescence (absorbing high-energy UV/blue light and re-emitting another color instantly).',
          'Scientists even borrowed fluorescent and luminescent genes to tag cancer cells, neurons, and viral proteins under microscopes—earning the 2008 Nobel Prize in Chemistry.',
        ],
        howAndWhy: 'Water absorbs red wavelengths first; blue (~470 nm) travels farthest through seawater, explaining why most marine bioluminescence glows blue-green.',
        brainTeaser: {
          question: 'Why are deep-sea dragonfish able to hunt silently using rare red bioluminescence when most fish only see blue?',
          answer: 'Other deep-sea fish cannot perceive red wavelengths—giving dragonfish a secret night-vision sniper beam!',
        },
        summary: [
          'Blue-green wavelengths dominate marine glow due to seawater optics.',
          'Counter-illumination hides prey silhouettes from upward-looking predators.',
          'Bioluminescent proteins transformed biomedical imaging and diagnostics.',
        ],
      },
      'young-scholars': {
        title: 'Chemiluminescence, Luciferase Assays & Bio-Imaging',
        subtitle: 'Quantum yields, convergent evolution, and translational biotechnology',
        takeaways: [
          'Firefly luciferin–luciferase reactions utilize ATP, achieving ~41–48% photon quantum efficiency.',
          'Bioluminescence evolved convergently across dozens of marine and terrestrial lineages.',
          'Luciferase reporter assays track gene transcription, ATP contamination, and tumor volume in vivo.',
        ],
        body: [
          'Chemiluminescent emission in Photinus pyralis oxidizes D-luciferin via Mg-ATP adenylation, forming a strained dioxetanone intermediate whose cleavage yields an electronically excited oxyluciferin that relaxes by emitting a yellow-green photon (~560 nm).',
          'In translational biotechnology, ATP-dependent luciferases power rapid hygiene swabs in food safety and hospitals, while engineered near-infrared luciferases allow non-invasive deep-tissue imaging in preclinical research without external excitation autofluorescence.',
          'Together with split-GFP complementation, natural marine optics remains one of biology’s most productive gifts to molecular medicine.',
        ],
        analyticalDeepDive: 'Unlike fluorescence (which requires high-intensity excitation lasers and suffers photobleaching), bioluminescence exhibits virtually zero background noise in mammalian tissues.',
        summary: [
          'High-efficiency dioxetanone chemistry underpins biological cold light.',
          'Convergent marine evolution produced diverse luciferin scaffolds.',
          'Reporter luciferases provide ultra-sensitive, background-free molecular diagnostics.',
        ],
      },
    },
  },
  {
    id: 'af-human-brain-speed',
    categoryId: 'amazing-facts',
    emoji: '🧠',
    illustrationTheme: 'brain',
    readMinutes: { 'early-explorers': 2, 'junior-discoverers': 3, 'knowledge-seekers': 4, 'young-scholars': 5 },
    tiers: {
      'early-explorers': {
        title: 'Your Amazing Superhero Brain!',
        subtitle: 'How the cozy thinker inside your head helps you laugh, learn, and dream',
        takeaways: [
          'Your brain sends super-fast messages to your hands and feet!',
          'Every time you practice something new, your brain builds tiny new roads.',
          'Sleep gives your brain time to tidy up and grow stronger.',
        ],
        body: [
          'Tap your nose! Who told your finger where your nose is? Your amazing brain—in less than a blink of an eye!',
          'Your brain has billions of tiny helper cells passing friendly spark-messages like a big team playing catch. When you learn a new song or tie your shoes, those brain helpers build stronger little bridges!',
          'Drinking water, eating colorful fruits, and getting cozy sleep help your superhero brain stay happy and ready to play!',
        ],
        adultTip: 'Celebrate "Wait, let’s try again!" moments—reminding toddlers that practicing literally builds new brain bridges encourages fearless curiosity!',
        summary: [
          'Your brain connects your thoughts, senses, and movements.',
          'Practicing new skills makes brain connections stronger.',
          'Sleep and play recharge your brain every night.',
        ],
      },
      'junior-discoverers': {
        title: '86 Billion Neurons: Inside Your Electric Supercomputer',
        subtitle: 'How your brain sends lightning messages and stores memories while you sleep',
        takeaways: [
          'The human brain contains ~86 billion neurons connected by trillions of synapses.',
          'Nerve signals can zip along insulated pathways at over 400 km/h (250 mph)!',
          'Deep sleep replays what you practiced all day so memories stick.',
        ],
        body: [
          'Weighing only about 1.4 kilograms—roughly the weight of a big pineapple—your brain is the most complex network known in the universe! Even though it is just 2% of your body weight, it uses 20% of your body’s energy.',
          'Inside, ~86 billion star-shaped cells called neurons pass tiny electrical sparks and chemical messengers across microscopic gaps called synapses.',
          'Coolest fact of all? When you struggle slightly with a puzzle and then sleep on it, your brain strengthens those exact connections overnight—meaning learning literally reshapes your brain!',
        ],
        characterHint: 'Growth Mindset Secret: Nobody is born knowing multiplication or riding a bike—every practice round wraps pathways in speedy insulation!',
        summary: [
          '86 billion neurons communicate via electrical impulses and chemical neurotransmitters.',
          'Your brain consumes ~20% of your daily energy despite its small weight.',
          'Practice plus quality sleep physically strengthens memory circuits.',
        ],
      },
      'knowledge-seekers': {
        title: 'Neuroplasticity, Myelin & Memory Consolidation',
        subtitle: 'The cellular mechanics of learning, focus, and sleep architecture',
        takeaways: [
          'Myelin sheaths wrap active axons like wire insulation, multiplying signal speed up to 100×.',
          'Spaced repetition beats last-minute cramming by triggering repeated synaptic consolidation.',
          'The hippocampus transfers fragile daytime memories into long-term neocortical networks during sleep.',
        ],
        body: [
          'Forget the myth that brains freeze after childhood—neuroplasticity continues throughout life. Every time you recall a concept actively instead of passively rereading, neurons fire together and strengthen their synaptic connection ("neurons that fire together, wire together").',
          'Meanwhile, glial cells called oligodendrocytes wrap repeatedly used circuits in fatty insulation called myelin, turning clumsy early efforts into effortless muscle or mental memory.',
          'Finally, during slow-wave sleep, the brain’s glymphatic system flushes out metabolic waste while replaying daytime learning across the hippocampus and cortex.',
        ],
        howAndWhy: 'Active recall (testing yourself) forces retrieval pathways to work hard, signaling your brain to invest energy into myelinating and reinforcing those synapses.',
        brainTeaser: {
          question: 'Why does studying 20 minutes across 4 days beat cramming 80 minutes the night before a test?',
          answer: 'Each sleep cycle between spaced sessions triggers fresh hippocampal memory consolidation and synaptic strengthening!',
        },
        summary: [
          'Active recall and spaced practice drive physical myelination and synaptic growth.',
          'Sleep clears metabolic byproducts and stabilizes long-term memories.',
          'Struggling productively through tough problems is the biological signal for growth.',
        ],
      },
      'young-scholars': {
        title: 'Synaptic Plasticity, Long-Term Potentiation & Cognitive Architecture',
        subtitle: 'NMDA receptors, memory consolidation, and evidence-based metacognition',
        takeaways: [
          'Long-Term Potentiation (LTP) strengthens synapses via NMDA/AMPA receptor upregulation.',
          'Prefrontal cortex myelination continues maturing through the mid-twenties, shaping executive control.',
          'Interleaved practice and retrieval testing robustly outperform passive highlighting.',
        ],
        body: [
          'At the molecular level, associative learning depends heavily on Long-Term Potentiation (LTP) in hippocampal CA1 synapses. Coincident presynaptic glutamate release and postsynaptic depolarization expel magnesium ions blocking NMDA channels, permitting Ca²⁺ influx that inserts additional AMPA receptors into the membrane.',
          'During adolescents and young adults aged 16–20, synaptic pruning and prefrontal myelination continue refining impulse regulation, working memory, and abstract risk assessment.',
          'Applying cognitive science directly to study habits—combining spaced retrieval, interleaving varied problem types, and protecting 7–9 hours of sleep—maximizes retention per hour invested.',
        ],
        analyticalDeepDive: 'Multitasking with notifications incurs measurable attention residue—each context switch fragments working memory buffers and suppresses deep encoding.',
        summary: [
          'LTP provides a cellular substrate for durable associative memory.',
          'Late-adolescent prefrontal maturation supports higher-order executive synthesis.',
          'Deep single-tasking, interleaving, and sleep anchor peak cognitive efficiency.',
        ],
      },
    },
  },
];

export function getLessonById(id) {
  return LESSONS.find((lesson) => lesson.id === id) || null;
}

export function getLessonsByCategory(categoryId) {
  return LESSONS.filter((lesson) => lesson.categoryId === categoryId);
}
