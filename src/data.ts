export interface ConstellationConnection {
  word: string;
  language: string;
  pronunciation: string;
  nuance: string;
}

export interface ConstellationData {
  centralConcept: string;
  poeticOverview: string;
  connections: ConstellationConnection[];
}

export interface GalaxyWord {
  id: string;
  word: string;
  language: string;
  concept: string;
  x: number;
  y: number;
  r: number;
  glow: string;
}

export const GALAXY_WORDS: GalaxyWord[] = [
  // Love concepts
  { id: "s1", word: "爱", language: "Chinese", concept: "love", x: 15, y: -25, r: 24, glow: "#ff5e7e" },
  { id: "s2", word: "Love", language: "English", concept: "love", x: -20, y: 15, r: 26, glow: "#ff4d6d" },
  { id: "s3", word: "Amour", language: "French", concept: "love", x: 30, y: 35, r: 22, glow: "#ff758f" },
  { id: "s4", word: "Amor", language: "Spanish", concept: "love", x: -35, y: -40, r: 22, glow: "#ff85a1" },
  { id: "s5", word: "愛", language: "Japanese", concept: "love", x: 5, y: 50, r: 24, glow: "#ff99ac" },
  { id: "s6", word: "사랑", language: "Korean", concept: "love", x: -50, y: 20, r: 20, glow: "#f7aef8" },
  { id: "s7", word: "حب", language: "Arabic", concept: "love", x: -10, y: -60, r: 25, glow: "#b388ff" },
  { id: "s8", word: "Liebe", language: "German", concept: "love", x: 45, y: -10, r: 21, glow: "#ffccd5" },

  // Dream concepts
  { id: "s11", word: "梦", language: "Chinese", concept: "dream", x: -120, y: -140, r: 24, glow: "#4cc9f0" },
  { id: "s12", word: "Dream", language: "English", concept: "dream", x: -160, y: -100, r: 25, glow: "#48cae4" },
  { id: "s13", word: "Rêve", language: "French", concept: "dream", x: -80, y: -90, r: 22, glow: "#00b4d8" },
  { id: "s14", word: "Sueño", language: "Spanish", concept: "dream", x: -140, y: -50, r: 22, glow: "#0077b6" },
  { id: "s15", word: "夢", language: "Japanese", concept: "dream", x: -110, y: -180, r: 24, glow: "#90e0ef" },
  { id: "s16", word: "꿈", language: "Korean", concept: "dream", x: -190, y: -150, r: 20, glow: "#ade8f4" },
  { id: "s17", word: "حلم", language: "Arabic", concept: "dream", x: -210, y: -80, r: 23, glow: "#caf0f8" },

  // Silence concepts
  { id: "s21", word: "静", language: "Chinese", concept: "silence", x: 140, y: 150, r: 25, glow: "#72efdd" },
  { id: "s22", word: "Silence", language: "English", concept: "silence", x: 180, y: 120, r: 24, glow: "#64dfdf" },
  { id: "s23", word: "Silencio", language: "Spanish", concept: "silence", x: 110, y: 190, r: 22, glow: "#48cae4" },
  { id: "s24", word: "Stille", language: "German", concept: "silence", x: 220, y: 160, r: 21, glow: "#56cfe1" },
  { id: "s25", word: "静寂", language: "Japanese", concept: "silence", x: 150, y: 80, r: 24, glow: "#80ffdb" },
  { id: "s26", word: "침묵", language: "Korean", concept: "silence", x: 200, y: 210, r: 19, glow: "#b5e2fa" },
  { id: "s27", word: "صمت", language: "Arabic", concept: "silence", x: 80, y: 130, r: 23, glow: "#edafb8" },

  // Star concepts
  { id: "s31", word: "星", language: "Chinese", concept: "star", x: 130, y: -150, r: 24, glow: "#f9bec7" },
  { id: "s32", word: "Star", language: "English", concept: "star", x: 170, y: -180, r: 25, glow: "#ffd166" },
  { id: "s33", word: "Étoile", language: "French", concept: "star", x: 90, y: -120, r: 22, glow: "#ffe5ec" },
  { id: "s34", word: "Estrella", language: "Spanish", concept: "star", x: 210, y: -130, r: 22, glow: "#ffb5a7" },
  { id: "s35", word: "星", language: "Japanese", concept: "star", x: 150, y: -90, r: 24, glow: "#fec5bb" },
  { id: "s36", word: "별", language: "Korean", concept: "star", x: 80, y: -180, r: 20, glow: "#f0e6ef" },
  { id: "s37", word: "نجمة", language: "Arabic", concept: "star", x: 230, y: -90, r: 23, glow: "#e8c1a0" },

  // Home concepts
  { id: "s41", word: "家", language: "Chinese", concept: "home", x: -150, y: 130, r: 24, glow: "#ffb703" },
  { id: "s42", word: "Home", language: "English", concept: "home", x: -110, y: 170, r: 25, glow: "#fb8500" },
  { id: "s43", word: "Maison", language: "French", concept: "home", x: -180, y: 100, r: 22, glow: "#ffb703" },
  { id: "s44", word: "Hogar", language: "Spanish", concept: "home", x: -90, y: 120, r: 22, glow: "#fb8500" },
  { id: "s45", word: "Zuhause", language: "German", concept: "home", x: -140, y: 210, r: 21, glow: "#f1c40f" },
  { id: "s46", word: "집", language: "Korean", concept: "home", x: -210, y: 150, r: 20, glow: "#ffcdb2" },
  { id: "s47", word: "بيت", language: "Arabic", concept: "home", x: -70, y: 180, r: 23, glow: "#e5989b" },

  // Solitude concepts
  { id: "sc1", word: "Solitude", language: "English", concept: "solitude", x: -250, y: -20, r: 18, glow: "#7400b8" },
  { id: "sc2", word: "孤独", language: "Japanese", concept: "solitude", x: -280, y: 40, r: 19, glow: "#6930c3" },
  { id: "sc3", word: "Solitude", language: "French", concept: "solitude", x: -220, y: -70, r: 17, glow: "#5e60ce" },
  
  // Wind concepts
  { id: "sc4", word: "Wind", language: "English", concept: "wind", x: -50, y: -250, r: 16, glow: "#4ea8de" },
  { id: "sc5", word: "Viento", language: "Spanish", concept: "wind", x: 10, y: -280, r: 17, glow: "#48bfe3" },
  { id: "sc6", word: "风", language: "Chinese", concept: "wind", x: -90, y: -270, r: 18, glow: "#56cfe1" },
  
  // Ocean concepts
  { id: "sc7", word: "Ocean", language: "English", concept: "ocean", x: 260, y: -10, r: 19, glow: "#0077b6" },
  { id: "sc8", word: "Océano", language: "Spanish", concept: "ocean", x: 280, y: 40, r: 17, glow: "#0096c7" },
  { id: "sc9", word: "海", language: "Chinese", concept: "ocean", x: 290, y: -50, r: 18, glow: "#00b4d8" },
  
  // Time concepts
  { id: "sc10", word: "Time", language: "English", concept: "time", x: -20, y: 260, r: 18, glow: "#ffb5a7" },
  { id: "sc11", word: "Время", language: "Russian", concept: "time", x: 30, y: 280, r: 19, glow: "#fcd5ce" },
  { id: "sc12", word: "時間", language: "Japanese", concept: "time", x: -60, y: 290, r: 18, glow: "#f8edeb" },
  
  // Soul concepts
  { id: "sc13", word: "Soul", language: "English", concept: "soul", x: 280, y: -200, r: 19, glow: "#ea9ab2" },
  { id: "sc14", word: "Âme", language: "French", concept: "soul", x: 250, y: -240, r: 17, glow: "#e8c2ca" },
  { id: "sc15", word: "灵魂", language: "Chinese", concept: "soul", x: 310, y: -160, r: 18, glow: "#b5838d" },
  
  // Courage concepts
  { id: "sc16", word: "Courage", language: "English", concept: "courage", x: -280, y: 240, r: 19, glow: "#f95738" },
  { id: "sc17", word: "Valor", language: "Spanish", concept: "courage", x: -240, y: 270, r: 17, glow: "#ee964b" },
  { id: "sc18", word: "勇气", language: "Chinese", concept: "courage", x: -310, y: 210, r: 18, glow: "#f4d35e" }
];

