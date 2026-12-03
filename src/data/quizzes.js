/**
 * Interactive Age-Tailored Quizzes for Every Lesson + Daily GK Challenges
 * Every answer provides encouraging, zero-shaming feedback and clear explanations.
 */

export const QUIZZES = {
  'wk-wonders': {
    'early-explorers': [
      {
        question: 'What shape do the ancient Egyptian pyramids look like?',
        options: ['Giant stone triangles', 'Square cupcakes', 'Round bubbles'],
        correctIndex: 0,
        explanation: 'Yes! Pyramids have wide flat bases and triangle sides pointing up to the sunny sky.',
      },
      {
        question: 'Where does the Great Wall wind across green hills?',
        options: ['Across long hills and mountains', 'Under the ocean', 'Inside a tiny box'],
        correctIndex: 0,
        explanation: 'People placed bricks side by side across miles of hills and valleys!',
      },
      {
        question: 'How did people build big wonders?',
        options: ['By working together step by step', 'By snapping fingers once', 'By wishing on a cloud'],
        correctIndex: 0,
        explanation: 'Teamwork and patience helped people build wonderful places together!',
      },
    ],
    'junior-discoverers': [
      {
        question: 'Into what kind of rock was the ancient city of Petra carved?',
        options: ['Pink sandstone cliffs', 'White icebergs', 'Dark lava glass'],
        correctIndex: 0,
        explanation: 'The Nabataeans carved Petra straight into rose-red sandstone cliffs in Jordan!',
      },
      {
        question: 'How did Inca builders make Machu Picchu walls stay steady during earthquakes?',
        options: ['Tightly fitted stones without mortar', 'Thick rubber cushions', 'Steel bolts'],
        correctIndex: 0,
        explanation: 'Their dry-stone blocks fit so tightly together that they vibrate slightly and resettle safely.',
      },
      {
        question: 'Which continent is home to Machu Picchu?',
        options: ['South America', 'Australia', 'Antarctica'],
        correctIndex: 0,
        explanation: 'Machu Picchu sits high in the Peruvian Andes of South America!',
      },
    ],
    'knowledge-seekers': [
      {
        question: 'What natural ingredient makes ancient Roman marine concrete grow stronger in seawater?',
        options: ['Volcanic ash (pozzolana)', 'Crushed seashells', 'Pine sap'],
        correctIndex: 0,
        explanation: 'Volcanic ash reacts with seawater to form interlocking aluminum tobermorite crystals that heal cracks.',
      },
      {
        question: 'Why did Inca doorways often use a trapezoidal shape (wider at bottom than top)?',
        options: ['To distribute loads and resist seismic buckling', 'To save wood for boats', 'To confuse wild birds'],
        correctIndex: 0,
        explanation: 'Trapezoidal openings channel upper wall weight outward and resist shaking during earthquakes.',
      },
      {
        question: 'How does the Taj Mahal distribute its massive marble dome weight near the Yamuna River?',
        options: ['Deep masonry wells filled with stone and timber', 'Hollow plastic rafts', 'Deep permafrost pillars'],
        correctIndex: 0,
        explanation: 'Deep stone-and-timber well foundations stabilize the heavy monument on soft riverbanks.',
      },
    ],
    'young-scholars': [
      {
        question: 'Which 1972 international framework established collective stewardship for sites of universal cultural and natural value?',
        options: ['UNESCO World Heritage Convention', 'Kyoto Protocol', 'Bretton Woods Accord'],
        correctIndex: 0,
        explanation: 'Adopted in 1972, the World Heritage Convention formalizes international cooperation to preserve cultural and natural heritage.',
      },
      {
        question: 'How do 3D LiDAR photogrammetry surveys assist modern monument conservation?',
        options: ['By building millimeter-accurate digital twins to monitor erosion', 'By painting marble surfaces waterproof', 'By replacing stone foundations with steel'],
        correctIndex: 0,
        explanation: 'LiDAR captures non-invasive high-resolution baselines for tracking structural shifts and guiding restoration.',
      },
      {
        question: 'Which compounding urban and environmental factor increasingly accelerates coastal heritage decay?',
        options: ['Rising sea levels and salt crystallization inside masonry pores', 'Decreasing wind speeds', 'Excessive snow reflection'],
        correctIndex: 0,
        explanation: 'Saline water wicks into porous brick and stone, expanding as salts crystallize and flaking surfaces.',
      },
    ],
  },

  'wk-greetings': {
    'early-explorers': [
      {
        question: 'What friendly word means "Hello!" in Spain and Mexico?',
        options: ['Hola', 'Meow', 'Zoom'],
        correctIndex: 0,
        explanation: '"Hola!" is a bright, cheerful way to say hello in Spanish!',
      },
      {
        question: 'What gentle greeting do people share in India by pressing palms together?',
        options: ['Namaste', 'Splash', 'Beep'],
        correctIndex: 0,
        explanation: 'Pressing palms together and saying "Namaste" shows warmth and kindness!',
      },
      {
        question: 'Which friendly expression is understood everywhere on Earth?',
        options: ['A warm smile', 'Hiding behind a pillow', 'Frowning'],
        correctIndex: 0,
        explanation: 'A kind smile welcomes friends in every country!',
      },
    ],
    'junior-discoverers': [
      {
        question: 'Roughly how many living languages are spoken across the world today?',
        options: ['Over 7,000', 'About 12', 'Exactly 100'],
        correctIndex: 0,
        explanation: 'Earth is home to more than 7,000 living languages—each carrying unique stories and songs!',
      },
      {
        question: 'What do tiny clay lamps called diyas celebrate during Diwali?',
        options: ['Light, hope, and wisdom', 'Winter snowstorms', 'Summer camp'],
        correctIndex: 0,
        explanation: 'Diyas symbolize inner light overcoming darkness during the festival of Diwali.',
      },
      {
        question: 'Which festival welcomes the New Year in Thailand with joyful water splashes?',
        options: ['Songkran', 'Halloween', 'Thanksgiving'],
        correctIndex: 0,
        explanation: 'Songkran celebrates renewal and community blessing with festive water play!',
      },
    ],
    'knowledge-seekers': [
      {
        question: 'What characterizes a "high-context" communication culture?',
        options: ['Heavy reliance on tone, relationships, and unspoken cues', 'Using only written contracts', 'Speaking at double speed'],
        correctIndex: 0,
        explanation: 'In high-context communication, shared background and non-verbal cues carry substantial meaning.',
      },
      {
        question: 'What does the traditional Māori hongi greeting symbolize?',
        options: ['Sharing the breath of life and unity', 'Challenging a rival', 'Closing a trade deal'],
        correctIndex: 0,
        explanation: 'Gently touching noses and foreheads signifies sharing ha (the breath of life) in peace.',
      },
      {
        question: 'What mindset helps prevent misunderstandings across unfamiliar cultural gestures?',
        options: ['Cultural humility and curious listening', 'Assuming your own habit is universal', 'Avoiding eye contact forever'],
        correctIndex: 0,
        explanation: 'Asking respectfully and observing context turns cultural differences into collaboration.',
      },
    ],
    'young-scholars': [
      {
        question: 'Approximately what share of the world’s ~7,000 languages face endangerment this century?',
        options: ['Around 40%', 'Less than 1%', 'Over 95%'],
        correctIndex: 0,
        explanation: 'Linguists estimate roughly 40% of living languages risk losing intergenerational speakers without active support.',
      },
      {
        question: 'Why does language loss concern ecologists as well as linguists?',
        options: ['Indigenous languages encode unique local botanical and ecological classifications', 'Older languages run faster on servers', 'Fewer languages mean fewer mountain ranges'],
        correctIndex: 0,
        explanation: 'Local lexicons preserve detailed empirical knowledge of regional species, tides, and seasonal cycles.',
      },
      {
        question: 'Which educational model has shown strong success reversing language decline in places like Hawaii and New Zealand?',
        options: ['Early-childhood immersion schooling', 'Eliminating written alphabets', 'Restricting language to museums'],
        correctIndex: 0,
        explanation: 'Immersion "language nests" restore natural fluency across young generations.',
      },
    ],
  },

  'st-electricity': {
    'early-explorers': [
      {
        question: 'What happens when you flip a light switch ON?',
        options: ['The wire bridge closes so light can glow', 'Rain falls out of the lamp', 'The room goes to sleep'],
        correctIndex: 0,
        explanation: 'Flipping the switch closes the path so gentle electricity lights the bulb!',
      },
      {
        question: 'Who should always handle wall plugs and outlets?',
        options: ['A trusted grown-up', 'A puppy', 'A toddler alone'],
        correctIndex: 0,
        explanation: 'Great safety choice! Always ask a grown-up before touching plugs or outlets.',
      },
      {
        question: 'Electricity moves through covered wires a bit like...',
        options: ['Water flowing inside a garden hose', 'Cookies baking in snow', 'A sleeping turtle'],
        correctIndex: 0,
        explanation: 'Just like water flows inside a hose, electricity travels neatly inside covered wires!',
      },
    ],
    'junior-discoverers': [
      {
        question: 'Why are electrical wires covered in colorful plastic or rubber?',
        options: ['Plastic is an insulator that keeps electricity safely inside', 'To make wires heavier', 'Because copper dissolves in air'],
        correctIndex: 0,
        explanation: 'Insulators block electricity from escaping, keeping our hands safe while copper conducts inside.',
      },
      {
        question: 'What happens if a wire breaks anywhere inside a single-loop circuit?',
        options: ['The loop opens and the bulb turns off', 'The bulb shines twice as bright', 'The battery floats'],
        correctIndex: 0,
        explanation: 'Electrons need a complete, unbroken loop to keep flowing!',
      },
      {
        question: 'Which two sources create clean renewable electricity without smoke?',
        options: ['Solar panels and wind turbines', 'Plastic bags and glue', 'Sandcastles and mud'],
        correctIndex: 0,
        explanation: 'Solar cells capture sunlight and wind turbines harness moving air cleanly!',
      },
    ],
    'knowledge-seekers': [
      {
        question: 'Using Ohm’s Law (V = I × R), what current flows when 12 V drives a 4 Ω resistor?',
        options: ['3 amperes', '48 amperes', '0.33 amperes'],
        correctIndex: 0,
        explanation: 'I = V / R = 12 V / 4 Ω = 3 A. Nice calculation!',
      },
      {
        question: 'Why do power grids step voltage way up for long-distance transmission?',
        options: ['Higher voltage lowers current, cutting I²R heat losses in cables', 'High voltage makes wires lighter', 'Low voltage travels slower than sound'],
        correctIndex: 0,
        explanation: 'Because resistive heat loss equals I²R, halving current cuts transmission heat loss by 75%!',
      },
      {
        question: 'Why do modern renewable grids pair solar farms with grid-scale batteries?',
        options: ['To store midday surplus for evening demand', 'To slow down wind speed', 'To turn AC into sunlight'],
        correctIndex: 0,
        explanation: 'Storage bridges sunny afternoons and evening peak demand smoothly.',
      },
    ],
    'young-scholars': [
      {
        question: 'What physical mechanism generates electric current inside a silicon photovoltaic cell?',
        options: ['Photons exceeding the ~1.1 eV band gap liberate electron-hole pairs across a p-n junction', 'Mini steam turbines inside silicon wafers', 'Thermal friction between glass panes'],
        correctIndex: 0,
        explanation: 'Above-band-gap photons excite electrons across the depletion zone’s built-in electric field, producing DC power.',
      },
      {
        question: 'Why are grid-forming inverters valuable on high-renewable electricity grids?',
        options: ['They synthesize voltage/frequency inertia without fossil spinning reserves', 'They convert DC into coal ash', 'They eliminate the need for substations'],
        correctIndex: 0,
        explanation: 'Grid-forming inverters establish stable voltage and frequency references when synchronous generators retire.',
      },
      {
        question: 'What does the "Duck Curve" describe in solar-heavy power markets?',
        options: ['Midday net-load depression followed by steep evening ramping demand', 'Seasonal migration near hydro dams', 'Transformer hum at 60 Hz'],
        correctIndex: 0,
        explanation: 'Abundant midday solar depresses net load before sunset requires rapid evening dispatch or storage discharge.',
      },
    ],
  },

  'st-ai-basics': {
    'early-explorers': [
      {
        question: 'Who writes the step-by-step instructions that robots follow?',
        options: ['Clever human engineers', 'Squirrels in trees', 'Rainclouds'],
        correctIndex: 0,
        explanation: 'People design and teach robots how to help us safely!',
      },
      {
        question: 'What makes humans special compared to robots?',
        options: ['Humans have feelings, imagination, and kindness', 'Robots eat ice cream', 'Humans are made of plastic'],
        correctIndex: 0,
        explanation: 'Robots are helpful tools, while humans bring empathy, creativity, and care!',
      },
      {
        question: 'Where can helpful robots work?',
        options: ['Cleaning floors, helping doctors, or exploring Mars', 'Growing apples on trees', 'Sleeping under beds'],
        correctIndex: 0,
        explanation: 'From cozy homes to distant Mars rovers, robots help humans explore and tidy up!',
      },
    ],
    'junior-discoverers': [
      {
        question: 'How does machine learning figure out what is in a photo?',
        options: ['By spotting patterns across thousands of labeled examples', 'By guessing randomly without looking', 'By asking a magic wand'],
        correctIndex: 0,
        explanation: 'AI learns patterns—like whiskers or wheel shapes—from large collections of examples!',
      },
      {
        question: 'Why should learners always double-check important answers from an AI tool?',
        options: ['AI predicts patterns and can still make confident mistakes', 'AI computers only work on Tuesdays', 'Computers hate reading books'],
        correctIndex: 0,
        explanation: 'Fact-checking keeps you in control as a sharp, critical thinker!',
      },
      {
        question: 'What is "coding"?',
        options: ['Writing clear step-by-step instructions a computer can follow', 'Painting a monitor blue', 'Hiding secret snacks'],
        correctIndex: 0,
        explanation: 'Code turns human ideas into logical steps computers execute!',
      },
    ],
    'knowledge-seekers': [
      {
        question: 'What happens if an AI model is trained on incomplete or biased historical data?',
        options: ['The model reproduces and amplifies those biases in its predictions', 'The computer automatically fixes society’s biases', 'The screen turns grayscale'],
        correctIndex: 0,
        explanation: 'Because models learn statistical patterns from training sets, dataset audits are vital.',
      },
      {
        question: 'What does a loss function do while training a neural network?',
        options: ['Measures prediction error so weights can adjust closer to the true answer', 'Deletes unused files on your laptop', 'Boosts screen brightness'],
        correctIndex: 0,
        explanation: 'Gradient descent uses the loss score to nudge weights toward higher accuracy.',
      },
      {
        question: 'Why does "distribution shift" challenge self-driving vision models?',
        options: ['Real conditions like heavy snow differ from sunny training examples', 'Cars cannot drive uphill', 'Cameras forget how to save JPEGs'],
        correctIndex: 0,
        explanation: 'Models perform reliably only when test environments match conditions represented in training.',
      },
    ],
    'young-scholars': [
      {
        question: 'What architectural innovation allowed Transformers to process long context dependencies in parallel?',
        options: ['Self-attention mechanisms weighting token relationships simultaneously', 'Manual punch-card sorting', 'Single-layer linear regression'],
        correctIndex: 0,
        explanation: 'Self-attention computes pairwise token relevance across sequences without sequential recurrent bottlenecks.',
      },
      {
        question: 'Why does Retrieval-Augmented Generation (RAG) reduce hallucination risk in LLM applications?',
        options: ['It grounds generation in verifiable external documents retrieved at inference time', 'It removes all punctuation', 'It doubles parameter count randomly'],
        correctIndex: 0,
        explanation: 'Grounding responses in cited source passages anchors probabilistic generation to factual evidence.',
      },
      {
        question: 'What does "mechanistic interpretability" aim to uncover?',
        options: ['How internal neural circuits represent features and execute reasoning steps', 'How fast keyboards wear out', 'How much copper cables cost'],
        correctIndex: 0,
        explanation: 'Interpretability maps internal activations to human-understandable concepts for safer auditing.',
      },
    ],
  },

  'hc-ancient-egypt': {
    'early-explorers': [
      {
        question: 'Which big river helped farms grow in ancient Egypt?',
        options: ['The Nile River', 'A chocolate river', 'A bathtub'],
        correctIndex: 0,
        explanation: 'The sparkling Nile River brought water across the warm desert!',
      },
      {
        question: 'What did ancient Egyptian hieroglyphs look like?',
        options: ['Little pictures of birds, eyes, and waves', 'Sticky notes', 'Video games'],
        correctIndex: 0,
        explanation: 'Scribes drew beautiful little pictures to write words and stories!',
      },
      {
        question: 'Which furry animal was especially loved as a pet in ancient Egypt?',
        options: ['Cats', 'Polar bears', 'Penguins'],
        correctIndex: 0,
        explanation: 'Ancient Egyptians adored graceful cats and even painted them in murals!',
      },
    ],
    'junior-discoverers': [
      {
        question: 'From what Nile plant did ancient Egyptians weave early writing sheets?',
        options: ['Papyrus reeds', 'Oak bark', 'Cotton candy'],
        correctIndex: 0,
        explanation: 'Papyrus reeds were pressed into smooth scrolls—and gave us the word "paper"!',
      },
      {
        question: 'Which artifact containing three scripts finally helped scholars decode hieroglyphs?',
        options: ['The Rosetta Stone', 'A golden compass', 'A sunken submarine'],
        correctIndex: 0,
        explanation: 'Comparing Ancient Greek with Egyptian scripts on the Rosetta Stone unlocked hieroglyphs in 1822!',
      },
      {
        question: 'Why were yearly Nile floods helpful instead of scary for farmers?',
        options: ['They left behind rich dark soil ideal for planting crops', 'They washed away every pyramid', 'They froze the sand solid'],
        correctIndex: 0,
        explanation: 'Predictable seasonal silt nourished wheat, barley, and vegetables every year.',
      },
    ],
    'knowledge-seekers': [
      {
        question: 'Which Bronze Age urban center was famous for covered brick drainage and standardized 1:2:4 bricks?',
        options: ['The Indus Valley Civilization (Mohenjo-daro & Harappa)', 'Viking Iceland', 'Polynesian Rapa Nui'],
        correctIndex: 0,
        explanation: 'Indus Valley engineers pioneered urban sanitation and uniform weights and brick ratios.',
      },
      {
        question: 'Why did making bronze require long-distance ancient trade networks?',
        options: ['Copper and tin ores rarely occur naturally in the same region', 'Tin melts only in Antarctica', 'Bronze grew on cedar trees'],
        correctIndex: 0,
        explanation: 'Combining ~90% copper with ~10% tin connected miners and merchants across thousands of kilometers.',
      },
      {
        question: 'Around roughly what era did early writing systems like cuneiform and hieroglyphs emerge?',
        options: ['Around 3200 BCE', 'Around 1950 CE', 'Around 500 CE'],
        correctIndex: 0,
        explanation: 'Both Mesopotamia and Egypt developed formal scripts by ~3200 BCE to track trade and history.',
      },
    ],
    'young-scholars': [
      {
        question: 'Why do historians cross-reference royal temple inscriptions with diplomatic archives like the Amarna Letters?',
        options: ['Monuments reflect state ideology, whereas correspondence reveals pragmatic diplomacy', 'Temple stone decays faster than clay', 'Letters were written in modern English'],
        correctIndex: 0,
        explanation: 'Triangulating propaganda monuments against administrative letters yields balanced historiography.',
      },
      {
        question: 'What consensus best explains the Late Bronze Age Collapse (~1177 BCE)?',
        options: ['A cascading system crisis of megadroughts, disrupted tin routes, rebellions, and migrations', 'A single volcanic eruption in Spain', 'Sudden invention of steam trains'],
        correctIndex: 0,
        explanation: 'Paleoclimate pollen records and archaeological layers point to multi-factor systemic collapse.',
      },
      {
        question: 'How does isotope analysis on skeletal remains enrich archaeological research?',
        options: ['It reconstructs ancient diets and geographic migration patterns', 'It translates poetry automatically', 'It predicts future earthquakes'],
        correctIndex: 0,
        explanation: 'Strontium and carbon/nitrogen isotopes reveal where individuals grew up and what foods they consumed.',
      },
    ],
  },

  'hc-printing-press': {
    'early-explorers': [
      {
        question: 'Before printing machines, how were books made?',
        options: ['Written slowly by hand', 'Downloaded over Wi-Fi', 'Grown on apple trees'],
        correctIndex: 0,
        explanation: 'Long ago, scribes wrote every single letter carefully by hand!',
      },
      {
        question: 'How did letter stamps help make lots of books?',
        options: ['Stamps pressed neat inked letters quickly onto pages', 'Stamps sang lullabies', 'Stamps folded paper airplanes'],
        correctIndex: 0,
        explanation: 'Pressing inked stamps made whole pages fast so libraries could share books!',
      },
      {
        question: 'Where can you borrow lots of books to explore today?',
        options: ['A library', 'A volcano', 'A cloud'],
        correctIndex: 0,
        explanation: 'Libraries are treasure houses of stories and facts for everyone!',
      },
    ],
    'junior-discoverers': [
      {
        question: 'Where were woodblock printing and Bi Sheng’s movable clay type invented centuries before Europe?',
        options: ['China', 'Brazil', 'Norway'],
        correctIndex: 0,
        explanation: 'Inventors in Tang and Song Dynasty China pioneered both woodblock printing and movable type!',
      },
      {
        question: 'Where does the printer’s term "uppercase" come from?',
        options: ['Capital metal letters were stored in the upper wooden tray (case)', 'Books read only upstairs', 'Letters shouted loudly'],
        correctIndex: 0,
        explanation: 'Typesetters kept capitals in the upper tray and small letters in the lower tray!',
      },
      {
        question: 'What happened across Europe within 50 years of Gutenberg’s ~1440 printing press?',
        options: ['Millions of affordable books spread science, maps, and stories', 'Everyone stopped reading', 'Paper disappeared completely'],
        correctIndex: 0,
        explanation: 'Printing multiplied books rapidly and helped everyday families learn to read.',
      },
    ],
    'knowledge-seekers': [
      {
        question: 'Why did printing identical diagrams accelerate the Scientific Revolution?',
        options: ['Scholars across cities could verify exact star tables and anatomy sketches without copying errors', 'Ink glowed in the dark', 'Books weighed zero grams'],
        correctIndex: 0,
        explanation: 'Standardized, error-free printing allowed reproducible observation across continents.',
      },
      {
        question: 'Why were Gutenberg’s movable metal letters cast backward (mirror-reversed)?',
        options: ['So pressing inked type onto paper produced right-way-round text', 'To save tin', 'By accident'],
        correctIndex: 0,
        explanation: 'Like any rubber stamp, mirror-image type prints readable letters onto the page!',
      },
      {
        question: 'What impact did printing in everyday vernacular languages have?',
        options: ['More ordinary citizens could read science, poetry, and laws directly', 'Only kings could read', 'Maps stopped using compasses'],
        correctIndex: 0,
        explanation: 'Vernacular publishing broadened literacy and public debate dramatically.',
      },
    ],
    'young-scholars': [
      {
        question: 'According to historian Elizabeth Eisenstein, how did print fundamentally restructure knowledge?',
        options: ['Through standardization, cross-referencing, and cumulative error correction', 'By eliminating libraries', 'By banning mathematical notation'],
        correctIndex: 0,
        explanation: 'Print transformed isolated manuscripts into an accumulative, verifiable public archive.',
      },
      {
        question: 'What parallel links sixteenth-century pamphlet waves with today’s social web?',
        options: ['Sharp drops in publishing friction accelerate both open inquiry and misinformation', 'Both eliminated paper manufacturing', 'Both restricted literacy to universities'],
        correctIndex: 0,
        explanation: 'Lower distribution cost democratizes voices while demanding stronger source verification habits.',
      },
      {
        question: 'When distribution costs approach zero, what becomes the scarcest resource in an information ecosystem?',
        options: ['Verified accuracy and trusted human attention', 'Blank sheets of parchment', 'Ink pigments'],
        correctIndex: 0,
        explanation: 'Information abundance shifts societal value toward editorial verification and critical literacy.',
      },
    ],
  },

  'sp-olympic-spirit': {
    'early-explorers': [
      {
        question: 'What do the five colorful Olympic rings stand for?',
        options: ['Friends from around the whole world playing together', 'Five giant donuts', 'Five rainy days'],
        correctIndex: 0,
        explanation: 'The interlocking rings celebrate nations joining in peace and fun!',
      },
      {
        question: 'What makes someone a great sport after a race?',
        options: ['Saying "Good game!" and cheering for friends', 'Hiding the ball', 'Never taking turns'],
        correctIndex: 0,
        explanation: 'Kindness and fair play make every game joyful for everyone!',
      },
      {
        question: 'What helps keep our muscles and hearts strong?',
        options: ['Running, jumping, and active play every day', 'Sitting still all week', 'Never drinking water'],
        correctIndex: 0,
        explanation: 'Moving our bodies every day gives us bouncy energy!',
      },
    ],
    'junior-discoverers': [
      {
        question: 'Where did the ancient Olympic Games begin around 776 BCE?',
        options: ['Olympia, Greece', 'London, England', 'Tokyo, Japan'],
        correctIndex: 0,
        explanation: 'Athletes gathered in Olympia, Greece, under a sacred peace truce!',
      },
      {
        question: 'Which word was added to the Olympic motto in 2021 ("Faster, Higher, Stronger — ...")?',
        options: ['Together', 'Louder', 'Sleepier'],
        correctIndex: 0,
        explanation: '"Together" highlights solidarity, teamwork, and mutual support across nations!',
      },
      {
        question: 'What do the Paralympic Games celebrate?',
        options: ['Elite athletes with physical, visual, or intellectual impairments', 'Only video games', 'Cooking contests'],
        correctIndex: 0,
        explanation: 'Paralympic athletes showcase extraordinary skill, adaptive engineering, and perseverance!',
      },
    ],
    'knowledge-seekers': [
      {
        question: 'Why does the Fosbury Flop help high jumpers clear higher bars?',
        options: ['Arching backward lets the jumper’s center of mass pass slightly beneath the bar', 'It spins air beneath their shoes', 'It makes the bar bend downward'],
        correctIndex: 0,
        explanation: 'Clever biomechanics! Bending over the bar minimizes how high your center of mass must rise.',
      },
      {
        question: 'Why do golf balls have dimples instead of smooth surfaces?',
        options: ['Dimples energize a thin boundary layer to reduce aerodynamic wake drag', 'Dimples collect rainwater for weight', 'Smooth balls melt in sunlight'],
        correctIndex: 0,
        explanation: 'A turbulent boundary layer clings farther around the ball, cutting pressure drag sharply!',
      },
      {
        question: 'When does most muscle tissue repair and memory consolidation for motor skills occur?',
        options: ['During deep sleep', 'While skipping water breaks', 'Only during sprints'],
        correctIndex: 0,
        explanation: 'Quality sleep releases growth hormones and cements athletic coordination.',
      },
    ],
    'young-scholars': [
      {
        question: 'Which physiological metric measures maximal aerobic oxygen uptake in mL/kg/min?',
        options: ['VO₂ max', 'BMI', 'Resting blood glucose'],
        correctIndex: 0,
        explanation: 'VO₂ max reflects integrated cardiovascular oxygen delivery and mitochondrial muscle extraction.',
      },
      {
        question: 'How does the Athlete Biological Passport strengthen anti-doping enforcement?',
        options: ['By tracking longitudinal individual biomarker baselines over time', 'By banning high-altitude training camps', 'By testing shoes for foam'],
        correctIndex: 0,
        explanation: 'Monitoring personalized hematological profiles flags anomalous physiological shifts even between events.',
      },
      {
        question: 'What cellular adaptation does consistent Zone-2 aerobic training stimulate?',
        options: ['Mitochondrial biogenesis and slow-twitch capillarization', 'Loss of red blood cells', 'Instant cartilage hardening'],
        correctIndex: 0,
        explanation: 'Steady aerobic volume builds capillary networks and mitochondrial enzymes for fat oxidation.',
      },
    ],
  },

  'sp-team-strategy': {
    'early-explorers': [
      {
        question: 'What helps everyone have fun in a team game?',
        options: ['Passing the ball and taking turns', 'Keeping the ball forever', 'Looking away'],
        correctIndex: 0,
        explanation: 'Sharing passes lets every teammate feel included and excited!',
      },
      {
        question: 'What should teammates do when someone drops a ball?',
        options: ['Say "Nice try, you got this!"', 'Laugh unkindly', 'Walk off the field'],
        correctIndex: 0,
        explanation: 'Encouraging friends builds bravery and team spirit!',
      },
      {
        question: 'Why is carrying a big object easier with two friends?',
        options: ['Teamwork shares the weight and makes jobs smoother', 'Gravity disappears', 'Objects turn into feathers'],
        correctIndex: 0,
        explanation: 'Working together turns tricky jobs into fun teamwork!',
      },
    ],
    'junior-discoverers': [
      {
        question: 'In team sports, what is an "assist"?',
        options: ['A smart pass that sets up a teammate to score', 'A whistle blown by the coach', 'Sitting on the bench'],
        correctIndex: 0,
        explanation: 'Assists celebrate teamwork—creating great scoring chances for teammates!',
      },
      {
        question: 'Why do soccer coaches encourage players to form triangles instead of crowding the ball?',
        options: ['Triangles give the ball carrier two clear passing options', 'Triangles look funny on TV', 'Crowding makes the grass grow faster'],
        correctIndex: 0,
        explanation: 'Smart spacing creates open lanes and keeps defenders guessing!',
      },
      {
        question: 'Why does every team need defenders as well as forwards?',
        options: ['Defenders protect space and start attacks safely from the back', 'Forwards never touch the ball', 'Defenders carry scoreboards'],
        correctIndex: 0,
        explanation: 'Great teams balance solid defense with creative offense!',
      },
    ],
    'knowledge-seekers': [
      {
        question: 'What does Expected Goals (xG) measure in football analytics?',
        options: ['Shot quality probability based on angle, distance, and defender pressure', 'How loud fans cheer', 'Total miles run after the match'],
        correctIndex: 0,
        explanation: 'xG evaluates whether a team generated high-percentage chances rather than relying only on final luck.',
      },
      {
        question: 'What strategic advantage does a basketball pick-and-roll create?',
        options: ['Forces two defenders into a split-second choice, creating an open lane or shooter', 'Stops the shot clock', 'Shrinks the three-point line'],
        correctIndex: 0,
        explanation: 'Screens force defensive switches or double-teams that open high-value space.',
      },
      {
        question: 'Why do baseball and cricket captains use historical spray charts to position fielders?',
        options: ['To cover high-probability hit zones mathematically', 'To match jersey colors', 'To confuse umpires'],
        correctIndex: 0,
        explanation: 'Aligning defenders with empirical hit distributions turns more balls into outs.',
      },
    ],
    'young-scholars': [
      {
        question: 'How does Expected Threat (xT) improve upon simple assist counts in football analytics?',
        options: ['It values progressive carries and passes that move possession into higher-scoring Markov states', 'It only counts corner kicks', 'It ignores defender locations'],
        correctIndex: 0,
        explanation: 'xT models the pitch as a Markov grid, rewarding line-breaking progression before the final shot.',
      },
      {
        question: 'What do continuous "pitch control" surfaces compute from 25+ Hz optical tracking data?',
        options: ['Real-time spatial probability of which team reaches each coordinate first given player velocities', 'Stadium ticket pricing', 'Grass moisture depth'],
        correctIndex: 0,
        explanation: 'Integrating position and velocity vectors maps off-ball space control dynamically.',
      },
      {
        question: 'Why do win-probability models sometimes recommend aggressive fourth-down or late-innings tactics?',
        options: ['Expected-value calculations maximize championship odds over risk-averse tradition', 'Coaches dislike punting', 'Rules prohibit conservative play'],
        correctIndex: 0,
        explanation: 'Objective expected-value modeling avoids status-quo bias in high-leverage moments.',
      },
    ],
  },

  'ev-word-roots': {
    'early-explorers': [
      {
        question: 'What does adding "un-" to the front of "happy" make?',
        options: ['Unhappy (not happy)', 'Super-happy', 'Purple'],
        correctIndex: 0,
        explanation: 'Snap! Putting "un-" in front flips a word to mean "not"!',
      },
      {
        question: 'What does "joyful" mean when we snap "-ful" onto "joy"?',
        options: ['Full of joy!', 'Lost all joy', 'Sleepy'],
        correctIndex: 0,
        explanation: '"-ful" means "full of"—like playful, helpful, and joyful!',
      },
      {
        question: 'Playing with word blocks helps us...',
        options: ['Build and understand lots of new words', 'Forget our ABCs', 'Turn books upside down'],
        correctIndex: 0,
        explanation: 'Snapping prefixes and suffixes together makes reading super fun!',
      },
    ],
    'junior-discoverers': [
      {
        question: 'If "tele-" means far away and "scope" means look, what does a telescope do?',
        options: ['Lets you look at objects far away in space', 'Makes phone calls', 'Measures temperature'],
        correctIndex: 0,
        explanation: 'Spot on! Knowing Greek roots helps decode big science words right away.',
      },
      {
        question: 'What does the Greek root "bio-" mean in biology and biography?',
        options: ['Life', 'Rock', 'Cloud'],
        correctIndex: 0,
        explanation: '"Bio-" means life—so a biography is the story of someone’s life!',
      },
      {
        question: 'Which word contains the Latin root "aqua" (water)?',
        options: ['Aquarium', 'Astronaut', 'Bicycle'],
        correctIndex: 0,
        explanation: 'Aquarium, aquatic, and aqueduct all share the water root "aqua"!',
      },
    ],
    'knowledge-seekers': [
      {
        question: 'What is the difference between a word’s denotation and its connotation?',
        options: ['Denotation is literal dictionary meaning; connotation is emotional flavor', 'Denotation is only for verbs', 'They mean the exact same thing'],
        correctIndex: 0,
        explanation: 'Choosing "curious" vs. "nosy" changes connotation dramatically even with similar denotation.',
      },
      {
        question: 'Using the roots "omni" (all) + "sci" (know), what does "omniscient" mean?',
        options: ['All-knowing', 'Invisible', 'Fast-running'],
        correctIndex: 0,
        explanation: 'An omniscient narrator knows every character’s inner thoughts and feelings!',
      },
      {
        question: 'Which root connects "chronology", "chronic", and "synchronize"?',
        options: ['"Chron" meaning time', '"Bene" meaning good', '"Mal" meaning bad'],
        correctIndex: 0,
        explanation: 'All three trace to Greek chronos (time)!',
      },
    ],
    'young-scholars': [
      {
        question: 'How does replacing nominalizations ("conduct an analysis of") with active verbs ("analyze") improve prose?',
        options: ['It increases clarity, agency, and syntactic conciseness', 'It lengthens essays unnecessarily', 'It removes precision'],
        correctIndex: 0,
        explanation: 'Strong verbs place action clearly on subjects rather than burying meaning in abstract nouns.',
      },
      {
        question: 'What distinguishes "disinterested" from "uninterested" in formal English?',
        options: ['"Disinterested" means impartial/unbiased; "uninterested" means bored/lacking interest', 'Both mean bored', 'Both mean dishonest'],
        correctIndex: 0,
        explanation: 'Maintaining that distinction preserves precision in legal and academic writing.',
      },
      {
        question: 'What does "semantic shift" describe in historical linguistics?',
        options: ['How a word’s meaning narrows, broadens, or changes over centuries', 'Spelling words backward', 'Adding exclamation points'],
        correctIndex: 0,
        explanation: 'Words evolve with culture—for example, "nice" shifting from Latin nescius ("ignorant") to "pleasant."',
      },
    ],
  },

  'ev-vivid-words': {
    'early-explorers': [
      {
        question: 'Which word sounds like raindrops landing in a puddle?',
        options: ['Splash!', 'Silent', 'Square'],
        correctIndex: 0,
        explanation: 'Sound words like "splash" and "buzz" make stories bounce off the page!',
      },
      {
        question: 'Which sentence paints a brighter picture in your mind?',
        options: ['The fluffy green frog leaped splash into the pond!', 'A frog moved.', 'Water exists.'],
        correctIndex: 0,
        explanation: 'Adding color and sound words turns a sentence into a mini movie!',
      },
      {
        question: 'What sound word fits a flying bumblebee?',
        options: ['Buzz!', 'Crash!', 'Tick-tock!'],
        correctIndex: 0,
        explanation: 'Bzzzz! Sound words bring animal stories to life.',
      },
    ],
    'junior-discoverers': [
      {
        question: 'Which comparison is a simile?',
        options: ['Her laugh rang like silver bells', 'The classroom was a buzzing beehive', 'Piece of cake'],
        correctIndex: 0,
        explanation: 'Similes compare two things using "like" or "as"!',
      },
      {
        question: 'What does the idiom "a piece of cake" mean in everyday English?',
        options: ['Something felt very easy to do', 'You must bake dessert before homework', 'A broken plate'],
        correctIndex: 0,
        explanation: 'Idioms carry playful shared meanings beyond their literal words.',
      },
      {
        question: 'Which sentence uses a metaphor (direct comparison without "like" or "as")?',
        options: ['His backpack was a bottomless cavern', 'She ran as fast as a cheetah', 'The soup is hot'],
        correctIndex: 0,
        explanation: 'Calling the backpack a cavern directly paints its massive size!',
      },
    ],
    'knowledge-seekers': [
      {
        question: 'Which revision best follows "show, don’t tell" for nervousness?',
        options: ['Her fingers tightened around the cue card while the spotlight hummed', 'She felt extremely nervous inside', 'She was scared'],
        correctIndex: 0,
        explanation: 'Observable physical details let readers feel the emotion firsthand.',
      },
      {
        question: 'Why do strong verbs like "trudge" or "sprint" outperform weak verbs + adverbs ("walked heavily")?',
        options: ['Specific verbs pack vivid action and rhythm into fewer words', 'Adverbs are illegal in fiction', 'Verbs are always shorter'],
        correctIndex: 0,
        explanation: 'Exact verbs sharpen imagery and keep pacing crisp.',
      },
      {
        question: 'What rhetorical device is "We came, we saw, we conquered"?',
        options: ['Anaphora / parallel structure', 'Onomatopoeia', 'Hyperbole'],
        correctIndex: 0,
        explanation: 'Repeating a parallel grammatical pattern creates memorable cadence.',
      },
    ],
    'young-scholars': [
      {
        question: 'How do Aristotle’s appeals—ethos, logos, and pathos—work together in strong non-fiction?',
        options: ['Ethos establishes credibility, logos builds logic, and measured pathos conveys human stakes', 'Pathos replaces all evidence', 'Logos bans metaphors'],
        correctIndex: 0,
        explanation: 'Balancing credibility, logical proof, and resonance persuades thoughtful readers.',
      },
      {
        question: 'Why do skilled writers place a short declarative sentence right after a complex multi-clause sentence?',
        options: ['Syntactic contrast controls cadence and sharpens emphasis on a key conclusion', 'To meet word-count minimums', 'To avoid punctuation'],
        correctIndex: 0,
        explanation: 'Varying sentence rhythm prevents monotony and spotlights decisive points.',
      },
      {
        question: 'Which phrase exemplifies "antithesis" in rhetoric?',
        options: ['Juxtaposing contrasting ideas inside balanced grammatical clauses', 'Repeating the same adjective five times', 'Using passive voice in every line'],
        correctIndex: 0,
        explanation: 'Balanced contrast clarifies tension and makes arguments memorable.',
      },
    ],
  },

  'ca-clean-energy-2026': {
    'early-explorers': [
      {
        question: 'What do shiny blue solar panels catch to make electricity?',
        options: ['Warm sunshine', 'Mud puddles', 'Fallen leaves'],
        correctIndex: 0,
        explanation: 'Solar panels turn bright sunlight into clean power for schools and homes!',
      },
      {
        question: 'What spins tall white windmills on breezy hills?',
        options: ['Moving wind', 'Tiny hamsters', 'Ice cubes'],
        correctIndex: 0,
        explanation: 'Gentle and strong winds spin turbine blades to generate electricity!',
      },
      {
        question: 'Why do communities love clean solar and wind energy?',
        options: ['It helps keep our sky and air fresh and clean', 'It makes smoke clouds', 'It turns grass purple'],
        correctIndex: 0,
        explanation: 'Clean energy powers our lives while caring for birds, trees, and kids!',
      },
    ],
    'junior-discoverers': [
      {
        question: 'How do towns use solar power after the sun goes down at night?',
        options: ['Giant rechargeable battery parks store extra daytime sunlight', 'They mail sunshine in envelopes', 'They turn off all clocks'],
        correctIndex: 0,
        explanation: 'Battery storage parks save sunny afternoon power for cozy evenings!',
      },
      {
        question: 'Why is checking the publication date (November 18, 2026) helpful on a Current Affairs article?',
        options: ['It tells you how fresh and up-to-date the verified facts are', 'It picks your favorite color', 'It makes math harder'],
        correctIndex: 0,
        explanation: 'Smart readers always verify dates and sources on news stories!',
      },
      {
        question: 'How much of global electricity do solar and wind now generate according to the 2026 update?',
        options: ['Over one-third and growing fast', 'Zero percent', 'Only 0.01%'],
        correctIndex: 0,
        explanation: 'Solar and wind have grown rapidly into major pillars of world electricity!',
      },
    ],
    'knowledge-seekers': [
      {
        question: 'Why are sodium-ion batteries gaining attention alongside LFP lithium batteries for grid substations?',
        options: ['They use abundant salt-derived sodium instead of scarcer minerals', 'They weigh zero kilograms', 'They run without electrolytes'],
        correctIndex: 0,
        explanation: 'Stationary grid parks care more about cost, safety, and abundant materials than extreme lightness.',
      },
      {
        question: 'According to the Nov 2026 report, what is a major bottleneck for connecting new wind and solar?',
        options: ['Permitting and building high-voltage transmission lines', 'Running out of sunlight', 'Shortage of glass windows'],
        correctIndex: 0,
        explanation: 'Connecting windy plains and sunny deserts to cities requires modern transmission lines.',
      },
      {
        question: 'How does linking wide geographic regions through transmission lines improve grid reliability?',
        options: ['It smooths out local cloud cover and pairs sunny zones with windy regions', 'It stops clouds from forming', 'It doubles battery weight'],
        correctIndex: 0,
        explanation: 'Geographic diversity balances variable weather across interconnected grids.',
      },
    ],
    'young-scholars': [
      {
        question: 'Why is decarbonizing heavy industry (steel, cement, maritime shipping) harder than cleaning grid electricity?',
        options: ['High-temperature process heat and chemical reductions require solutions beyond standard grid power', 'Steel plants do not use energy', 'Electricity cannot power motors'],
        correctIndex: 0,
        explanation: 'Direct electrification struggles with ultra-high industrial heat, requiring green hydrogen or alternative chemistries.',
      },
      {
        question: 'Why must energy analysts distinguish nameplate capacity (GW) from actual generation (TWh)?',
        options: ['Capacity factor varies by resource (e.g., ~18–28% solar vs. ~40–55% offshore wind)', 'GW and TWh are identical units', 'Transmission lines ignore capacity factor'],
        correctIndex: 0,
        explanation: 'Actual delivered energy depends on both installed capacity and local resource availability.',
      },
      {
        question: 'What structural shift characterizes clean power vs. fossil generation economics in 2026?',
        options: ['Moving from ongoing volatile fuel costs toward upfront capital infrastructure', 'Replacing substations with wood', 'Removing all energy storage'],
        correctIndex: 0,
        explanation: 'Wind and solar have near-zero marginal fuel cost, making financing and grid capex decisive.',
      },
    ],
  },

  'ca-ocean-treaty-2026': {
    'early-explorers': [
      {
        question: 'What animals benefit when countries keep deep ocean waters safe and peaceful?',
        options: ['Whales, sea turtles, and colorful fish', 'Giraffes and camels', 'Tigers in snow'],
        correctIndex: 0,
        explanation: 'Protected ocean parks give whales and turtles clean, safe places to swim!',
      },
      {
        question: 'How can kids at home help keep oceans clean?',
        options: ['Put plastic and trash into bins and recycling', 'Throw bottles into street drains', 'Leave litter at the beach'],
        correctIndex: 0,
        explanation: 'Keeping neighborhoods tidy prevents litter from washing down streams to the sea!',
      },
      {
        question: 'Who teamed up to sign the ocean protection promise?',
        options: ['Many countries working together', 'Only one tiny boat', 'Nobody'],
        correctIndex: 0,
        explanation: 'When countries cooperate, our whole blue planet wins!',
      },
    ],
    'junior-discoverers': [
      {
        question: 'About how much of the world’s oceans lie in the open "High Seas" outside any single country’s borders?',
        options: ['Nearly two-thirds', 'Only 2%', 'None at all'],
        correctIndex: 0,
        explanation: 'Almost two-thirds of the ocean is shared international water—which is why a global treaty matters!',
      },
      {
        question: 'What does the global "30 by 30" nature goal aim to protect by the year 2030?',
        options: ['30% of Earth’s land and oceans', '30 fish tanks', '30 mountains only'],
        correctIndex: 0,
        explanation: 'Countries are partnering to safeguard 30% of terrestrial and marine ecosystems by 2030!',
      },
      {
        question: 'What is the publication date of this verified High Seas article?',
        options: ['October 29, 2026', 'January 1, 1990', 'December 25, 2050'],
        correctIndex: 0,
        explanation: 'Great attention to detail—checking verification dates builds strong media literacy!',
      },
    ],
    'knowledge-seekers': [
      {
        question: 'What does the acronym BBNJ stand for in the UN High Seas Treaty?',
        options: ['Biodiversity Beyond National Jurisdiction', 'Boats Built Near Japan', 'Blue Whale Navigation Journal'],
        correctIndex: 0,
        explanation: 'BBNJ establishes legal governance for marine life beyond 200-nautical-mile national zones.',
      },
      {
        question: 'How do well-enforced Marine Protected Areas (MPAs) help neighboring fisheries?',
        options: ['The "spillover effect" sends thriving fish populations outward into nearby waters', 'Fish learn to swim on land', 'MPAs block all sunlight'],
        correctIndex: 0,
        explanation: 'Older, larger fish inside reserves produce vastly more offspring that replenish surrounding seas.',
      },
      {
        question: 'Why do ocean monitors combine AIS transponders with satellite Synthetic Aperture Radar (SAR)?',
        options: ['SAR detects "dark vessels" that switch off their AIS signals even through clouds', 'SAR powers submarine engines', 'AIS only works in rivers'],
        correctIndex: 0,
        explanation: 'Pairing cooperative AIS broadcasts with cloud-piercing radar catches illegal fishing.',
      },
    ],
    'young-scholars': [
      {
        question: 'Under UNCLOS, why did high-seas conservation previously face structural legal gaps?',
        options: ['No single overarching treaty existed to designate binding MPAs or EIAs beyond 200-nm EEZs', 'UNCLOS banned all science vessels', 'Oceans were privately owned'],
        correctIndex: 0,
        explanation: 'The BBNJ implementing agreement bridges fragmented sectoral rules with cross-cutting area management.',
      },
      {
        question: 'Why do precautionary scientists urge extreme caution regarding abyssal polymetallic nodule mining?',
        options: ['Deep-sea nodules and ecosystems recover over geological/millennial timescales', 'Nodules dissolve in freshwater', 'Seabed mining creates mountains'],
        correctIndex: 0,
        explanation: 'Slow growth rates and poorly mapped abyssal food webs make irreversible damage a central concern.',
      },
      {
        question: 'What equity concern do Digital Sequence Information (DSI) clauses in BBNJ address?',
        options: ['Fair benefit-sharing when marine genetic resources yield commercial biotech/pharma products', 'Free cruise tickets', 'Satellite bandwidth limits'],
        correctIndex: 0,
        explanation: 'Benefit-sharing ensures coastal and developing states share gains from open-ocean biodiversity research.',
      },
    ],
  },

  'ge-water-cycle-rivers': {
    'early-explorers': [
      {
        question: 'What lifts invisible water droplets from puddles up into the sky?',
        options: ['Warm sunshine', 'Loud music', 'Green paint'],
        correctIndex: 0,
        explanation: 'Warm sunlight lifts water gently upward into fluffy clouds!',
      },
      {
        question: 'What happens when clouds get heavy with cool water droplets?',
        options: ['Raindrops fall down to water plants and fill streams', 'Clouds turn into bricks', 'Trees float up'],
        correctIndex: 0,
        explanation: 'Pitter-patter! Rain gives forests, farms, and gardens a fresh drink.',
      },
      {
        question: 'Where do rivers carry extra rainwater?',
        options: ['Back to the big ocean', 'Into outer space', 'Under your pillow'],
        correctIndex: 0,
        explanation: 'Rivers flow downhill back to the sea so the water circle starts again!',
      },
    ],
    'junior-discoverers': [
      {
        question: 'What are the three main steps of the water cycle?',
        options: ['Evaporation, condensation, and precipitation', 'Freezing, baking, and painting', 'Digging, climbing, and jumping'],
        correctIndex: 0,
        explanation: 'Water evaporates upward, condenses into clouds, and precipitates back as rain or snow!',
      },
      {
        question: 'Which South American river carries more water than any other river on Earth?',
        options: ['The Amazon River', 'The Thames River', 'The Colorado River'],
        correctIndex: 0,
        explanation: 'The mighty Amazon discharges roughly one-fifth of all river water entering Earth’s oceans!',
      },
      {
        question: 'What fan-shaped landform builds up when a river slows down and drops rich mud at the sea?',
        options: ['A delta', 'A volcano', 'A glacier'],
        correctIndex: 0,
        explanation: 'River deltas create fertile wetlands and habitats where rivers meet the ocean.',
      },
    ],
    'knowledge-seekers': [
      {
        question: 'Why does an oxbow lake form naturally along a flatland river?',
        options: ['Two outer meander bends erode together and the river cuts a straight shortcut', 'Beavers dig a circle with stones', 'Earthquakes freeze one curve'],
        correctIndex: 0,
        explanation: 'Meander neck cutoff leaves an isolated crescent oxbow lake behind!',
      },
      {
        question: 'Where is most of Earth’s liquid freshwater stored?',
        options: ['Underground in porous rock layers called aquifers', 'Inside backyard pools', 'In city fountains'],
        correctIndex: 0,
        explanation: 'Aquifers hold vastly more liquid freshwater than all surface rivers and lakes combined.',
      },
      {
        question: 'How do "sponge city" rain gardens and permeable pavements help during heavy storms?',
        options: ['They slow stormwater runoff and let rain soak into groundwater aquifers', 'They block clouds from raining', 'They heat river water'],
        correctIndex: 0,
        explanation: 'Restoring soil absorption lowers flood peaks and recharges dry-season water tables.',
      },
    ],
    'young-scholars': [
      {
        question: 'Why do mountain snowpacks act as critical "water towers" for downstream populations?',
        options: ['They store winter precipitation as snow/ice and release meltwater steadily through dry summers', 'They create new hydrogen atoms', 'They block atmospheric nitrogen'],
        correctIndex: 0,
        explanation: 'Cryosphere melt buffers seasonal timing; warming shifts peak runoff earlier, worsening late-summer deficits.',
      },
      {
        question: 'Which satellite technology allows hydrologists to measure invisible underground aquifer depletion?',
        options: ['Satellite gravimetry (e.g., GRACE missions)', 'Infrared flashlights', 'Underwater sonar from airplanes'],
        correctIndex: 0,
        explanation: 'Minute shifts in Earth’s local gravitational pull reflect groundwater mass changes across basins.',
      },
      {
        question: 'What makes transboundary river governance resilient across competing upstream and downstream states?',
        options: ['Transparent hydrological data sharing and cooperative basin commissions', 'Unannounced dam closures', 'Ignoring seasonal drought metrics'],
        correctIndex: 0,
        explanation: 'Shared real-time flow metrics build trust and enable coordinated flood/drought management.',
      },
    ],
  },

  'ge-tectonic-mountains': {
    'early-explorers': [
      {
        question: 'What is Earth’s outer rocky layer like?',
        options: ['Giant slow-moving puzzle pieces', 'A bouncy rubber ball', 'A bowl of soup'],
        correctIndex: 0,
        explanation: 'Earth’s crust fits together like big rocky puzzle pieces!',
      },
      {
        question: 'What happens when two rocky puzzle pieces push gently together for a long time?',
        options: ['Tall mountains wrinkle upward!', 'The Sun turns green', 'Oceans turn into lemonade'],
        correctIndex: 0,
        explanation: 'Just like pushing two towels together, slow pushes raise mighty mountains!',
      },
      {
        question: 'What can you often see on very tall mountain tops?',
        options: ['Cool chilly air and white snow', 'Hot sandy beaches', 'Palm trees'],
        correctIndex: 0,
        explanation: 'Air grows cooler high up in the sky, so tall peaks wear snowy caps!',
      },
    ],
    'junior-discoverers': [
      {
        question: 'Which mountain range is still growing millimeters taller each year as India pushes into Eurasia?',
        options: ['The Himalayas', 'The Alps only', 'Sand dunes'],
        correctIndex: 0,
        explanation: 'The Himalayan collision created Mount Everest and continues lifting slowly today!',
      },
      {
        question: 'What clue on a world map helped scientists notice continents once fit together like Pangaea?',
        options: ['Matching coastlines and fossils across South America and Africa', 'Every island is square', 'Oceans are purple'],
        correctIndex: 0,
        explanation: 'Matching jigsaw shapes, rock layers, and identical fossils proved continents slowly drift!',
      },
      {
        question: 'What is the Pacific "Ring of Fire"?',
        options: ['A horseshoe belt around the Pacific rich in volcanoes and earthquakes', 'A circus trick', 'A ring around Saturn'],
        correctIndex: 0,
        explanation: 'Plate edges around the Pacific Ocean host most of Earth’s active volcanoes and quakes.',
      },
    ],
    'knowledge-seekers': [
      {
        question: 'Why do earthquake Secondary (S) waves cast a shadow zone across Earth’s opposite side?',
        options: ['S-waves cannot travel through Earth’s liquid outer core', 'S-waves turn into clouds', 'Magnets stop S-waves at the equator'],
        correctIndex: 0,
        explanation: 'Liquids lack shear rigidity, proving Earth has a molten outer core!',
      },
      {
        question: 'How do earthquake early-warning alerts give cities seconds to prepare?',
        options: ['Sensors detect fast P-waves before slower, destructive surface waves arrive', 'They predict quakes five years ahead', 'They stop plates from moving'],
        correctIndex: 0,
        explanation: 'Digital alerts travel at light speed, outpacing slower seismic ground shaking!',
      },
      {
        question: 'Why are volcanic soils in regions like Indonesia and Italy unusually fertile?',
        options: ['Weathered volcanic ash supplies abundant minerals like potassium and phosphorus', 'Ash turns water into sugar', 'Lava kills all insects forever'],
        correctIndex: 0,
        explanation: 'Mineral-rich volcanic tephra breaks down into super-productive farmland soils.',
      },
    ],
    'young-scholars': [
      {
        question: 'What seafloor evidence decisively confirmed Hess’s seafloor spreading hypothesis?',
        options: ['Symmetric normal/reversed paleomagnetic polarity stripes flanking mid-ocean ridges', 'Identical whale songs', 'Coral skeletons in Antarctica'],
        correctIndex: 0,
        explanation: 'Cooling oceanic basalt locks Earth’s reversing magnetic field into mirror-image chronological bands.',
      },
      {
        question: 'Which force is now considered a dominant driver of tectonic plate velocity?',
        options: ['Slab pull as dense subducting lithosphere sinks into the mantle', 'Ocean tides alone', 'Surface wind friction'],
        correctIndex: 0,
        explanation: 'Negative buoyancy of cold subducting slabs exerts powerful downward pull on trailing plates.',
      },
      {
        question: 'How do base-isolated foundations protect skyscrapers during strong fault ruptures?',
        options: ['Flexible bearings decouple the superstructure from high-frequency horizontal ground acceleration', 'They bolt roofs to airplanes', 'They fill lobbies with water'],
        correctIndex: 0,
        explanation: 'Base isolation shifts the building’s natural period away from peak seismic ground frequencies.',
      },
    ],
  },

  'na-pollinators-bees': {
    'early-explorers': [
      {
        question: 'What sweet juice do bees sip from flowers?',
        options: ['Nectar', 'Salty soup', 'Lemon juice'],
        correctIndex: 0,
        explanation: 'Yum! Nectar gives busy bees energy to buzz from flower to flower.',
      },
      {
        question: 'How does yellow pollen dust on a bee’s fuzzy legs help plants?',
        options: ['It helps flowers grow apples, berries, and seeds', 'It makes leaves fall off', 'It paints clouds yellow'],
        correctIndex: 0,
        explanation: 'Bees are gentle helpers that carry pollen so yummy fruits can grow!',
      },
      {
        question: 'What should you do if a bee buzzes gently near you?',
        options: ['Stay calm and still so it can fly safely back to flowers', 'Swat wildly', 'Yell loudly'],
        correctIndex: 0,
        explanation: 'Bees only want flowers—staying calm keeps both you and the bee safe!',
      },
    ],
    'junior-discoverers': [
      {
        question: 'What special light patterns can bees see on flower petals that humans cannot?',
        options: ['Ultraviolet "landing guide" stripes', 'X-ray bones', 'Radio waves'],
        correctIndex: 0,
        explanation: 'UV patterns act like glowing runway arrows pointing bees straight to nectar!',
      },
      {
        question: 'Roughly what fraction of flowering plant species rely partly on animal pollinators?',
        options: ['About 75%', 'Only 1%', 'Zero'],
        correctIndex: 0,
        explanation: 'Bees, butterflies, birds, and bats support ecosystems and favorite foods worldwide!',
      },
      {
        question: 'Which helpful pollinator loves pale night-blooming cactus flowers?',
        options: ['Nocturnal bats', 'Goldfish', 'Penguins'],
        correctIndex: 0,
        explanation: 'Fruit and nectar bats pollinate night-blooming desert and tropical plants!',
      },
    ],
    'knowledge-seekers': [
      {
        question: 'What two pieces of navigation data does a honeybee’s waggle dance encode?',
        options: ['Flight direction relative to the sun and distance to the flowers', 'Air humidity and cloud height', 'Predator weight'],
        correctIndex: 0,
        explanation: 'Karl von Frisch won a Nobel Prize for decoding this symbolic vector language!',
      },
      {
        question: 'Why are bumblebees used instead of honeybees inside tomato greenhouses?',
        options: ['Bumblebees perform high-frequency "buzz pollination" to shake locked tomato pollen free', 'Honeybees dislike red color', 'Bumblebees water tomato roots'],
        correctIndex: 0,
        explanation: 'Sonication at 200–400 Hz unlocks poricidal tomato anthers cleanly!',
      },
      {
        question: 'How does static electricity help flying bees collect pollen?',
        options: ['Positively charged bee hairs attract negatively charged pollen grains across tiny gaps', 'Bees carry tiny magnets in their wings', 'Pollen floats only in rain'],
        correctIndex: 0,
        explanation: 'Electrostatic attraction helps pollen cling before the bee even lands fully!',
      },
    ],
    'young-scholars': [
      {
        question: 'What does "phenological mismatch" refer to in pollination ecology?',
        options: ['Climate-driven shifts uncoupling peak flower bloom from pollinator emergence timing', 'Flowers changing petal geometry randomly', 'Soil pH turning neutral'],
        correctIndex: 0,
        explanation: 'Different temperature/photoperiod cues can desynchronize mutualistic partners.',
      },
      {
        question: 'Why does nested redundancy in plant–pollinator bipartite networks matter?',
        options: ['Generalist species maintain pollination pathways even if a specialist declines', 'It prevents all mutations', 'It eliminates native wildflowers'],
        correctIndex: 0,
        explanation: 'Network nestedness buffers ecosystems against cascading species extinctions.',
      },
      {
        question: 'How did Darwin predict Madagascar’s hawk moth from an orchid flower alone?',
        options: ['Its 30-cm nectar spur implied reciprocal coevolution with a matching long-tongued pollinator', 'He found fossil moth wings in London', 'Local maps named the moth'],
        correctIndex: 0,
        explanation: 'Coevolutionary trait matching yielded a bold, later-confirmed biological prediction.',
      },
    ],
  },

  'na-coral-reefs': {
    'early-explorers': [
      {
        question: 'Are colorful corals rocks, plants, or tiny living animals?',
        options: ['Tiny living sea animals!', 'Plastic toys', 'Snowballs'],
        correctIndex: 0,
        explanation: 'Surprise! Corals are colonies of tiny living animals building underwater cities.',
      },
      {
        question: 'Which animal hides safely inside glowing anemones on coral reefs?',
        options: ['Bright orange clownfish', 'Polar bears', 'Owls'],
        correctIndex: 0,
        explanation: 'Clownfish and anemones are famous ocean buddies!',
      },
      {
        question: 'Why do scientists call coral reefs underwater cities?',
        options: ['Lots of sea animals live, eat, and hide among the branches', 'Fish drive taxis there', 'Reefs have traffic lights'],
        correctIndex: 0,
        explanation: 'Reefs shelter one out of every four ocean fish species!',
      },
    ],
    'junior-discoverers': [
      {
        question: 'About what share of all marine species depend on coral reefs, even though reefs cover under 1% of the seafloor?',
        options: ['Roughly 25% (one quarter!)', 'Only 0.5%', '100% of land animals'],
        correctIndex: 0,
        explanation: 'That incredible density is why reefs are called "rainforests of the sea"!',
      },
      {
        question: 'What helpful roommates live inside clear coral polyps and cook sugary food using sunlight?',
        options: ['Microscopic plant-like algae', 'Tiny crabs with spoons', 'Electric eels'],
        correctIndex: 0,
        explanation: 'Algae trade solar-cooked food for a safe coral home—classic ocean teamwork!',
      },
      {
        question: 'What happens during "coral bleaching" when ocean water stays too warm?',
        options: ['Stressed corals expel their colorful algae and turn white', 'Corals turn into diamonds', 'Fish paint reefs white'],
        correctIndex: 0,
        explanation: 'Keeping oceans cooler and cleaner helps bleached corals recover their algae!',
      },
    ],
    'knowledge-seekers': [
      {
        question: 'How does rising atmospheric CO₂ contribute to ocean acidification?',
        options: ['Dissolved CO₂ forms carbonic acid, releasing H⁺ ions that reduce carbonate ions needed for skeletons', 'Fish breathe out vinegar', 'Sunlight boils away salt'],
        correctIndex: 0,
        explanation: 'Lower carbonate ion availability slows aragonite skeleton construction in corals and shellfish.',
      },
      {
        question: 'How do parrotfish grazing on algae actively help baby corals settle?',
        options: ['They clear fast-growing seaweed off rock surfaces so coral larvae can attach', 'They carry baby corals in backpacks', 'They cool seawater'],
        correctIndex: 0,
        explanation: 'Healthy herbivore populations keep reefs from shifting into algae-dominated states.',
      },
      {
        question: 'What mineral forms the hard reef structure built by coral polyps?',
        options: ['Calcium carbonate (aragonite)', 'Pure quartz glass', 'Solid iron'],
        correctIndex: 0,
        explanation: 'Polyps precipitate calcium and carbonate ions into intricate limestone reefs.',
      },
    ],
    'young-scholars': [
      {
        question: 'What triggers coral polyps to expel symbiotic Symbiodiniaceae during marine heatwaves?',
        options: ['Thermal damage to algal photosystem II produces reactive oxygen species toxic to host tissue', 'Sudden drop in salinity to zero', 'Darkness at night'],
        correctIndex: 0,
        explanation: 'Oxidative stress from impaired photosynthesis forces cellular expulsion of symbionts.',
      },
      {
        question: 'Roughly how much incoming storm wave energy can healthy coral reef crests dissipate?',
        options: ['Up to 97%', 'Around 5%', 'Less than 1%'],
        correctIndex: 0,
        explanation: 'Reefs act as vital natural breakwaters defending tropical coastlines from erosion and surge.',
      },
      {
        question: 'Why must coral micro-fragmentation restoration pair with local water-quality governance?',
        options: ['Nutrient runoff fuels macroalgae and disease, undermining outplanted coral survival', 'Clean water dissolves calcium', 'Fish ignore clean water'],
        correctIndex: 0,
        explanation: 'Reducing land-based pollution boosts recruitment and recovery resilience between heatwaves.',
      },
    ],
  },

  'su-solar-system': {
    'early-explorers': [
      {
        question: 'Which star sits at the bright warm center of our space neighborhood?',
        options: ['The Sun', 'The Moon', 'Mars'],
        correctIndex: 0,
        explanation: 'Our friendly Sun warms Earth and lights up daytime!',
      },
      {
        question: 'Which planet wears sparkling rings made of ice and dust?',
        options: ['Saturn', 'Mercury', 'Earth'],
        correctIndex: 0,
        explanation: 'Saturn’s icy rings shine beautifully through telescopes!',
      },
      {
        question: 'How many planets travel in loops around our Sun?',
        options: ['Eight planets', 'Two planets', 'One hundred planets'],
        correctIndex: 0,
        explanation: 'Eight wonderful planets orbit around the Sun—and Earth is #3!',
      },
    ],
    'junior-discoverers': [
      {
        question: 'What separates the four inner rocky planets from the four outer gas and ice giants?',
        options: ['The Asteroid Belt', 'A giant brick wall', 'A river of milk'],
        correctIndex: 0,
        explanation: 'Millions of rocky leftovers orbit in the Asteroid Belt between Mars and Jupiter!',
      },
      {
        question: 'Why do astrobiologists get excited about icy moons like Europa and Enceladus?',
        options: ['They hide vast salty liquid oceans beneath their icy shells', 'They have amusement parks', 'They are hotter than the Sun'],
        correctIndex: 0,
        explanation: 'Liquid water plus rocky seafloor heat makes icy moons top targets in the search for life!',
      },
      {
        question: 'What is Jupiter’s Great Red Spot?',
        options: ['A giant storm wider than planet Earth', 'A painted soccer ball', 'A volcano made of lava'],
        correctIndex: 0,
        explanation: 'That swirling hurricane has raged across Jupiter’s clouds for centuries!',
      },
    ],
    'knowledge-seekers': [
      {
        question: 'Why is Venus hotter (~465°C) than Mercury even though Mercury sits closer to the Sun?',
        options: ['Venus has an ultra-dense CO₂ atmosphere causing a runaway greenhouse effect', 'Venus has giant campfires', 'Mercury is made of ice'],
        correctIndex: 0,
        explanation: 'Atmospheric composition can outweigh distance when trapping infrared heat!',
      },
      {
        question: 'How does the transit method detect distant exoplanets around other stars?',
        options: ['Measuring rhythmic tiny dips in starlight when a planet crosses in front of its star', 'Sending astronauts with rulers', 'Listening to radio music'],
        correctIndex: 0,
        explanation: 'Transit photometry has helped missions like Kepler and TESS confirm thousands of exoplanets!',
      },
      {
        question: 'Why don’t planets fall straight into the Sun despite gravity’s pull?',
        options: ['Their fast sideways orbital velocity keeps them curving smoothly around the Sun', 'Space has invisible glass shelves', 'Gravity switches off in winter'],
        correctIndex: 0,
        explanation: 'Orbits balance inward gravitational acceleration with tangential momentum!',
      },
    ],
    'young-scholars': [
      {
        question: 'What role did the protoplanetary "frost line" play in solar system architecture?',
        options: ['Beyond it, condensed water ice enabled rapid solid core growth to accrete massive gas envelopes', 'It froze Mercury solid', 'It prevented moon formation'],
        correctIndex: 0,
        explanation: 'Volatile ice availability beyond ~2.7 AU accelerated giant-planet core accretion before disk dispersal.',
      },
      {
        question: 'How does transmission spectroscopy probe an exoplanet’s atmosphere?',
        options: ['By analyzing molecular absorption bands imprinted on starlight filtering through the planet’s limb during transit', 'By bouncing radar off Pluto', 'By weighing comets'],
        correctIndex: 0,
        explanation: 'Specific infrared wavelengths absorbed by H₂O, CO₂, or CH₄ reveal atmospheric composition.',
      },
      {
        question: 'Why do researchers look for simultaneous O₂/O₃ and CH₄ as a potential biosignature?',
        options: ['Coexistence of strong oxidants and reducing gases indicates sustained thermodynamic disequilibrium', 'They never appear in nature without diamonds', 'They turn stars blue'],
        correctIndex: 0,
        explanation: 'Without continuous biological replenishment, reactive methane and oxygen would quickly destroy each other.',
      },
    ],
  },

  'su-james-webb-stars': {
    'early-explorers': [
      {
        question: 'What is a twinkling star in the night sky really made of?',
        options: ['A giant glowing sun very far away', 'A tiny firefly stuck on glass', 'A silver coin'],
        correctIndex: 0,
        explanation: 'Stars look tiny only because they are amazingly far away in space!',
      },
      {
        question: 'What is the name of our swirling galaxy home?',
        options: ['The Milky Way', 'The Cookie Road', 'The Blue Puddle'],
        correctIndex: 0,
        explanation: 'Our Sun and Earth live inside the spiral Milky Way galaxy!',
      },
      {
        question: 'Why do scientists send telescopes into space?',
        options: ['To see stars clearly high above clouds and city lights', 'Because telescopes love zero-gravity naps', 'To catch raindrops'],
        correctIndex: 0,
        explanation: 'Above Earth’s atmosphere, space telescopes take super-sharp star photos!',
      },
    ],
    'junior-discoverers': [
      {
        question: 'What do astronomers call giant clouds of gas and dust where new stars are born?',
        options: ['Nebulae', 'Comets', 'Tornadoes'],
        correctIndex: 0,
        explanation: 'Nebulae are colorful cosmic nurseries where gravity squeezes gas into new stars!',
      },
      {
        question: 'Why is looking at a galaxy 10 million light-years away like looking back in time?',
        options: ['Its light took 10 million years to travel across space to reach our eyes', 'Telescopes have reverse clocks', 'Light moves slower than turtles'],
        correctIndex: 0,
        explanation: 'Finite light speed turns every deep-space image into a cosmic history book!',
      },
      {
        question: 'What kind of light does the James Webb Space Telescope mainly see to peer through dust?',
        options: ['Infrared heat light', 'Sound waves', 'X-ray luggage scans'],
        correctIndex: 0,
        explanation: 'Infrared wavelengths slip right past cosmic dust clouds to reveal baby stars!',
      },
    ],
    'knowledge-seekers': [
      {
        question: 'What keeps a main-sequence star like our Sun stable instead of collapsing or exploding?',
        options: ['Hydrostatic equilibrium: outward nuclear fusion pressure balances inward gravity', 'A solid iron crust', 'Magnetic glue from Saturn'],
        correctIndex: 0,
        explanation: 'Core hydrogen fusion supplies outward thermal/radiation pressure offsetting gravity.',
      },
      {
        question: 'Why did NASA coat JWST’s mirrors in pure gold?',
        options: ['Gold reflects ~98% of infrared wavelengths efficiently', 'Gold makes mirrors heavier', 'Gold glows in the dark'],
        correctIndex: 0,
        explanation: 'A microscopic gold coating maximizes infrared reflectivity across deep-space bands.',
      },
      {
        question: 'Where are heavy elements like iron, silver, and gold forged?',
        options: ['Inside massive stars, supernovae, and neutron-star mergers', 'Inside ocean trenches', 'Inside Earth’s clouds'],
        correctIndex: 0,
        explanation: 'Nearly every heavy atom in your body and jewelry was forged in ancient stellar explosions!',
      },
    ],
    'young-scholars': [
      {
        question: 'Why does JWST operate near the Sun–Earth L2 point behind a 5-layer Kapton sunshield?',
        options: ['Passive cryogenic cooling (~40 K) prevents telescope thermal emission from drowning faint infrared signals', 'L2 has breathable air', 'L2 blocks all starlight'],
        correctIndex: 0,
        explanation: 'Keeping optics frigid eliminates self-glow noise in mid- and near-infrared detectors.',
      },
      {
        question: 'Why does exothermic nuclear fusion inside massive stars terminate at iron-56?',
        options: ['Iron/nickel sit near peak nuclear binding energy per nucleon; fusing heavier nuclei consumes energy', 'Stars run out of space', 'Iron repels gravity'],
        correctIndex: 0,
        explanation: 'Past iron, fusion is endothermic, triggering rapid core collapse and supernova explosions.',
      },
      {
        question: 'What does cosmological redshift z = (λ_obs − λ_emit) / λ_emit directly reflect?',
        options: ['Metric expansion of space stretching photon wavelengths in transit', 'Dust turning stars blue', 'Planet rotation speeds'],
        correctIndex: 0,
        explanation: 'Scale-factor growth (1 + z = a₀/a) shifts ancient UV light cleanly into JWST’s infrared bands.',
      },
    ],
  },

  'af-bioluminescence': {
    'early-explorers': [
      {
        question: 'Which backyard bug flashes soft yellow lights on summer evenings?',
        options: ['A firefly', 'A sleepy snail', 'A ladybug'],
        correctIndex: 0,
        explanation: 'Blink, blink! Fireflies make gentle living lights right in their tummies!',
      },
      {
        question: 'Does a firefly’s living light feel hot like a stove or cool to the touch?',
        options: ['Cool and gentle!', 'Boiling hot', 'Freezing like ice cream'],
        correctIndex: 0,
        explanation: 'Nature’s cold light shines brightly without ever burning little bugs!',
      },
      {
        question: 'Where do glowing jellyfish and sparkly sea plankton live?',
        options: ['In the ocean', 'Inside pine cones', 'On snowy rooftops'],
        correctIndex: 0,
        explanation: 'Deep seas sparkle with glowing fish, jellies, and tiny plankton!',
      },
    ],
    'junior-discoverers': [
      {
        question: 'Which molecule reacts with oxygen and luciferase to create living light?',
        options: ['Luciferin', 'Sugar syrup', 'Baking soda'],
        correctIndex: 0,
        explanation: 'Luciferin + oxygen + luciferase produces super-efficient cold light!',
      },
      {
        question: 'What tiny ocean creatures make nighttime waves glow bright neon blue?',
        options: ['Dinoflagellate plankton', 'Blue whales', 'Seaweed crabs'],
        correctIndex: 0,
        explanation: 'Moving waves trigger flashes inside millions of microscopic dinoflagellates!',
      },
      {
        question: 'How does a deep-sea anglerfish use its glowing lure?',
        options: ['To attract curious prey close to its mouth in the pitch-dark abyss', 'To read newspapers', 'To melt icebergs'],
        correctIndex: 0,
        explanation: 'Glowing lures work like underwater fishing lamps!',
      },
    ],
    'knowledge-seekers': [
      {
        question: 'How does "counter-illumination" help deep-sea hatchetfish hide from predators below?',
        options: ['Belly photophores emit downward blue light matching faint sunlight overhead to erase shadows', 'They swim upside down with mirrors', 'They bury in sand'],
        correctIndex: 0,
        explanation: 'Matching overhead brightness turns their silhouette invisible from beneath!',
      },
      {
        question: 'Why do most bioluminescent marine species emit blue-green (~470 nm) light?',
        options: ['Blue-green wavelengths travel farthest through seawater without being absorbed', 'Red light moves faster than c', 'Seawater only has blue oxygen'],
        correctIndex: 0,
        explanation: 'Ocean water absorbs red light rapidly, making blue-green the optimal signal channel.',
      },
      {
        question: 'How did Green Fluorescent Protein (GFP) from jellyfish transform biology?',
        options: ['Scientists tag specific proteins and cells to watch living cellular processes under microscopes', 'It turns tomatoes blue', 'It replaces solar panels'],
        correctIndex: 0,
        explanation: 'Bioluminescent and fluorescent tags revolutionized genetics and medicine!',
      },
    ],
    'young-scholars': [
      {
        question: 'What energetic intermediate forms during firefly D-luciferin oxidation before photon emission?',
        options: ['A strained dioxetanone ring whose cleavage yields excited oxyluciferin', 'A metallic iron crystal', 'Liquid methane'],
        correctIndex: 0,
        explanation: 'Cleaving the high-energy dioxetanone intermediate populates excited oxyluciferin states directly.',
      },
      {
        question: 'Why do luciferase reporter assays outperform fluorescence for deep mammalian tissue imaging?',
        options: ['No external excitation laser is needed, eliminating tissue autofluorescence background', 'Luciferase burns through bone', 'Fluorescence works only in vacuum'],
        correctIndex: 0,
        explanation: 'Chemiluminescence provides near-zero background signal for sensitive in-vivo tracking.',
      },
      {
        question: 'What does the fact that bioluminescence evolved >40 independent times demonstrate?',
        options: ['Strong convergent selective advantage across dark marine and nocturnal niches', 'A single common glowing ancestor for all mushrooms and fish', 'Random chemical decay'],
        correctIndex: 0,
        explanation: 'Diverse organisms repeatedly evolved distinct luciferin systems to solve signaling and defense.',
      },
    ],
  },

  'af-human-brain-speed': {
    'early-explorers': [
      {
        question: 'What happens inside your brain when you practice tying your shoes or singing a song?',
        options: ['Tiny brain bridges grow stronger and faster!', 'Your brain shrinks', 'Your ears fall asleep'],
        correctIndex: 0,
        explanation: 'Every practice try builds stronger brain pathways!',
      },
      {
        question: 'What gives your superhero brain time to tidy up and recharge every night?',
        options: ['Cozy sleep', 'Watching noisy screens all night', 'Skipping snacks'],
        correctIndex: 0,
        explanation: 'Good sleep helps your brain save happy memories from the day!',
      },
      {
        question: 'How fast does your brain send messages to your fingers and toes?',
        options: ['Super-duper fast—faster than a race car!', 'Once a month', 'Only on rainy days'],
        correctIndex: 0,
        explanation: 'Your brain zooms messages instantly so you can catch balls and wave hello!',
      },
    ],
    'junior-discoverers': [
      {
        question: 'Roughly how many neurons are working inside an adult human brain?',
        options: ['About 86 billion', 'About 860', 'Only 12'],
        correctIndex: 0,
        explanation: 'Around 86 billion neurons link across trillions of synapses!',
      },
      {
        question: 'About what percentage of your body’s daily energy does your 1.4-kg brain use?',
        options: ['About 20%', 'About 0.1%', '99%'],
        correctIndex: 0,
        explanation: 'Even though it is only ~2% of body weight, your hard-working brain uses ~20% of your energy!',
      },
      {
        question: 'What happens while you sleep after studying a tricky new skill?',
        options: ['Your brain replays and strengthens those neural pathways', 'It erases everything', 'Neurons leave the head'],
        correctIndex: 0,
        explanation: 'Practicing plus sleeping turns shaky skills into confident habits!',
      },
    ],
    'knowledge-seekers': [
      {
        question: 'How does myelin affect electrical signals traveling along neural axons?',
        options: ['Insulating myelin sheaths speed up signal transmission up to 100×', 'Myelin stops signals completely', 'Myelin turns electricity into sound'],
        correctIndex: 0,
        explanation: 'Repeated active practice prompts glial cells to wrap pathways in speedy myelin insulation!',
      },
      {
        question: 'Why does spaced active recall beat passive rereading?',
        options: ['Retrieving memories actively signals synapses to strengthen across multiple sleep cycles', 'Rereading erases ink', 'Cramming doubles skull size'],
        correctIndex: 0,
        explanation: 'Testing yourself forces retrieval circuits to reinforce rather than coasting on familiarity.',
      },
      {
        question: 'What does the brain’s glymphatic system mainly accomplish during slow-wave sleep?',
        options: ['Flushes metabolic waste products from brain tissue', 'Pumps blood to fingernails', 'Counts heartbeats'],
        correctIndex: 0,
        explanation: 'Deep sleep physically cleanses neural tissue while consolidating daytime learning.',
      },
    ],
    'young-scholars': [
      {
        question: 'Which cellular receptor pairing drives Long-Term Potentiation (LTP) in hippocampal synapses?',
        options: ['Coincident glutamate binding and depolarization unblock NMDA receptors, driving Ca²⁺-mediated AMPA insertion', 'Insulin dissolves axons', 'Sodium channels close permanently'],
        correctIndex: 0,
        explanation: 'LTP physically increases synaptic sensitivity by upregulating AMPA receptors after coincident firing.',
      },
      {
        question: 'Why does switching repeatedly between homework and phone notifications reduce study efficiency?',
        options: ['Attention residue fragments working memory buffers and impairs deep hippocampal encoding', 'Screens drain room oxygen', 'Notifications speed up reading comprehension'],
        correctIndex: 0,
        explanation: 'Single-tasking deep focus allows uninterrupted synaptic encoding and interleaving.',
      },
      {
        question: 'Which brain region continues active myelination and pruning through the mid-twenties?',
        options: ['The prefrontal cortex', 'The cochlea', 'The spinal cord vanishes'],
        correctIndex: 0,
        explanation: 'Extended prefrontal maturation refines executive planning, impulse control, and abstract reasoning.',
      },
    ],
  },
};

