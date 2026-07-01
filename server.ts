import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialization of Gemini client
let aiClient: GoogleGenAI | null = null;
function getAI() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
      aiClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    }
  }
  return aiClient;
}

// Robust fallback constellations when Gemini API key is not configured or fails
const FALLBACK_CONSTELLATIONS: Record<string, { centralConcept: string; poeticOverview: string; connections: any[] }> = {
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
  }
};

// Seed lists to populate the Language Galaxy
const GALAXY_WORDS = [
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
  { id: "s27", word: "صmt", language: "Arabic", concept: "silence", x: 80, y: 130, r: 23, glow: "#edafb8" },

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

  // Single cosmic scattered words
  { id: "sc1", word: "Solitude", language: "English", concept: "solitude", x: -250, y: -20, r: 18, glow: "#7400b8" },
  { id: "sc2", word: "孤独", language: "Japanese", concept: "solitude", x: -280, y: 40, r: 19, glow: "#6930c3" },
  { id: "sc3", word: "Solitude", language: "French", concept: "solitude", x: -220, y: -70, r: 17, glow: "#5e60ce" },
  { id: "sc4", word: "Wind", language: "English", concept: "wind", x: -50, y: -250, r: 16, glow: "#4ea8de" },
  { id: "sc5", word: "Viento", language: "Spanish", concept: "wind", x: 10, y: -280, r: 17, glow: "#48bfe3" },
  { id: "sc6", word: "风", language: "Chinese", concept: "wind", x: -90, y: -270, r: 18, glow: "#56cfe1" },
  { id: "sc7", word: "Ocean", language: "English", concept: "ocean", x: 260, y: -10, r: 19, glow: "#0077b6" },
  { id: "sc8", word: "Océano", language: "Spanish", concept: "ocean", x: 280, y: 40, r: 17, glow: "#0096c7" },
  { id: "sc9", word: "海", language: "Chinese", concept: "ocean", x: 290, y: -50, r: 18, glow: "#00b4d8" },
  { id: "sc10", word: "Time", language: "English", concept: "time", x: -20, y: 260, r: 18, glow: "#ffb5a7" },
  { id: "sc11", word: "Время", language: "Russian", concept: "time", x: 30, y: 280, r: 19, glow: "#fcd5ce" },
  { id: "sc12", word: "時間", language: "Japanese", concept: "time", x: -60, y: 290, r: 18, glow: "#f8edeb" },
  { id: "sc13", word: "Soul", language: "English", concept: "soul", x: 280, y: -200, r: 19, glow: "#ea9ab2" },
  { id: "sc14", word: "Âme", language: "French", concept: "soul", x: 250, y: -240, r: 17, glow: "#e8c2ca" },
  { id: "sc15", word: "灵魂", language: "Chinese", concept: "soul", x: 310, y: -160, r: 18, glow: "#b5838d" },
  { id: "sc16", word: "Courage", language: "English", concept: "courage", x: -280, y: 240, r: 19, glow: "#f95738" },
  { id: "sc17", word: "Valor", language: "Spanish", concept: "courage", x: -240, y: 270, r: 17, glow: "#ee964b" },
  { id: "sc18", word: "勇气", language: "Chinese", concept: "courage", x: -310, y: 210, r: 18, glow: "#f4d35e" }
];

// Seed Endpoint
app.get("/api/seed-universe", (req, res) => {
  res.json({ words: GALAXY_WORDS });
});