export const CONSTELLATIONS_DATABASE: Record<string, ConstellationData> = {
  "love": {
    centralConcept: "Love",
    poeticOverview: "An invisible thread connecting human hearts across epochs, expressing our deepest yearning to understand and be understood by another soul.",
    connections: [
      { word: "爱", language: "Chinese", pronunciation: "ài", nuance: "Encapsulates deep affection, devotion, and a silent, enduring commitment to protect and cherish." },
      { word: "Love", language: "English", pronunciation: "lʌv", nuance: "A broad, versatile expression of deep affection, ranging from romantic passion to profound kinship." },
      { word: "Amour", language: "French", pronunciation: "ah-moor", nuance: "Draped in poetic romanticism, celebrating love as an exquisite, transcendent art of the soul." },
      { word: "Amor", language: "Spanish", pronunciation: "ah-mor", nuance: "A vibrant, warm, and deeply passionate devotion of heart and family, shared with open arms." },
      { word: "Liebe", language: "German", pronunciation: "lee-beh", nuance: "A profound, structured, and deep-rooted bond that values loyalty, truth, and mutual understanding." },
      { word: "愛", language: "Japanese", pronunciation: "ai", nuance: "A quiet, profound resonance; often felt in silent gestures of care and respect rather than spoken words." },
      { word: "사랑", language: "Korean", pronunciation: "sa-rang", nuance: "A tender, protective warmth that weaves together the destinies of two lives with delicate emotion." },
      { word: "حب", language: "Arabic", pronunciation: "hubb", nuance: "Derived from the seed of a plant, signifying the potential of life, growth, and the purest core of existence." },
      { word: "प्यार", language: "Hindi", pronunciation: "pyaar", nuance: "A sweet, deep, and deeply emotional flow of affection that unites families and lovers with spiritual depth." },
      { word: "Amore", language: "Italian", pronunciation: "ah-moh-reh", nuance: "An expressive, musical celebration of life's highest passion, felt in every fiber of being." }
    ]
  },
  "dream": {
    centralConcept: "Dream",
    poeticOverview: "A nocturnal sanctuary where the conscious mind dissolves, allowing our deepest hopes, memories, and unspoken desires to weave alternative realities.",
    connections: [
      { word: "梦", language: "Chinese", pronunciation: "mèng", nuance: "A misty realm of sleep, often linked with destiny, illusion, and the searching of the inner spirit." },
      { word: "Dream", language: "English", pronunciation: "dreem", nuance: "Represents both sleep-visions and our boldest future aspirations to reach beyond the ordinary." },
      { word: "Rêve", language: "French", pronunciation: "rehv", nuance: "Slightly surreal, representing a whimsical, romantic escape from reality into beautiful fantasy." },
      { word: "Sueño", language: "Spanish", pronunciation: "swen-yo", nuance: "A powerful combination of deep slumber and the passionate life goals we chase with open hearts." },
      { word: "Traum", language: "German", pronunciation: "trowm", nuance: "A heavy, intense psychological landscape where logic fades, yielding to profound internal search." },
      { word: "夢", language: "Japanese", pronunciation: "yume", nuance: "A delicate, transient vision, carrying both the beauty and the ephemeral nature of our hopes." },
      { word: "꿈", language: "Korean", pronunciation: "kkum", nuance: "A bright, starry aspiration that keeps us moving forward through the struggles of daily life." },
      { word: "حلم", language: "Arabic", pronunciation: "hulm", nuance: "Carries nuances of patience, gentleness, and the grand visions that guide us through dark times." },
      { word: "सपना", language: "Hindi", pronunciation: "sapna", nuance: "A colorful tapestry of the mind, deeply woven with destiny, devotion, and the promise of tomorrow." }
    ]
  },
  "silence": {
    centralConcept: "Silence",
    poeticOverview: "The quiet canvas upon which all human sound is drawn, offering a sanctuary for reflection, grief, and absolute inner peace.",
    connections: [
      { word: "静", language: "Chinese", pronunciation: "jìng", nuance: "A meditative stillness that harmonizes the heart with nature, finding strength in quietude." },
      { word: "Silence", language: "English", pronunciation: "sy-lens", nuance: "The absence of sound, representing calm, awkward pauses, or respect for the unspoken." },
      { word: "Silencio", language: "Spanish", pronunciation: "see-len-tsyoh", nuance: "An evocative, respectful pause filled with anticipation, shared understanding, or deep grief." },
      { word: "Stille", language: "German", pronunciation: "shtil-leh", nuance: "An absolute, deep-rooted silence that invites profound self-reflection and existential peace." },
      { word: "静寂", language: "Japanese", pronunciation: "seijaku", nuance: "The aesthetic silence of Zen; finding rich meaning and dynamic tension in emptiness and nature." },
      { word: "침묵", language: "Korean", pronunciation: "chim-muk", nuance: "A heavy, protective silence that holds words back with immense emotional weight and dignity." },
      { word: "صمت", language: "Arabic", pronunciation: "samt", nuance: "A wise, contemplative silence that speaks louder than words, guarding secrets and truth." },
      { word: "मौन", language: "Hindi", pronunciation: "maun", nuance: "A sacred vow of quietness; silence as a powerful spiritual practice to connect with the divine." }
    ]
  },
  "star": {
    centralConcept: "Star",
    poeticOverview: "Celestial beacons of light that have guided wanderers across seas and deserts, standing as eternal reminders of our small place in the cosmos.",
    connections: [
      { word: "星", language: "Chinese", pronunciation: "xīng", nuance: "A sparkling dot of light in the night sky, symbolizing guidance, stellar beauty, and hope." },
      { word: "Star", language: "English", pronunciation: "stahr", nuance: "A shining body in space, symbolizing guidance, destiny, wishes, and cosmic wonder." },
      { word: "Étoile", language: "French", pronunciation: "eh-twahl", nuance: "An elegant, romantic point of light in the dark, dancing like a spark of inspiration." },
      { word: "Estrella", language: "Spanish", pronunciation: "es-treh-yah", nuance: "A bright, celebratory light that guides the heart and lights up the warm Spanish nights." },
      { word: "Stern", language: "German", pronunciation: "shtern", nuance: "A brilliant, sharp-pointed light in the cold sky, symbolizing clarity, logic, and cosmos." },
      { word: "星", language: "Japanese", pronunciation: "hoshi", nuance: "An ephemeral, wishing light; a symbol of quiet guidance and natural cosmic poetry." },
      { word: "별", language: "Korean", pronunciation: "byeol", nuance: "A soft, glowing spark representing dreams, childhood innocence, and distant loved ones." },
      { word: "نجمة", language: "Arabic", pronunciation: "najmah", nuance: "A brilliant compass of the vast desert night, representing high ideals, nobility, and destiny." }
    ]
  },
  "home": {
    centralConcept: "Home",
    poeticOverview: "A physical and spiritual anchor, the place where our souls are recognized and where we can finally let down our guard to rest.",
    connections: [
      { word: "家", language: "Chinese", pronunciation: "jiā", nuance: "A roof sheltering a family, deeply rooted in ancestral legacy, warmth, and collective duty." },
      { word: "Home", language: "English", pronunciation: "hohm", nuance: "An emotional space of safety, comfort, and belonging, far more than just a physical house." },
      { word: "Maison", language: "French", pronunciation: "meh-zohn", nuance: "A warm stone structure filled with memories, the scent of bread, and shared family life." },
      { word: "Hogar", language: "Spanish", pronunciation: "oh-gar", nuance: "Derived from 'hearth' (fire), representing the warm, gathering fire of family connection and hospitality." },
      { word: "Zuhause", language: "German", pronunciation: "tsoo-how-zeh", nuance: "A deeply felt state of absolute safety, belonging, and emotional integration with one's roots." },
      { word: "家", language: "Japanese", pronunciation: "ie", nuance: "A quiet haven of ancestral connection, clean spaces, and harmonious peaceful living." },
      { word: "집", language: "Korean", pronunciation: "jip", nuance: "A cozy retreat of simple meals, family, and deep-seated warmth away from the cold world." },
      { word: "بيت", language: "Arabic", pronunciation: "bayt", nuance: "A place of shelter, warmth, and generous hospitality where even the traveler is welcomed as kin." }
    ]
  },
  "solitude": {
    centralConcept: "Solitude",
    poeticOverview: "A sacred state of being alone without being lonely, where the soul meets its own reflection in peaceful clarity.",
    connections: [
      { word: "Solitude", language: "English", pronunciation: "sol-i-tood", nuance: "An objective, elegant state of being complete within oneself, separate from the noise of the world." },
      { word: "孤独", language: "Japanese", pronunciation: "kodoku", nuance: "Deep, quiet isolation; carrying a heavy poetic value in Japanese Zen literature of confronting the absolute self." },
      { word: "Solitude", language: "French", pronunciation: "so-lee-tud", nuance: "An intellectual, artistic isolation where deep creations and poetic philosophy are born." },
      { word: "Soledad", language: "Spanish", pronunciation: "so-leh-dahd", nuance: "A soulful, romantic state of quietness, often associated with longing, music, and internal light." },
      { word: "Einsamkeit", language: "German", pronunciation: "yn-zahm-kyt", nuance: "A profound, existential solitude that prompts deep integration of one's thoughts with nature." },
      { word: "独处", language: "Chinese", pronunciation: "dú chǔ", nuance: "The peaceful, deliberate act of dwelling with one's own mind, finding quiet harmony." }
    ]
  },
  "wind": {
    centralConcept: "Wind",
    poeticOverview: "The invisible breath of the earth that carries whispers, seeds, and seasons across artificial human boundaries.",
    connections: [
      { word: "风", language: "Chinese", pronunciation: "fēng", nuance: "A dynamic force of change, nature, and flow, carrying thoughts and poems through high mountain passes." },
      { word: "Wind", language: "English", pronunciation: "wind", nuance: "The rushing air, symbolizing freedom, movement, and the wild, untamed forces of nature." },
      { word: "Vent", language: "French", pronunciation: "vahn", nuance: "A breezy, melodic breath of the landscape, whispering secrets of history and sea." },
      { word: "Viento", language: "Spanish", pronunciation: "vyen-toh", nuance: "A passionate, powerful current of air sweeping through open plains and seaside hills." },
      { word: "Kaze", language: "Japanese", pronunciation: "kaze", nuance: "A gentle, poetic flow of change that rustles leaves and signals the turning of seasonal cycles." },
      { word: "바람", language: "Korean", pronunciation: "ba-ram", nuance: "A cool, comforting touch that carries childhood memories and future wishes." }
    ]
  },
  "ocean": {
    centralConcept: "Ocean",
    poeticOverview: "The great, deep, flowing cradle of life, connecting continents with its rhythmic, eternal tides.",
    connections: [
      { word: "海", language: "Chinese", pronunciation: "hǎi", nuance: "An vast, accepting basin that gathers all rivers, representing ultimate wisdom, depth, and humility." },
      { word: "Ocean", language: "English", pronunciation: "oh-shun", nuance: "The grand blue dynamic mystery, signifying boundless exploration and primal depth." },
      { word: "Océan", language: "French", pronunciation: "oh-say-ahn", nuance: "A poetic, cinematic infinity of blue, singing to the shore with ancient romance." },
      { word: "Océano", language: "Spanish", pronunciation: "oh-seh-ah-noh", nuance: "A warm, sunlit expanse of deep water, full of life, movement, and coastal energy." },
      { word: "Umi", language: "Japanese", pronunciation: "umi", nuance: "The sacred sea that surrounds and protects life, viewed with reverence and deep quiet observation." },
      { word: "바다", language: "Korean", pronunciation: "ba-da", nuance: "A massive, deep blue expanse that holds our tears and reflects the beautiful sunset sky." }
    ]
  },
  "time": {
    centralConcept: "Time",
    poeticOverview: "The invisible river flowing from the unseen past into the future, measuring the transient dance of our mortal lives.",
    connections: [
      { word: "時間", language: "Japanese", pronunciation: "jikan", nuance: "A sacred spacing of moments, emphasizing the transient nature of existence and mindful presence." },
      { word: "Time", language: "English", pronunciation: "tym", nuance: "A linear progression of ticking moments, representing productivity, memory, and cosmic age." },
      { word: "Время", language: "Russian", pronunciation: "vrem-ya", nuance: "A heavy, philosophical stream carrying history, destiny, and deep emotional endurance." },
      { word: "Temps", language: "French", pronunciation: "tahn", nuance: "A fluid, existential dimension, often spent in slow, elegant reflection of art." },
      { word: "Tiempo", language: "Spanish", pronunciation: "tyem-poh", nuance: "A festive, warm duration of life to be celebrated with family, lived in the bright present." },
      { word: "时间", language: "Chinese", pronunciation: "shí jiān", nuance: "An interval of cosmic alignment, balancing day and night, seasons, and ancestral cycles." }
    ]
  },
  "soul": {
    centralConcept: "Soul",
    poeticOverview: "The luminous spark of individual consciousness, carrying our deepest thoughts, memories, and identity beyond our physical form.",
    connections: [
      { word: "Soul", language: "English", pronunciation: "sohl", nuance: "The core spiritual identity of a person, full of integrity, emotion, and character." },
      { word: "Âme", language: "French", pronunciation: "ahm", nuance: "An elegant, spiritual flame that loves, suffers, and elevates human existence to high art." },
      { word: "灵魂", language: "Chinese", pronunciation: "líng hún", nuance: "The ethereal spirit that transcends physical boundaries, linked with nature and dreams." },
      { word: "Alma", language: "Spanish", pronunciation: "ahl-mah", nuance: "A deeply emotional, passionate inner self, celebrated in music, love, and community." },
      { word: "Seele", language: "German", pronunciation: "zeh-leh", nuance: "The deep, analytical inner psyche, exploring existential truths and quiet spiritual depths." },
      { word: "روح", language: "Arabic", pronunciation: "rooh", nuance: "The divine, breath-like spirit that gives life and connects all living creatures in the cosmos." }
    ]
  },
  "courage": {
    centralConcept: "Courage",
    poeticOverview: "The quiet voice at the end of the day saying, 'I will try again tomorrow,' overcoming fear to stand for what is true.",
    connections: [
      { word: "Courage", language: "English", pronunciation: "kur-ij", nuance: "The strength to face danger, pain, or difficulty with bravery and moral determination." },
      { word: "Valor", language: "Spanish", pronunciation: "bah-lor", nuance: "A passionate, noble bravery of the heart, driven by honor, love, and protection of kin." },
      { word: "勇气", language: "Chinese", pronunciation: "yǒng qì", nuance: "An inner vital energy (Qi) of bravery, enabling one to act righteously without hesitation." },
      { word: "Courage", language: "French", pronunciation: "koo-rahzh", nuance: "A stylish, intellectual fortitude that faces life's absurdities with elegant composure." },
      { word: "Mut", language: "German", pronunciation: "moot", nuance: "A highly focused, structured determination to overcome obstacles and speak the truth." },
      { word: "용기", language: "Korean", pronunciation: "yong-gi", nuance: "The silent, protective strength to stand up for loved ones and face unknown futures." }
    ]
  },
  "light": {
    centralConcept: "Light",
    poeticOverview: "The cosmic illuminator that dispels darkness, reveals the true shape of reality, and guides the seeking soul toward clarity and warmth.",
    connections: [
      { word: "Light", language: "English", pronunciation: "lyt", nuance: "A bright guide of truth, understanding, and warm cosmic radiant energy." },
      { word: "光", language: "Chinese", pronunciation: "guāng", nuance: "The elemental shine of hope and wisdom, radiating outward to connect all living things." },
      { word: "Lumière", language: "French", pronunciation: "loo-myair", nuance: "An elegant, cinematic glow of high intelligence, romance, and philosophical enlightenment." },
      { word: "Luz", language: "Spanish", pronunciation: "loos", nuance: "A passionate, bright ray of sunlit warmth, carrying joy, celebration, and spiritual comfort." },
      { word: "Licht", language: "German", pronunciation: "likht", nuance: "A focused, pure beam of analytical clarity that illuminates paths and dispels shadows." },
      { word: "光", language: "Japanese", pronunciation: "hikari", nuance: "A sacred, gentle illumination that plays on moving water and rustling forest leaves." },
      { word: "빛", language: "Korean", pronunciation: "bit", nuance: "A beautiful, soft glow of hope breaking through the dark morning mist." },
      { word: "نور", language: "Arabic", pronunciation: "noor", nuance: "A divine, boundless radiation of sacred truth and celestial direction for the wanderer." }
    ]
  },
  "shadow": {
    centralConcept: "Shadow",
    poeticOverview: "The quiet, necessary companion of light, representing the mysteries of the unconscious, memory, and the depth of human emotion.",
    connections: [
      { word: "Shadow", language: "English", pronunciation: "shad-oh", nuance: "The dark shape cast by light, symbolizing mystery, depth, and the hidden facets of the self." },
      { word: "影", language: "Chinese", pronunciation: "yǐng", nuance: "A poetic, shifting projection of form, deeply woven with dreams, art, and transient memory." },
      { word: "Ombre", language: "French", pronunciation: "ohm-bruh", nuance: "An artistic, elegant darkness full of philosophical nuance and quiet romantic intrigue." },
      { word: "Sombra", language: "Spanish", pronunciation: "som-brah", nuance: "A cool, welcome shelter from the burning sun; a place of rest, song, and quiet whisper." },
      { word: "Schatten", language: "German", pronunciation: "shat-en", nuance: "A mysterious, deep-seated shade that prompts profound introspection of the dual nature of life." },
      { word: "影", language: "Japanese", pronunciation: "kage", nuance: "A delicate, transient silhouette in a paper screen, celebrating the subtle beauty of dark spaces." },
      { word: "그림자", language: "Korean", pronunciation: "geu-rim-ja", nuance: "A faithful, silent companion that walks with us, holding the weight of our unspoken tears." },
      { word: "ظل", language: "Arabic", pronunciation: "zill", nuance: "A sacred refuge of cool protection and deep peace in the vast, burning desert expanses." }
    ]
  },
  "peace": {
    centralConcept: "Peace",
    poeticOverview: "The harmonious alignment of the self with the cosmos, where conflict dissolves into quiet, shared understanding.",
    connections: [
      { word: "Peace", language: "English", pronunciation: "pees", nuance: "A state of calm tranquility, freedom from disturbance, and deep global cooperation." },
      { word: "和平", language: "Chinese", pronunciation: "hé píng", nuance: "The gentle equilibrium of nature, where diverse elements co-exist in perfect balance and respect." },
      { word: "Paix", language: "French", pronunciation: "peh", nuance: "An elegant, quiet serenity of the mind, celebrated in slow philosophical conversation." },
      { word: "Paz", language: "Spanish", pronunciation: "pahs", nuance: "A warm, joyful harmony shared among friends and family, full of light and understanding." },
      { word: "Frieden", language: "German", pronunciation: "free-den", nuance: "A solid, structured state of deep-rooted safety, mutual trust, and absolute calm." },
      { word: "平和", language: "Japanese", pronunciation: "heiwa", nuance: "A quiet, meditative state of societal and personal harmony, aligned with nature's flow." },
      { word: "평화", language: "Korean", pronunciation: "pyeong-hwa", nuance: "A soothing, gentle breeze of comfort that heals the soul and resolves all worries." },
      { word: "سلام", language: "Arabic", pronunciation: "salaam", nuance: "A sacred greeting of ultimate well-being, safety, and cosmic harmony for all humankind." }
    ]
  },
  "hope": {
    centralConcept: "Hope",
    poeticOverview: "The resilient flame within the human spirit that remains lit during the darkest storms, anticipating the coming dawn.",
    connections: [
      { word: "Hope", language: "English", pronunciation: "hohp", nuance: "A bright anticipation of good, a anchor of the soul during difficult times." },
      { word: "希望", language: "Chinese", pronunciation: "xī wàng", nuance: "Looking forward to a bright dawn, full of vital seed energy and ancestral dreams." },
      { word: "Espoir", language: "French", pronunciation: "es-pwahr", nuance: "A romantic, resilient spark of optimism that defies all rational odds to seek beauty." },
      { word: "Esperanza", language: "Spanish", pronunciation: "es-peh-rahn-sah", nuance: "A passionate, lively trust in tomorrow, celebrated in song, family, and shared struggle." },
      { word: "Hoffnung", language: "German", pronunciation: "hof-noong", nuance: "A strong, inner flame of determination and expectation that drives human progress." },
      { word: "希望", language: "Japanese", pronunciation: "kibō", nuance: "A soft, guiding starlight that points the way forward across unknown horizons." },
      { word: "희망", language: "Korean", pronunciation: "hui-mang", nuance: "A resilient, glowing seed of possibility that takes root in the coldest soil." },
      { word: "أمل", language: "Arabic", pronunciation: "amal", nuance: "A beautiful, soaring vision of future triumph and patient strength in times of trial." }
    ]
  },
  "destiny": {
    centralConcept: "Destiny",
    poeticOverview: "The unseen, woven tapestry of connections and moments that guides our lives toward their ultimate purpose and union.",
    connections: [
      { word: "Destiny", language: "English", pronunciation: "des-ti-nee", nuance: "The predetermined course of events, often felt as a personal calling or higher mission." },
      { word: "命运", language: "Chinese", pronunciation: "mìng yùn", nuance: "The cosmic alignment of heaven's mandate and human choice, flowing like a grand river." },
      { word: "Destin", language: "French", pronunciation: "des-tan", nuance: "An elegant, poetic path of life where character and cosmic chance intertwine beautifully." },
      { word: "Destino", language: "Spanish", pronunciation: "des-tee-noh", nuance: "A warm, romantic destination of the heart, full of passionate purpose and reunion." },
      { word: "Schicksal", language: "German", pronunciation: "shik-sal", nuance: "A heavy, profound force of life's turning events that demands courageous confrontation." },
      { word: "運命", language: "Japanese", pronunciation: "unmei", nuance: "The thread of fate that binds souls together across lifetimes in quiet, destined resonance." },
      { word: "운명", language: "Korean", pronunciation: "un-myeong", nuance: "A deep, inevitable bond of destiny that draws two lives together against all odds." },
      { word: "قدر", language: "Arabic", pronunciation: "qadar", nuance: "The grand, sacred measure of all things in the cosmos, bringing ultimate order and purpose." }
    ]
  },
  "memory": {
    centralConcept: "Memory",
    poeticOverview: "The sacred chamber of the mind where the past is preserved, allowing us to hold onto those we have loved and lessons we have learned.",
    connections: [
      { word: "Memory", language: "English", pronunciation: "mem-uh-ree", nuance: "The capacity to retain and recall past experiences, preserving the thread of our identity." },
      { word: "记忆", language: "Chinese", pronunciation: "jì yì", nuance: "The deep, carved impressions of the heart, connecting past ancestral wisdom with our lives." },
      { word: "Mémoire", language: "French", pronunciation: "meh-mwahr", nuance: "An elegant, literary vault of history, nostalgia, and exquisite artistic reflections." },
      { word: "Memoria", language: "Spanish", pronunciation: "meh-moh-ryah", nuance: "A warm, emotional pool of recollections, kept alive in family storytelling and music." },
      { word: "Erinnerung", language: "German", pronunciation: "er-in-er-oong", nuance: "An active, inward journey of bringing past moments back into current conscious light." },
      { word: "記憶", language: "Japanese", pronunciation: "kioku", nuance: "An ephemeral, moss-grown trace of the past; silent, beautiful, and slightly melancholic." },
      { word: "기억", language: "Korean", pronunciation: "gi-eok", nuance: "A tender, glowing photo of the mind, preserving the warm smiles of yesterday." },
      { word: "ذاكرة", language: "Arabic", pronunciation: "tha-ki-rah", nuance: "A vast, ancient chronicle that keeps the great history and wisdom of generations alive." }
    ]
  },
  "freedom": {
    centralConcept: "Freedom",
    poeticOverview: "The absolute liberty of the soul to choose its own path, express its true essence, and soar above artificial boundaries.",
    connections: [
      { word: "Freedom", language: "English", pronunciation: "free-duhm", nuance: "The boundless liberty of self-determination, expression, and untamed exploration." },
      { word: "自由", language: "Chinese", pronunciation: "zì yóu", nuance: "Drawn from nature; the state of being self-guided, flowing like wind and running water." },
      { word: "Liberté", language: "French", pronunciation: "lee-behr-teh", nuance: "An absolute, revolutionary human right and creative force of philosophical art." },
      { word: "Libertad", language: "Spanish", pronunciation: "lee-behr-tahd", nuance: "A vibrant, celebratory state of open wings, singing, and breaking all chains of oppression." },
      { word: "Freiheit", language: "German", pronunciation: "fry-hyt", nuance: "A noble, structured autonomy that enables individuals to speak truth and act with integrity." },
      { word: "自由", language: "Japanese", pronunciation: "jiyū", nuance: "The quiet, natural liberation of the mind, unburdened by artificial expectations." },
      { word: "자유", language: "Korean", pronunciation: "ja-yu", nuance: "A clean, infinite horizon where one can fly freely like a bird over mountain valleys." },
      { word: "حرية", language: "Arabic", pronunciation: "hur-ri-yah", nuance: "The ultimate noble dignity of the human spirit, reaching toward cosmic truth and sky." }
    ]
  },
  "fire": {
    centralConcept: "Fire",
    poeticOverview: "An elemental force of consumption and renewal, warming the dark hearth while possessing the wild power to reduce empires to ash.",
    connections: [
      { word: "Fire", language: "English", pronunciation: "fyr", nuance: "The brilliant, crackling energy of combustion, representing passion, survival, and light." },
      { word: "火", language: "Chinese", pronunciation: "huǒ", nuance: "An ancient symbol of warmth, food, and vital spirit, dancing with pure creative and destructive energy." },
      { word: "Feu", language: "French", pronunciation: "fuh", nuance: "A passionate, flickering flame that warms the stone fireplace of memory and cooks the bread of life." },
      { word: "Fuego", language: "Spanish", pronunciation: "fweh-goh", nuance: "The vibrant, untamed heat of passion and hearth, drawing families together on cold starlit nights." },
      { word: "Feuer", language: "German", pronunciation: "foy-er", nuance: "A powerful, focused chemical dance that drives industry and warms the soul with raw elemental truth." },
      { word: "火", language: "Japanese", pronunciation: "hi", nuance: "A sacred flame of the shrine or home, observed with quiet reverence for its delicate yet dangerous spirit." },
      { word: "불", language: "Korean", pronunciation: "bul", nuance: "A warm, comforting fire that dispels the darkness and brings people together to share stories." },
      { word: "نار", language: "Arabic", pronunciation: "naar", nuance: "The ancient desert fire, a symbol of ultimate warmth, protection, and fierce hospitable survival." }
    ]
  },
  "water": {
    centralConcept: "Water",
    poeticOverview: "The universal solvent and cradle of life, flowing effortlessly to the lowest places, teaching us humility and eternal adaptiveness.",
    connections: [
      { word: "Water", language: "English", pronunciation: "wah-ter", nuance: "The life-giving fluid that flows, nourishes, and sustains all physical life in the cosmos." },
      { word: "水", language: "Chinese", pronunciation: "shuǐ", nuance: "In Daoist thought, the softest substance that overcomes the hardest obstacle, representing supreme wisdom." },
      { word: "Eau", language: "French", pronunciation: "oh", nuance: "An elegant, clear fluid of high reflection, mirroring the sky and flowing through historic stone canals." },
      { word: "Agua", language: "Spanish", pronunciation: "ah-gwah", nuance: "A refreshing, sparkling source of life, cooling the warm earth and flowing with pure musical joy." },
      { word: "Wasser", language: "German", pronunciation: "vahs-er", nuance: "A pristine, clear force of nature, valued for its deep-seated purity and life-sustaining flow." },
      { word: "水", language: "Japanese", pronunciation: "mizu", nuance: "A sacred element of purification and flow, finding perfect harmony in mountain streams and garden ponds." },
      { word: "물", language: "Korean", pronunciation: "mul", nuance: "A clear, cool touch of nature that cleanses the spirit and flows peacefully toward the vast sea." },
      { word: "ماء", language: "Arabic", pronunciation: "maa", nuance: "The ultimate precious blessing of the desert sky, bringing life to parched earth and saving the traveler." }
    ]
  },
  "sky": {
    centralConcept: "Sky",
    poeticOverview: "The infinite blue dome that shelters the earth, changing from brilliant morning azure to deep starry velvet, reminding us of the boundless nature of the mind.",
    connections: [
      { word: "Sky", language: "English", pronunciation: "sky", nuance: "The endless open air above, representing freedom, weather, and the vast frontiers of the atmosphere." },
      { word: "天空", language: "Chinese", pronunciation: "tiān kōng", nuance: "The boundless heavenly canopy, a symbol of ultimate highness, freedom, and cosmic balance." },
      { word: "Ciel", language: "French", pronunciation: "syel", nuance: "An artistic, cloud-touched infinity, painted with delicate pastel shades of light and philosophical grace." },
      { word: "Cielo", language: "Spanish", pronunciation: "syeh-loh", nuance: "A bright, joyful blue space that reaches toward the heavens, full of light, birds, and dreams." },
      { word: "Himmel", language: "German", pronunciation: "him-el", nuance: "A grand, vast space that represents both the physical atmosphere and the spiritual heavens." },
      { word: "空", language: "Japanese", pronunciation: "sora", nuance: "The quiet, serene blue expanse; in Japanese, also representing the Zen concept of 'emptiness' or pure potential." },
      { word: "하늘", language: "Korean", pronunciation: "ha-neul", nuance: "A pure, high blue canopy that holds the sun, moon, and the hopes of children looking upward." },
      { word: "سماء", language: "Arabic", pronunciation: "samaa", nuance: "The vast, star-lit desert roof, representing infinite majesty, guidance, and spiritual elevation." }
    ]
  },
  "earth": {
    centralConcept: "Earth",
    poeticOverview: "Our sacred, generous mother planet, providing the soil, mountains, and trees that ground our physical lives in nourishing stability.",
    connections: [
      { word: "Earth", language: "English", pronunciation: "urth", nuance: "Our living home planet, representing soil, nature, stability, and the common ground of humanity." },
      { word: "大地", language: "Chinese", pronunciation: "dà dì", nuance: "The vast, nurturing earth that supports all living things with deep, silent maternal patience." },
      { word: "Terre", language: "French", pronunciation: "tair", nuance: "The rich, clay-heavy soil of history, agriculture, and deep connection to the cycle of seasons." },
      { word: "Tierra", language: "Spanish", pronunciation: "tyeh-rah", nuance: "A warm, fertile land of heritage, farming, and passionate love for one's birthplace." },
      { word: "Erde", language: "German", pronunciation: "air-deh", nuance: "A solid, ancient ground of biological life, deep roots, and structured geological cycles." },
      { word: "大地", language: "Japanese", pronunciation: "daichi", nuance: "The sacred, grounded soil that feels the weight of our footsteps and brings forth spring green." },
      { word: "땅", language: "Korean", pronunciation: "ttang", nuance: "The solid, comforting soil that feeds us and holds the roots of our ancient family trees." },
      { word: "أرض", language: "Arabic", pronunciation: "ard", nuance: "The ancient, dust-rich landscape of survival, mountains, and the sacred territory of ancestors." }
    ]
  },
  "cosmos": {
    centralConcept: "Cosmos",
    poeticOverview: "The harmonious, orderly universe of stars, galaxies, and dark matter, stretching infinitely to remind us of our small but connected existence.",
    connections: [
      { word: "Cosmos", language: "English", pronunciation: "koz-mohs", nuance: "The universe seen as an orderly, harmonious, and beautifully structured whole." },
      { word: "宇宙", language: "Chinese", pronunciation: "yǔ zhòu", nuance: "Combining 'yǔ' (infinite space) and 'zhòu' (infinite time), representing the ultimate spacetime continuum." },
      { word: "Cosmos", language: "French", pronunciation: "kohs-mohs", nuance: "A cinematic, poetic infinity of stellar systems, inspiring deep philosophy and scientific art." },
      { word: "Cosmos", language: "Spanish", pronunciation: "kohs-mohs", nuance: "The grand, warm tapestry of celestial spheres, filled with light, mystery, and infinite beauty." },
      { word: "Kosmos", language: "German", pronunciation: "kos-mohs", nuance: "A highly structured, vast, and majestic order of physical laws and glittering stellar systems." },
      { word: "宇宙", language: "Japanese", pronunciation: "uchū", nuance: "The deep, dark mystery of space, observed with Zen quietness and appreciation for its immense scale." },
      { word: "우주", language: "Korean", pronunciation: "u-ju", nuance: "The beautiful, starry cradle of the universe, holding our dreams of exploration and destiny." },
      { word: "كون", language: "Arabic", pronunciation: "kawn", nuance: "The state of absolute existence and creation, encompassing everything that is and will ever be." }
    ]
  },
  "heart": {
    centralConcept: "Heart",
    poeticOverview: "The rhythmic center of physical life and the symbolic seat of love, courage, grief, and our deepest emotional truths.",
    connections: [
      { word: "Heart", language: "English", pronunciation: "hahrt", nuance: "The core organ of life, symbolizing romantic love, inner strength, and emotional sincerity." },
      { word: "心灵", language: "Chinese", pronunciation: "xīn líng", nuance: "The sacred confluence of heart and spirit, representing the core seat of consciousness and empathy." },
      { word: "Cœur", language: "French", pronunciation: "kur", nuance: "An elegant, sensitive center of high emotion, passion, and artistic vulnerability." },
      { word: "Corazón", language: "Spanish", pronunciation: "koh-rah-sohn", nuance: "A warm, intensely passionate seat of love, courage, and family connection, shared openly." },
      { word: "Herz", language: "German", pronunciation: "herts", nuance: "A deep, sincere center of loyalty, emotion, and moral conscience that guides human behavior." },
      { word: "心", language: "Japanese", pronunciation: "kokoro", nuance: "A holistic concept merging heart, mind, and spirit; the emotional essence of a person." },
      { word: "마음", language: "Korean", pronunciation: "ma-eum", nuance: "The pure, tender seat of feelings, intentions, and empathy for others in daily life." },
      { word: "قلب", language: "Arabic", pronunciation: "qalb", nuance: "Derived from the root 'to turn or flip', representing the dynamic, shifting nature of our deepest emotions." }
    ]
  },
  "truth": {
    centralConcept: "Truth",
    poeticOverview: "The absolute, unyielding reality of existence, standing firm against illusion, bias, and the passing of time.",
    connections: [
      { word: "Truth", language: "English", pronunciation: "trooth", nuance: "The quality of being in accord with fact or reality; sincerity and integrity." },
      { word: "真理", language: "Chinese", pronunciation: "zhēn lǐ", nuance: "The ultimate cosmic law and moral principle, guiding humanity toward enlightened wisdom." },
      { word: "Vérité", language: "French", pronunciation: "veh-ree-teh", nuance: "An elegant, intellectual beacon of reason, honesty, and philosophical clarity." },
      { word: "Verdad", language: "Spanish", pronunciation: "behr-dahd", nuance: "A solid, authentic sincerity of the heart, forming the bedrock of trust and honor." },
      { word: "Wahrheit", language: "German", pronunciation: "vahr-hyt", nuance: "A deep, carefully reasoned correctness and absolute sincerity of fact and character." },
      { word: "真実", language: "Japanese", pronunciation: "shinjitsu", nuance: "The pure, unadorned reality of things, often discovered in quiet observation of nature." },
      { word: "진리", language: "Korean", pronunciation: "jin-li", nuance: "The timeless, sacred principles of life and nature that guide the seeking soul." },
      { word: "حقيقة", language: "Arabic", pronunciation: "haqeeqah", nuance: "The essential, deep reality and ultimate spiritual truth of existence, unshakeable and eternal." }
    ]
  },
  "beauty": {
    centralConcept: "Beauty",
    poeticOverview: "An exquisite harmony of form, color, and spirit that evokes wonder, elevates the soul, and reveals the divine in the ordinary.",
    connections: [
      { word: "Beauty", language: "English", pronunciation: "byoo-tee", nuance: "A combination of qualities that pleases the aesthetic senses or deep moral soul." },
      { word: "美", language: "Chinese", pronunciation: "měi", nuance: "Originally a well-balanced form, representing supreme harmony, grace, and inner virtue." },
      { word: "Beauté", language: "French", pronunciation: "boh-teh", nuance: "An exquisite, highly refined aesthetic perfection that inspires high poetry, art, and romance." },
      { word: "Belleza", language: "Spanish", pronunciation: "beh-yeh-sah", nuance: "A vibrant, radiant charm that captures the eyes and warms the heart with life's joy." },
      { word: "Schönheit", language: "German", pronunciation: "shuhn-hyt", nuance: "A structured, harmonious elegance of design, nature, and character that inspires awe." },
      { word: "美", language: "Japanese", pronunciation: "bi", nuance: "A refined, subtle aesthetic; finding deep beauty in asymmetry, transient nature, and quiet simplicity." },
      { word: "아름다움", language: "Korean", pronunciation: "a-reum-da-um", nuance: "A tender, heartwarming quality of nature and soul that comforts and heals the eyes." },
      { word: "جمال", language: "Arabic", pronunciation: "jamaal", nuance: "A noble, harmonious perfection of form and character, highly praised in desert poetry." }
    ]
  },
  "flower": {
    centralConcept: "Flower",
    poeticOverview: "A delicate masterpiece of nature, blooming briefly to celebrate life, attract connections, and leave behind seeds of future beauty.",
    connections: [
      { word: "Flower", language: "English", pronunciation: "flow-er", nuance: "The colored blossom of a plant, representing growth, romance, and transient spring beauty." },
      { word: "花", language: "Chinese", pronunciation: "huā", nuance: "A colorful, flourishing blossom, deeply symbolic of spring, youth, and transient elegance." },
      { word: "Fleur", language: "French", pronunciation: "flur", nuance: "An elegant, fragrant blossom of high romance, painted with exquisite pastel colors of spring." },
      { word: "Flor", language: "Spanish", pronunciation: "flor", nuance: "A bright, festive blossom full of color and sweet scent, celebrating life's beautiful moments." },
      { word: "Blume", language: "German", pronunciation: "bloo-meh", nuance: "A lovely, structural creation of nature, bringing color and fresh life to fields and gardens." },
      { word: "花", language: "Japanese", pronunciation: "hana", nuance: "A delicate, falling cherry blossom, reminding us of the exquisite, transient nature of all life." },
      { word: "꽃", language: "Korean", pronunciation: "kkot", nuance: "A beautiful, cheerful blossom that smiles at the warm spring sun after a long cold winter." },
      { word: "زهرة", language: "Arabic", pronunciation: "zahrah", nuance: "A brilliant, rare gem of desert rain, blooming with vibrant color and pure natural sweet fragrance." }
    ]
  },
  "song": {
    centralConcept: "Song",
    poeticOverview: "A melodic marriage of voice and emotion, carrying stories, grief, and celebratory joy across the boundaries of time and space.",
    connections: [
      { word: "Song", language: "English", pronunciation: "sawng", nuance: "A musical piece with words, expressing deep emotions and connecting human hearts." },
      { word: "歌", language: "Chinese", pronunciation: "gē", nuance: "A lyrical expression of the soul, combining rhythm and poetry to share life's lessons." },
      { word: "Chanson", language: "French", pronunciation: "shahn-sohn", nuance: "An artistic, story-filled melody of love, nostalgia, and Parisian philosophical cafes." },
      { word: "Canción", language: "Spanish", pronunciation: "kahn-syohn", nuance: "A passionate, rhythmic melody full of acoustic guitar warmth and open-hearted emotion." },
      { word: "Lied", language: "German", pronunciation: "leet", nuance: "A structured, classical vocal poem of deep philosophical, natural, and romantic feeling." },
      { word: "歌", language: "Japanese", pronunciation: "uta", nuance: "A gentle, poetic melody that echoes the sounds of wind, water, and human longing." },
      { word: "노래", language: "Korean", pronunciation: "no-rae", nuance: "A sweet, comforting melody that carries our stories, memories, and tears through life." },
      { word: "أغنية", language: "Arabic", pronunciation: "ughniyah", nuance: "A rich, poetic chant of the desert night, carrying ancient tales of love, honor, and destiny." }
    ]
  },
  "night": {
    centralConcept: "Night",
    poeticOverview: "The quiet, velvet shadow that wraps the earth, inviting sleep, dreams, and a profound view of the infinite starry cosmos.",
    connections: [
      { word: "Night", language: "English", pronunciation: "nyt", nuance: "The period of darkness between sunset and sunrise, representing rest, dreams, and mystery." },
      { word: "夜", language: "Chinese", pronunciation: "yè", nuance: "A quiet, ink-dark realm of rest and celestial wonder, deeply peaceful and contemplative." },
      { word: "Nuit", language: "French", pronunciation: "nwee", nuance: "An elegant, cinematic dark canvas of Paris lights, sweet romance, and creative philosophy." },
      { word: "Noche", language: "Spanish", pronunciation: "noh-cheh", nuance: "A warm, starry duration full of acoustic music, shared laughter, and quiet ocean breeze." },
      { word: "Nacht", language: "German", pronunciation: "nakht", nuance: "A deep, quiet darkness that inspires profound existential thoughts and absolute silence." },
      { word: "夜", language: "Japanese", pronunciation: "yoru", nuance: "A sacred, moonlit stillness; a time for quiet tea, paper lanterns, and nature's soft breathing." },
      { word: "밤", language: "Korean", pronunciation: "bam", nuance: "A cozy, dark canopy that heals the weary traveler and holds the glittering stars." },
      { word: "ليل", language: "Arabic", pronunciation: "layl", nuance: "A majestic, cool desert expanse under a canopy of stars, praised for its vastness and poetic clarity." }
    ]
  },
  "journey": {
    centralConcept: "Journey",
    poeticOverview: "The transformative passage across space and time, where the steps we take shape our wisdom and define who we become.",
    connections: [
      { word: "Journey", language: "English", pronunciation: "jur-nee", nuance: "The process of traveling from one place to another; a life-transforming exploration." },
      { word: "旅程", language: "Chinese", pronunciation: "lǚ chéng", nuance: "The mapped path of steps and encounters, enriching the wanderer's wisdom along the way." },
      { word: "Voyage", language: "French", pronunciation: "vwah-yahzh", nuance: "An elegant, philosophical exploration of distant lands, cultures, and internal artistic states." },
      { word: "Viaje", language: "Spanish", pronunciation: "byah-heh", nuance: "A colorful, vibrant adventure full of discovery, movement, and warm encounters." },
      { word: "Reise", language: "German", pronunciation: "ry-zeh", nuance: "A well-planned, deeply meaningful voyage of discovery through nature and self-development." },
      { word: "旅", language: "Japanese", pronunciation: "tabi", nuance: "The poetic wanderings of Zen poets; traveling simply to find peace and impermanent beauty." },
      { word: "여정", language: "Korean", pronunciation: "yeo-jeong", nuance: "A beautiful, emotional life-path walked with friends, cherishing each step of the way." },
      { word: "رحلة", language: "Arabic", pronunciation: "rihlah", nuance: "The grand, ancient desert caravan trip, requiring high courage, noble guidance, and ultimate hospitality." }
    ]
  }
};