export const DAILY_CHALLENGES = {
  'early-explorers': [
    {
      question: 'Which bright star keeps our Earth warm every daytime?',
      options: ['The Sun', 'Saturn', 'A firefly'],
      correctIndex: 0,
      explanation: 'Yay! Our friendly Sun shines warm light onto Earth every morning.',
    },
    {
      question: 'What sweet juice do fuzzy bees sip from garden flowers?',
      options: ['Nectar', 'Pickle juice', 'Rainwater'],
      correctIndex: 0,
      explanation: 'Bees sip sweet nectar and help apples and berries grow!',
    },
    {
      question: 'What happens when two kind friends pass a ball back and forth?',
      options: ['Everyone gets a turn and has fun!', 'The ball turns into cheese', 'Nobody can play'],
      correctIndex: 0,
      explanation: 'Sharing turns makes playtime awesome for everyone!',
    },
  ],
  'junior-discoverers': [
    {
      question: 'Which planet spins so slowly that one day is longer than its whole year?',
      options: ['Venus', 'Earth', 'Jupiter'],
      correctIndex: 0,
      explanation: 'Venus takes 243 Earth days to spin once, but only 225 Earth days to orbit the Sun!',
    },
    {
      question: 'What root means "far away" in telescope and telephone?',
      options: ['Tele-', 'Bio-', 'Aqua-'],
      correctIndex: 0,
      explanation: '"Tele-" means far—unlocking words like telescope, television, and telegraph!',
    },
    {
      question: 'What does a honeybee’s waggle dance share with its hive?',
      options: ['The direction and distance to yummy flowers', 'Favorite bedtime songs', 'How to swim'],
      correctIndex: 0,
      explanation: 'Bees use dance angles and duration like a living GPS map!',
    },
    {
      question: 'What fan-shaped landform builds up where a river drops rich soil at the sea?',
      options: ['A river delta', 'An iceberg', 'A crater'],
      correctIndex: 0,
      explanation: 'Deltas create lush wetlands and rich farmland near oceans!',
    },
  ],
  'knowledge-seekers': [
    {
      question: 'Why cannot earthquake S-waves pass through Earth’s outer core?',
      options: ['The outer core is liquid, and liquids cannot transmit shear waves', 'The outer core is pure ice', 'Gravity stops S-waves at the equator'],
      correctIndex: 0,
      explanation: 'That seismic shadow zone proved Earth’s outer core is molten metal!',
    },
    {
      question: 'How does adding dimples to a golf ball make it fly farther?',
      options: ['A thin turbulent boundary layer reduces aerodynamic pressure drag', 'Dimples weigh down the front', 'Dimples trap helium'],
      correctIndex: 0,
      explanation: 'Delayed airflow separation dramatically shrinks the trailing wake!',
    },
    {
      question: 'If 12 volts drive a 4-ohm resistor, how many amperes flow?',
      options: ['3 amperes', '48 amperes', '8 amperes'],
      correctIndex: 0,
      explanation: 'By Ohm’s Law, I = V / R = 12 / 4 = 3 A.',
    },
    {
      question: 'Why does most deep-sea bioluminescence shine blue-green (~470 nm)?',
      options: ['Blue-green light penetrates seawater farthest without absorption', 'Fish dislike green algae', 'Red photons freeze in cold water'],
      correctIndex: 0,
      explanation: 'Seawater rapidly filters out red wavelengths, making blue-green ideal for signaling.',
    },
  ],
  'young-scholars': [
    {
      question: 'Which 2026-ratified UN framework governs marine protected areas in international waters beyond 200 nm?',
      options: ['The BBNJ (High Seas) Treaty under UNCLOS', 'The Bretton Woods Charter', 'The Montreal Aviation Pact'],
      correctIndex: 0,
      explanation: 'Biodiversity Beyond National Jurisdiction (BBNJ) enables binding high-seas MPAs and EIAs.',
    },
    {
      question: 'Which molecular cascade strengthens hippocampal synapses during Long-Term Potentiation?',
      options: ['NMDA receptor Ca²⁺ influx triggering AMPA receptor membrane insertion', 'Potassium efflux dissolving dendrites', 'Myelin stripping'],
      correctIndex: 0,
      explanation: 'Coincident firing upregulates AMPA receptors, amplifying future synaptic transmission.',
    },
    {
      question: 'Why did exothermic stellar fusion halt at iron-56?',
      options: ['Iron/nickel sit at peak nuclear binding energy per nucleon', 'Stars run out of hydrogen before forming carbon', 'Iron reflects gravity'],
      correctIndex: 0,
      explanation: 'Fusing nuclei heavier than iron absorbs rather than releases energy, destabilizing massive cores.',
    },
    {
      question: 'What does Expected Threat (xT) add beyond final-shot metrics in modern sports analytics?',
      options: ['It values progressive carries and passes shifting possession into higher-scoring Markov zones', 'It counts only goalkeeper saves', 'It replaces player tracking'],
      correctIndex: 0,
      explanation: 'Markov pitch-grid modeling credits ball progression that raises scoring likelihood.',
    },
  ],
};

export function getQuizForTopic(topicId, ageTier) {
  const topicQuizzes = QUIZZES[topicId];
  if (!topicQuizzes) return [];
  return topicQuizzes[ageTier] || topicQuizzes['junior-discoverers'] || [];
}

export function getDailyChallengeQuestions(ageTier) {
  return DAILY_CHALLENGES[ageTier] || DAILY_CHALLENGES['junior-discoverers'];
}