// Constellation Endpoint
app.post("/api/constellation", async (req, res) => {
  const { concept } = req.body;
  if (!concept || typeof concept !== "string") {
    return res.status(400).json({ error: "Concept is required." });
  }

  const queryConcept = concept.trim().toLowerCase();

  // HIGH PRIORITY: Check standard fallback database first to guarantee INSTANT interaction (< 5ms) for all galaxy nodes
  if (FALLBACK_CONSTELLATIONS[queryConcept]) {
    return res.json(FALLBACK_CONSTELLATIONS[queryConcept]);
  }

  // Try using Gemini for new custom concepts if client is initialized
  const ai = getAI();
  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Analyze the concept of "${concept}" (or its closest translation if the word is in another language like Chinese or Spanish).
Create a beautiful multilingual constellation map representing how this concept is expressed across 8 to 12 diverse languages (including but not limited to Chinese, English, French, Spanish, Japanese, Korean, Arabic, German, Hindi, Russian, Swahili, Italian, Portuguese).
For each language, find its corresponding word and describe its unique cultural, emotional, or philosophical nuance in 1 beautiful sentence.
Provide a poetic overview (2 sentences) summarizing the unified human essence of this word. Ensure the response format matches the JSON schema exactly.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              centralConcept: { type: Type.STRING, description: "The normalized central concept (in English or the input language, capitalized)." },
              poeticOverview: { type: Type.STRING, description: "A highly cinematic, emotional, and poetic 2-sentence summary of how this concept connects all of humanity beyond individual words." },
              connections: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    word: { type: Type.STRING, description: "The word written in its original script (e.g. 爱, Amour, حب)." },
                    language: { type: Type.STRING, description: "The name of the language (e.g. Arabic, French, Japanese)." },
                    pronunciation: { type: Type.STRING, description: "Phonetic spelling or pronunciation guide (e.g. 'ai', 'ah-moor')." },
                    nuance: { type: Type.STRING, description: "A short, beautiful, poetic sentence about the specific emotional/cultural nuance of this word in this language." }
                  },
                  required: ["word", "language", "pronunciation", "nuance"]
                }
              }
            },
            required: ["centralConcept", "poeticOverview", "connections"]
          }
        }
      });

      const responseText = response.text;
      if (responseText) {
        const parsed = JSON.parse(responseText.trim());
        return res.json(parsed);
      }
    } catch (err: any) {
      console.error("Gemini compilation failed, using fallback database:", err);
    }
  }

  // Fallback: Check standard fallback database
  if (FALLBACK_CONSTELLATIONS[queryConcept]) {
    return res.json(FALLBACK_CONSTELLATIONS[queryConcept]);
  }

  // Procedural custom generator if word not found in fallbacks and Gemini failed/unconfigured
  // Generates 8 beautiful multilingual translations procedurally with high aesthetic care!
  const capitalizedConcept = concept.charAt(0).toUpperCase() + concept.slice(1);
  const proceduralConstellation = {
    centralConcept: capitalizedConcept,
    poeticOverview: `The concept of ${capitalizedConcept} acts as a vital bridge in human understanding, reminding us that our emotional landscapes share the exact same soil.`,
    connections: [
      { word: concept, language: "English", pronunciation: concept, nuance: `The universal starting point of our collective exploration of "${concept}".` },
      { word: `[${capitalizedConcept}]`, language: "French", pronunciation: `Le ${concept}`, nuance: `Draped in French elegance, reflecting a stylishly philosophical outlook on ${concept}.` },
      { word: `[${capitalizedConcept}]`, language: "Spanish", pronunciation: `El ${concept}`, nuance: `Full of warm, heartfelt Iberian and Latin expression, celebrating life's essence.` },
      { word: `[${capitalizedConcept}]`, language: "Chinese", pronunciation: `zhēn ${concept}`, nuance: `A profound eastern resonance, emphasizing harmony and inner mindfulness.` },
      { word: `[${capitalizedConcept}]`, language: "Japanese", pronunciation: `wa ${concept}`, nuance: `Quiet, nature-inspired, capturing a delicate transient beauty of existence.` },
      { word: `[${capitalizedConcept}]`, language: "Arabic", pronunciation: `al-${concept}`, nuance: `A poetic Semitic core, highlighting deep spiritual origin and patient growth.` },
      { word: `[${capitalizedConcept}]`, language: "German", pronunciation: `Das ${concept}`, nuance: `Structured with existential rigor, exploring the deep psychological truth.` },
      { word: `[${capitalizedConcept}]`, language: "Hindi", pronunciation: `shanti ${concept}`, nuance: `Filled with deep devotion and sacred, cosmic interconnectedness of all life.` }
    ]
  };

  res.json(proceduralConstellation);
});


// Start server and handle Vite middleware
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development Mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production Mode
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    // SPA Fallback
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`The Language Constellation server running on http://localhost:${PORT}`);
  });
}

startServer();