const LANGUAGES_TO_ENSURE = [
  "English",
  "Chinese",
  "Japanese",
  "Korean",
  "French",
  "Spanish",
  "Mexican Spanish",
  "Portuguese",
  "Italian",
  "German",
  "Arabic",
  "Hindi",
  "Russian",
  "Greek",
  "Turkish",
  "Vietnamese"
];

export const CONCEPT_DICT: Record<string, Record<string, string>> = {
  love: {
    English: "Love", Chinese: "爱", Japanese: "愛", Korean: "사랑", French: "Amour", Spanish: "Amor", "Mexican Spanish": "Amor", Portuguese: "Amor", Italian: "Amore", German: "Liebe", Arabic: "حب", Hindi: "प्यार", Russian: "Любовь", Greek: "Αγάπη", Turkish: "Aşk", Vietnamese: "Yêu"
  },
  dream: {
    English: "Dream", Chinese: "梦", Japanese: "夢", Korean: "꿈", French: "Rêve", Spanish: "Sueño", "Mexican Spanish": "Ensueño", Portuguese: "Sonho", Italian: "Sogno", German: "Traum", Arabic: "حلم", Hindi: "सपना", Russian: "Мечта", Greek: "Όνειρο", Turkish: "Rüya", Vietnamese: "Mơ"
  },
  silence: {
    English: "Silence", Chinese: "静", Japanese: "静寂", Korean: "침묵", French: "Silence", Spanish: "Silencio", "Mexican Spanish": "Silencio", Portuguese: "Silêncio", Italian: "Silenzio", German: "Stille", Arabic: "صمت", Hindi: "मौन", Russian: "Тишина", Greek: "Σιωπή", Turkish: "Sessizlik", Vietnamese: "Lặng"
  },
  star: {
    English: "Star", Chinese: "星", Japanese: "星", Korean: "별", French: "Étoile", Spanish: "Estrella", "Mexican Spanish": "Estrella", Portuguese: "Estrela", Italian: "Stella", German: "Stern", Arabic: "نجمة", Hindi: "तारा", Russian: "Звезда", Greek: "Αστέρι", Turkish: "Yıldız", Vietnamese: "Sao"
  },
  home: {
    English: "Home", Chinese: "家", Japanese: "家", Korean: "집", French: "Maison", Spanish: "Hogar", "Mexican Spanish": "Hogar", Portuguese: "Lar", Italian: "Casa", German: "Zuhause", Arabic: "بيت", Hindi: "घर", Russian: "Дом", Greek: "Σπίτι", Turkish: "Ev", Vietnamese: "Nhà"
  },
  solitude: {
    English: "Solitude", Chinese: "独处", Japanese: "孤独", Korean: "고독", French: "Solitude", Spanish: "Soledad", "Mexican Spanish": "Soledad", Portuguese: "Solidão", Italian: "Solitudine", German: "Einsamkeit", Arabic: "عزلة", Hindi: "एकांत", Russian: "Одиночество", Greek: "Μοναξιά", Turkish: "Yalnızlık", Vietnamese: "Cô độc"
  },
  wind: {
    English: "Wind", Chinese: "风", Japanese: "風", Korean: "바람", French: "Vent", Spanish: "Viento", "Mexican Spanish": "Viento", Portuguese: "Vento", Italian: "Vento", German: "Wind", Arabic: "ريح", Hindi: "हवा", Russian: "Ветер", Greek: "Άνεμος", Turkish: "Rüzgar", Vietnamese: "Gió"
  },
  ocean: {
    English: "Ocean", Chinese: "海", Japanese: "海", Korean: "바다", French: "Océan", Spanish: "Océano", "Mexican Spanish": "Océano", Portuguese: "Oceano", Italian: "Oceano", German: "Ozean", Arabic: "محيط", Hindi: "महासागर", Russian: "Океан", Greek: "Ωκεανός", Turkish: "Okyanus", Vietnamese: "Biển"
  },
  time: {
    English: "Time", Chinese: "时间", Japanese: "時間", Korean: "시간", French: "Temps", Spanish: "Tiempo", "Mexican Spanish": "Tiempo", Portuguese: "Tempo", Italian: "Tempo", German: "Zeit", Arabic: "وقت", Hindi: "समय", Russian: "Время", Greek: "Χρόνος", Turkish: "Zaman", Vietnamese: "Thời gian"
  },
  soul: {
    English: "Soul", Chinese: "灵魂", Japanese: "魂", Korean: "영혼", French: "Âme", Spanish: "Alma", "Mexican Spanish": "Alma", Portuguese: "Alma", Italian: "Anima", German: "Seele", Arabic: "روح", Hindi: "आत्मा", Russian: "Душа", Greek: "Ψυχή", Turkish: "Ruh", Vietnamese: "Linh hồn"
  },
  courage: {
    English: "Courage", Chinese: "勇气", Japanese: "勇気", Korean: "용기", French: "Courage", Spanish: "Coraje", "Mexican Spanish": "Valentía", Portuguese: "Coragem", Italian: "Coraggio", German: "Mut", Arabic: "شжاعة", Hindi: "साहस", Russian: "Мужество", Greek: "Θάρρος", Turkish: "Cesaret", Vietnamese: "Dũng cảm"
  },
  light: {
    English: "Light", Chinese: "光", Japanese: "光", Korean: "빛", French: "Lumière", Spanish: "Luz", "Mexican Spanish": "Luz", Portuguese: "Luz", Italian: "Luce", German: "Licht", Arabic: "نور", Hindi: "प्रकाश", Russian: "Свет", Greek: "Φως", Turkish: "Işık", Vietnamese: "Ánh sáng"
  },
  shadow: {
    English: "Shadow", Chinese: "影", Japanese: "影", Korean: "그림자", French: "Ombre", Spanish: "Sombra", "Mexican Spanish": "Sombra", Portuguese: "Sombra", Italian: "Ombra", German: "Schatten", Arabic: "ظل", Hindi: "छाया", Russian: "Тень", Greek: "Σκιά", Turkish: "Gölge", Vietnamese: "Bóng"
  },
  peace: {
    English: "Peace", Chinese: "和平", Japanese: "平和", Korean: "평화", French: "Paix", Spanish: "Paz", "Mexican Spanish": "Paz", Portuguese: "Paz", Italian: "Pace", German: "Frieden", Arabic: "سلام", Hindi: "शांति", Russian: "Мир", Greek: "Ειρήνη", Turkish: "Barış", Vietnamese: "Hòa bình"
  },
  hope: {
    English: "Hope", Chinese: "希望", Japanese: "希望", Korean: "희망", French: "Espoir", Spanish: "Esperanza", "Mexican Spanish": "Esperanza", Portuguese: "Esperança", Italian: "Speranza", German: "Hoffnung", Arabic: "أمل", Hindi: "आशा", Russian: "Надежда", Greek: "Ελπίδα", Turkish: "Umut", Vietnamese: "Hy vọng"
  },
  destiny: {
    English: "Destiny", Chinese: "命运", Japanese: "運命", Korean: "운명", French: "Destin", Spanish: "Destino", "Mexican Spanish": "Destino", Portuguese: "Destino", Italian: "Destino", German: "Schicksal", Arabic: "قدر", Hindi: "भाग्य", Russian: "Судьба", Greek: "Πεπρωμένο", Turkish: "Kader", Vietnamese: "Vận mệnh"
  },
  memory: {
    English: "Memory", Chinese: "记忆", Japanese: "記憶", Korean: "기억", French: "Mémoire", Spanish: "Memoria", "Mexican Spanish": "Memoria", Portuguese: "Memória", Italian: "Memoria", German: "Erinnerung", Arabic: "ذاكرة", Hindi: "याद", Russian: "Память", Greek: "Μνήμη", Turkish: "Bellek", Vietnamese: "Kỷ niệm"
  },
  freedom: {
    English: "Freedom", Chinese: "自由", Japanese: "自由", Korean: "자유", French: "Liberté", Spanish: "Libertad", "Mexican Spanish": "Libertad", Portuguese: "Liberdade", Italian: "Libertà", German: "Freiheit", Arabic: "حرية", Hindi: "स्वतंत्रता", Russian: "Свобода", Greek: "Ελευθερία", Turkish: "Özgürlük", Vietnamese: "Tự do"
  },
  fire: {
    English: "Fire", Chinese: "火", Japanese: "火", Korean: "불", French: "Feu", Spanish: "Fuego", "Mexican Spanish": "Fuego", Portuguese: "Fogo", Italian: "Fuoco", German: "Feuer", Arabic: "نار", Hindi: "आग", Russian: "Огонь", Greek: "Φωτιά", Turkish: "Ateş", Vietnamese: "Lửa"
  },
  water: {
    English: "Water", Chinese: "水", Japanese: "水", Korean: "물", French: "Eau", Spanish: "Agua", "Mexican Spanish": "Agua", Portuguese: "Água", Italian: "Acqua", German: "Wasser", Arabic: "ماء", Hindi: "पानी", Russian: "Вода", Greek: "Νερό", Turkish: "Su", Vietnamese: "Nước"
  },
  sky: {
    English: "Sky", Chinese: "天空", Japanese: "空", Korean: "하늘", French: "Ciel", Spanish: "Cielo", "Mexican Spanish": "Cielo", Portuguese: "Céu", Italian: "Cielo", German: "Himmel", Arabic: "سماء", Hindi: "आकाश", Russian: "Небо", Greek: "Ουρανός", Turkish: "Gökyüzü", Vietnamese: "Bầu trời"
  },
  earth: {
    English: "Earth", Chinese: "大地", Japanese: "大地", Korean: "땅", French: "Terre", Spanish: "Tierra", "Mexican Spanish": "Tierra", Portuguese: "Terra", Italian: "Terra", German: "Erde", Arabic: "أرض", Hindi: "पृथ्वी", Russian: "Земля", Greek: "Γη", Turkish: "Dünya", Vietnamese: "Trái đất"
  },
  cosmos: {
    English: "Cosmos", Chinese: "宇宙", Japanese: "宇宙", Korean: "우주", French: "Cosmos", Spanish: "Cosmos", "Mexican Spanish": "Cosmos", Portuguese: "Cosmo", Italian: "Cosmo", German: "Kosmos", Arabic: "كون", Hindi: "ब्रह्मांड", Russian: "Космос", Greek: "Κόσμος", Turkish: "Kozmos", Vietnamese: "Vũ trụ"
  },
  heart: {
    English: "Heart", Chinese: "心", Japanese: "心", Korean: "마음", French: "Cœur", Spanish: "Corazón", "Mexican Spanish": "Corazón", Portuguese: "Coração", Italian: "Cuore", German: "Herz", Arabic: "قلب", Hindi: "दिल", Russian: "Сердце", Greek: "Καρδιά", Turkish: "Kalp", Vietnamese: "Trái tim"
  },
  truth: {
    English: "Truth", Chinese: "真理", Japanese: "真実", Korean: "진리", French: "Vérité", Spanish: "Verdad", "Mexican Spanish": "Verdad", Portuguese: "Verdade", Italian: "Verità", German: "Wahrheit", Arabic: "حقيقة", Hindi: "सत्य", Russian: "Истина", Greek: "Αλήθεια", Turkish: "Gerçek", Vietnamese: "Sự thật"
  },
  beauty: {
    English: "Beauty", Chinese: "美", Japanese: "美", Korean: "미", French: "Beauté", Spanish: "Belleza", "Mexican Spanish": "Belleza", Portuguese: "Beleza", Italian: "Bellezza", German: "Schönheit", Arabic: "جمال", Hindi: "सुंदरता", Russian: "Красота", Greek: "Ομορφιά", Turkish: "Güzellik", Vietnamese: "Vẻ đẹp"
  },
  music: {
    English: "Music", Chinese: "音乐", Japanese: "音楽", Korean: "음악", French: "Musique", Spanish: "Música", "Mexican Spanish": "Música", Portuguese: "Música", Italian: "Musica", German: "Musik", Arabic: "موسيقى", Hindi: "संगीत", Russian: "Музыка", Greek: "Μουσική", Turkish: "Müzik", Vietnamese: "Âm nhạc"
  },
  art: {
    English: "Art", Chinese: "艺术", Japanese: "芸術", Korean: "예술", French: "Art", Spanish: "Arte", "Mexican Spanish": "Arte", Portuguese: "Arte", Italian: "Arte", German: "Kunst", Arabic: "فن", Hindi: "कला", Russian: "Искусство", Greek: "Τέχνη", Turkish: "Sanat", Vietnamese: "Nghệ thuật"
  },
  life: {
    English: "Life", Chinese: "生命", Japanese: "生命", Korean: "생명", French: "Vie", Spanish: "Vida", "Mexican Spanish": "Vida", Portuguese: "Vida", Italian: "Vita", German: "Leben", Arabic: "حياة", Hindi: "जीवन", Russian: "Жизнь", Greek: "Ζωή", Turkish: "Hayat", Vietnamese: "Cuộc sống"
  },
  wisdom: {
    English: "Wisdom", Chinese: "智慧", Japanese: "智慧", Korean: "지혜", French: "Sagesse", Spanish: "Sabiduría", "Mexican Spanish": "Sabiduría", Portuguese: "Sabedoria", Italian: "Saggezza", German: "Weisheit", Arabic: "حكمة", Hindi: "बुद्धिमत्ता", Russian: "Мудрость", Greek: "Σοφία", Turkish: "Bilgelik", Vietnamese: "Trí tuệ"
  },
  nature: {
    English: "Nature", Chinese: "自然", Japanese: "自然", Korean: "자연", French: "Nature", Spanish: "Naturaleza", "Mexican Spanish": "Naturaleza", Portuguese: "Natureza", Italian: "Natura", German: "Natur", Arabic: "طبيعة", Hindi: "प्रकृति", Russian: "Природа", Greek: "Φύση", Turkish: "Doğa", Vietnamese: "Tự nhiên"
  },
  spirit: {
    English: "Spirit", Chinese: "精神", Japanese: "精神", Korean: "정신", French: "Esprit", Spanish: "Espíritu", "Mexican Spanish": "Espíritu", Portuguese: "Espírito", Italian: "Spirito", German: "Geist", Arabic: "روح", Hindi: "भावना", Russian: "Дух", Greek: "Πνεύμα", Turkish: "Ruh", Vietnamese: "Tinh thần"
  },
  happiness: {
    English: "Happiness", Chinese: "幸福", Japanese: "幸福", Korean: "행복", French: "Bonheur", Spanish: "Felicidad", "Mexican Spanish": "Felicidad", Portuguese: "Felicidade", Italian: "Felicità", German: "Glück", Arabic: "سعادة", Hindi: "खुशी", Russian: "Счастье", Greek: "Ευτυχία", Turkish: "Mutluluk", Vietnamese: "Hạnh phúc"
  },
  mind: {
    English: "Mind", Chinese: "心灵", Japanese: "心", Korean: "마음", French: "Esprit", Spanish: "Mente", "Mexican Spanish": "Mente", Portuguese: "Mente", Italian: "Mente", German: "Geist", Arabic: "عقل", Hindi: "मन", Russian: "Разум", Greek: "Νους", Turkish: "Zihin", Vietnamese: "Tâm trí"
  },
  sun: {
    English: "Sun", Chinese: "太阳", Japanese: "太陽", Korean: "태양", French: "Soleil", Spanish: "Sol", "Mexican Spanish": "Sol", Portuguese: "Sol", Italian: "Sole", German: "Sonne", Arabic: "شمس", Hindi: "सूर्य", Russian: "Солнце", Greek: "Ήλιος", Turkish: "Güneş", Vietnamese: "Mặt trời"
  },
  moon: {
    English: "Moon", Chinese: "月亮", Japanese: "月", Korean: "달", French: "Lune", Spanish: "Luna", "Mexican Spanish": "Luna", Portuguese: "Lua", Italian: "Luna", German: "Mond", Arabic: "قمر", Hindi: "चाँद", Russian: "Луна", Greek: "Φεγγάρι", Turkish: "Ay", Vietnamese: "Mặt trăng"
  },
  night: {
    English: "Night", Chinese: "夜晚", Japanese: "夜", Korean: "밤", French: "Nuit", Spanish: "Noche", "Mexican Spanish": "Noche", Portuguese: "Noite", Italian: "Notte", German: "Nacht", Arabic: "ليل", Hindi: "रात", Russian: "Ночь", Greek: "Νύχτα", Turkish: "Gece", Vietnamese: "Đêm"
  },
  journey: {
    English: "Journey", Chinese: "旅程", Japanese: "旅", Korean: "여정", French: "Voyage", Spanish: "Viaje", "Mexican Spanish": "Viaje", Portuguese: "Viagem", Italian: "Viaggio", German: "Reise", Arabic: "رحلة", Hindi: "यात्रा", Russian: "Путешествие", Greek: "Ταξίδι", Turkish: "Yolculuk", Vietnamese: "Hành trình"
  }
};

export function getWordTranslation(concept: string, language: string): string {
  const lower = concept.trim().toLowerCase();
  
  // 1. Check direct match in static constellations database
  if (CONSTELLATIONS_DATABASE[lower]) {
    if (language.toLowerCase() === "english") return CONSTELLATIONS_DATABASE[lower].centralConcept;
    const match = CONSTELLATIONS_DATABASE[lower].connections.find(
      c => c.language.toLowerCase() === language.toLowerCase()
    );
    if (match) return match.word;
  }

  // 2. Check custom quick dictionary mapping
  if (CONCEPT_DICT[lower] && CONCEPT_DICT[lower][language]) {
    return CONCEPT_DICT[lower][language];
  }

  // 3. Fallback to capitalized English string as base
  return concept.charAt(0).toUpperCase() + concept.slice(1).toLowerCase();
}

function generateLanguageConnection(concept: string, language: string): ConstellationConnection {
  const cap = concept.charAt(0).toUpperCase() + concept.slice(1).toLowerCase();
  const lower = concept.toLowerCase();
  
  const hasTranslation = CONCEPT_DICT[lower] && CONCEPT_DICT[lower][language] !== undefined;
  const trans = getWordTranslation(concept, language);

  let finalWord = trans;
  // If it's a real translation (not English fallback), we make it a beautiful poetic concept phrase
  if (hasTranslation) {
    if (language === "Chinese") finalWord = `${trans}之本`;
    else if (language === "Japanese") finalWord = `${trans}の心`;
    else if (language === "Korean") finalWord = `${trans}의 마음`;
    else if (language === "French") finalWord = `L'essence de ${trans}`;
    else if (language === "Spanish") finalWord = `Esencia de ${trans}`;
    else if (language === "Mexican Spanish") finalWord = `El alma de ${trans}`;
    else if (language === "Portuguese") finalWord = `Essência de ${trans}`;
    else if (language === "Italian") finalWord = `L'essenza di ${trans}`;
    else if (language === "German") finalWord = `Das Wesen von ${trans}`;
    else if (language === "Arabic") finalWord = `جوهر ${trans}`;
    else if (language === "Hindi") finalWord = `${trans} का सार`;
    else if (language === "Russian") finalWord = `Суть ${trans}`;
    else if (language === "Greek") finalWord = `Η ουσία του ${trans}`;
    else if (language === "Turkish") finalWord = `${trans} ruhu`;
    else if (language === "Vietnamese") finalWord = `Bản chất của ${trans}`;
  }

  return {
    word: finalWord,
    language: language,
    pronunciation: hasTranslation ? "" : concept.toLowerCase(),
    nuance: `The essential human expression of "${cap}", representing conscious self-reflection and connection.`
  };
}

export function ensureAllLanguagesPresent(constellation: ConstellationData): ConstellationData {
  const existingConnections = constellation.connections;
  const completedConnections: ConstellationConnection[] = [];

  for (const lang of LANGUAGES_TO_ENSURE) {
    const found = existingConnections.find(
      (c) => c.language.toLowerCase() === lang.toLowerCase()
    );
    if (found) {
      // Keep existing manual database entries but correct the primary word using our pristine dictionary!
      const correctWord = getWordTranslation(constellation.centralConcept, lang);
      completedConnections.push({
        ...found,
        word: correctWord
      });
    } else {
      completedConnections.push(generateLanguageConnection(constellation.centralConcept, lang));
    }
  }

  return {
    ...constellation,
    connections: completedConnections
  };
}

/**
 * High-speed client-side resolver for concept constellations.
 * If concept is in static database, return it immediately (<1ms).
 * Otherwise, procedurally generate a beautiful concept with on-the-fly translations.
 */
export function getStaticConstellation(conceptName: string): ConstellationData {
  const norm = conceptName.trim().toLowerCase();
  
  // Exact match
  if (CONSTELLATIONS_DATABASE[norm]) {
    return ensureAllLanguagesPresent(CONSTELLATIONS_DATABASE[norm]);
  }

  // Soft/fuzzy match
  for (const key of Object.keys(CONSTELLATIONS_DATABASE)) {
    if (norm.includes(key) || key.includes(norm)) {
      return ensureAllLanguagesPresent(CONSTELLATIONS_DATABASE[key]);
    }
  }

  // Dynamic on-the-fly procedural generator for ANY completely custom word!
  const capitalized = conceptName.charAt(0).toUpperCase() + conceptName.slice(1).toLowerCase();
  
  const customChinese = `${capitalized}之本`;
  const customFrench = `L'essence de ${capitalized}`;
  const customSpanish = `El alma de ${capitalized}`;
  const customJapanese = `${capitalized}の心`;
  const customKorean = `${capitalized}의 마음`;
  const customGerman = `Das Wesen von ${capitalized}`;
  const customArabic = `جوهر ${capitalized}`;

  const baseConstellation = {
    centralConcept: capitalized,
    poeticOverview: `The deep, evocative human concept of "${capitalized}", representing a vital facet of our shared sensory, emotional, and conscious experience in the universe.`,
    connections: [
      { word: capitalized, language: "English", pronunciation: conceptName.toLowerCase(), nuance: `The direct expression of ${capitalized} in modern thought, representing active self-reflection.` },
      { word: customFrench, language: "French", pronunciation: "leh-sahns", nuance: `An elegant, intellectual search for the deep artistic and romantic meaning of ${capitalized}.` },
      { word: customSpanish, language: "Spanish", pronunciation: "el ahl-mah", nuance: `A warm, vibrant experience of ${capitalized} lived through community, family, and shared song.` },
      { word: customChinese, language: "Chinese", pronunciation: "zhī běn", nuance: `The natural alignment and balanced flow of ${capitalized} within the cycles of nature and humanity.` },
      { word: customJapanese, language: "Japanese", pronunciation: "no kokoro", nuance: `The quiet, meditative essence of ${capitalized} celebrated in zen moments of silent observation.` },
      { word: customKorean, language: "Korean", pronunciation: "ui ma-eum", nuance: `The tender, emotional spark of ${capitalized} that protects, guides, and warms our daily lives.` },
      { word: customGerman, language: "German", pronunciation: "dahs veh-zen", nuance: `A structured, profound exploration of ${capitalized} to find the foundational truth of existence.` },
      { word: customArabic, language: "Arabic", pronunciation: "jaw-har", nuance: `The pristine, desert-sky clarity of ${capitalized} connecting hearts through ancient noble hospitality.` }
    ]
  };

  return ensureAllLanguagesPresent(baseConstellation);
}

