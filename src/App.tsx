import React, { useEffect, useRef, useState } from "react";
import { Sparkles, ZoomIn, ZoomOut, RotateCcw, Search, Globe, ChevronRight, Volume2, HelpCircle, Activity, Info, X, Brain } from "lucide-react";
import { GALAXY_WORDS, CONSTELLATIONS_DATABASE, getStaticConstellation, getWordTranslation } from "./data";


const AVAILABLE_LANGUAGES = [
  { code: "English", label: "English / 英文", abbrev: "EN" },
  { code: "Chinese", label: "Chinese / 中文", abbrev: "ZH" },
  { code: "Japanese", label: "Japanese / 日本語", abbrev: "JA" },
  { code: "Korean", label: "Korean / 한국어", abbrev: "KO" },
  { code: "French", label: "French / Français", abbrev: "FR" },
  { code: "Spanish", label: "Spanish / Español", abbrev: "ES" },
  { code: "Mexican Spanish", label: "Mexican Spanish / Español (Mex)", abbrev: "MX" },
  { code: "Portuguese", label: "Portuguese / Português", abbrev: "PT" },
  { code: "Italian", label: "Italian / Italiano", abbrev: "IT" },
  { code: "German", label: "German / Deutsch", abbrev: "DE" },
  { code: "Arabic", label: "Arabic / العربية", abbrev: "AR" },
  { code: "Hindi", label: "Hindi / हिन्दी", abbrev: "HI" },
  { code: "Russian", label: "Russian / Русский", abbrev: "RU" },
  { code: "Greek", label: "Greek / Ελληνικά", abbrev: "EL" },
  { code: "Turkish", label: "Turkish / Türkçe", abbrev: "TR" },
  { code: "Vietnamese", label: "Vietnamese / Tiếng Việt", abbrev: "VI" }
];


interface WordNode {
  id: string;
  word: string;
  language: string;
  concept: string;
  x: number;
  y: number;
  r: number;
  glow: string;
  opacity: number;
  currentX?: number; // animated positions
  currentY?: number;
  pulsePhase: number;
  isActivated?: boolean;
}

interface StardustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  glow: string;
  angle: number;
  distance: number;
  speed: number;
}

interface ConstellationConnection {
  word: string;
  language: string;
  pronunciation: string;
  nuance: string;
}

interface ConstellationData {
  centralConcept: string;
  poeticOverview: string;
  connections: ConstellationConnection[];
}

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Experience States
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [showHelp, setShowHelp] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<"galaxy" | "constellation" | "collective">("galaxy");
  
  // Navigation & Zoom States
  const [zoom, setZoom] = useState<number>(0.9);
  const [panX, setPanX] = useState<number>(0);
  const [panY, setPanY] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [mouseDownPos, setMouseDownPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [hoveredNode, setHoveredNode] = useState<WordNode | null>(null);
  
  // Constellation Semantic States
  const [activeConcept, setActiveConcept] = useState<string>("Love");
  const [centerLanguage, setCenterLanguage] = useState<string>("English");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [constellation, setConstellation] = useState<ConstellationData | null>(null);
  const [systemLogs, setSystemLogs] = useState<string>("NEURAL CORE ONLINE // STANDBY");

  const getCentralWord = () => {
    if (!constellation) return activeConcept;
    if (centerLanguage.toLowerCase() === "english") {
      return constellation.centralConcept;
    }
    const matched = constellation.connections.find(
      (conn) => conn.language.toLowerCase() === centerLanguage.toLowerCase()
    );
    return matched ? matched.word : constellation.centralConcept;
  };

  // Memory Mode state (defaulting to true as requested by user to show off memory features)
  const [isMemoryMode, setIsMemoryMode] = useState<boolean>(() => {
    return localStorage.getItem("semantix_memory_mode") !== "false";
  });

  const [memoryConcepts, setMemoryConcepts] = useState<string[]>(() => {
    const saved = localStorage.getItem("semantix_memory_concepts");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      } catch (e) {
        console.error("Failed to parse memory concepts:", e);
      }
    }
    return ["love", "dream", "silence", "star", "home"];
  });

  // Helper to generate a stable pseudo-random offset based on a string for stable rendering
  const getStableOffset = (str: string, index: number) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    const seed1 = Math.abs(Math.sin(hash + index)) % 1;
    const seed2 = Math.abs(Math.cos(hash + index * 1.5)) % 1;
    return { seed1, seed2 };
  };

  const buildAllNodes = (
    activeConceptName: string, 
    activeConstellationData: ConstellationData | null,
    currentMemoryConcepts: string[],
    isMemory: boolean
  ) => {
    const baseNodes: WordNode[] = [];
    const glowColors = ["#ff5e7e", "#4cc9f0", "#72efdd", "#ffd166", "#fb8500", "#b388ff", "#ffd166", "#48cae4"];
    
    // We want to map each of the original concepts in GALAXY_WORDS to the remembered memory concepts
    const defaultConcepts = ["love", "dream", "silence", "star", "home", "solitude", "wind", "ocean", "time", "soul", "courage"];
    
    GALAXY_WORDS.forEach((w) => {
      const defaultConceptLower = w.concept.toLowerCase();
      const conceptIndex = defaultConcepts.indexOf(defaultConceptLower);
      
      let finalConcept = defaultConceptLower;
      if (isMemory && conceptIndex !== -1 && conceptIndex < currentMemoryConcepts.length) {
        finalConcept = currentMemoryConcepts[conceptIndex].toLowerCase();
      }
      
      // Determine the correct word translation based on our new getWordTranslation helper
      const translatedWord = getWordTranslation(finalConcept, w.language);
      const isActivated = finalConcept === activeConceptName.toLowerCase();
      
      baseNodes.push({
        id: `gal-${w.id}`,
        word: translatedWord,
        language: w.language,
        concept: finalConcept,
        x: w.x,
        y: w.y,
        r: w.r,
        glow: w.glow,
        opacity: isActivated ? 0.95 : 0.6,
        pulsePhase: w.id.charCodeAt(0) + Math.random(),
        isActivated: isActivated
      });
    });

    // 2. Add any active concept connections that are not already present in GALAXY_WORDS as active nodes in a beautiful circle/ring around the center
    if (activeConstellationData) {
      activeConstellationData.connections.forEach((conn, index) => {
        // Check if there is already an activated node for this language in baseNodes
        const exists = baseNodes.find(n => n.isActivated && n.language.toLowerCase() === conn.language.toLowerCase());
        if (!exists) {
          const angle = (index / activeConstellationData.connections.length) * Math.PI * 2;
          const radius = 140 + (index % 2 === 0 ? 0 : 25);
          baseNodes.push({
            id: `active-${activeConstellationData.centralConcept}-${conn.language}-${index}`,
            word: conn.word,
            language: conn.language,
            concept: activeConceptName.toLowerCase(),
            x: Math.cos(angle) * radius,
            y: Math.sin(angle) * radius,
            r: 21 + (index % 3) * 3,
            glow: glowColors[index % glowColors.length],
            opacity: 0.95,
            pulsePhase: Math.random() * Math.PI * 2,
            isActivated: true
          });
        } else {
          exists.opacity = 0.95;
          exists.isActivated = true;
          // Synchronize the connection word
          exists.word = conn.word;
        }
      });
    }

    return baseNodes;
  };

  const mergeNodes = (prev: WordNode[], next: WordNode[]) => {
    return next.map(n => {
      const match = prev.find(p => p.id === n.id || (p.word === n.word && p.language === n.language && p.concept === n.concept));
      if (match) {
        return {
          ...n,
          currentX: match.currentX !== undefined ? match.currentX : n.x,
          currentY: match.currentY !== undefined ? match.currentY : n.y,
          opacity: match.opacity !== undefined ? match.opacity : n.opacity
        };
      }
      return n;
    });
  };

  // Local collection of nodes inside the galaxy simulation
  const [nodes, setNodes] = useState<WordNode[]>([]);
  const stardustRef = useRef<StardustParticle[]>([]);
  
  // Active count for HUD
  const [activeNodeCount, setActiveNodeCount] = useState<number>(14209);
  const [dimensionSeq, setDimensionSeq] = useState<string>("3.92.11");

  // Keep ref of variables for frame animation loop to prevent stale React states
  const animStatesRef = useRef({
    zoom: 0.9,
    panX: 0,
    panY: 0,
    hoveredNodeId: "" as string | null,
    viewMode: "galaxy" as "galaxy" | "constellation" | "collective",
    collectiveTransitionProgress: 0, // 0 = galaxy, 1 = collective silhouette
    mouseX: 0,
    mouseY: 0,
    time: 0,
    selectedNodeId: "" as string | null
  });

  // Track dynamic dimensions
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });

  // Update animated references
  useEffect(() => {
    animStatesRef.current.zoom = zoom;
    animStatesRef.current.panX = panX;
    animStatesRef.current.panY = panY;
    animStatesRef.current.viewMode = viewMode;
    animStatesRef.current.hoveredNodeId = hoveredNode?.id || null;
  }, [zoom, panX, panY, viewMode, hoveredNode]);

  // Seed initial stardust particles (Refik Anadol style volumetric space)
  useEffect(() => {
    const particles: StardustParticle[] = [];
    // 500 volumetric stardust particles
    for (let i = 0; i < 550; i++) {
      const angle = Math.random() * Math.PI * 2;
      const distance = 40 + Math.random() * 450;
      const glowColors = ["#4cc9f0", "#48cae4", "#ff5e7e", "#ff85a1", "#72efdd", "#b388ff", "#ffe5ec", "#fb8500"];
      particles.push({
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        r: Math.random() * 1.8 + 0.3,
        alpha: Math.random() * 0.6 + 0.15,
        glow: glowColors[Math.floor(Math.random() * glowColors.length)],
        angle,
        distance,
        speed: 0.0003 + Math.random() * 0.0008
      });
    }
    stardustRef.current = particles;

    // Generate random dimension sequences occasionally
    const interval = setInterval(() => {
      const parts = [
        Math.floor(Math.random() * 10),
        Math.floor(Math.random() * 100),
        Math.floor(Math.random() * 50)
      ];
      setDimensionSeq(`${parts[0]}.${parts[1]}.${parts[2]}`);
      setActiveNodeCount(prev => prev + Math.floor(Math.random() * 11) - 4);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  // Reactive Effect 1: Automatically add active concept to the list of explored memory concepts
  useEffect(() => {
    if (!activeConcept) return;
    const cleaned = activeConcept.trim().toLowerCase();
    setMemoryConcepts(prev => {
      const filtered = prev.filter(c => c.toLowerCase() !== cleaned);
      const updated = [cleaned, ...filtered].slice(0, 6);
      localStorage.setItem("semantix_memory_concepts", JSON.stringify(updated));
      return updated;
    });
  }, [activeConcept]);

  // Reactive Effect 2: Synchronize and generate the final layout of nodes (both active ring and background sectors)
  useEffect(() => {
    const rawConcepts = isMemoryMode ? memoryConcepts : ["love", "dream", "silence", "star", "home"];
    const generatedNodes = buildAllNodes(activeConcept, constellation, rawConcepts, isMemoryMode);
    
    setNodes(prev => mergeNodes(prev, generatedNodes));
    setSystemLogs(isMemoryMode ? "NEURAL MEMORY GRAPH UPDATED // RE-MAPPED" : "STANDARD HORIZON RESTORED");
  }, [activeConcept, constellation, memoryConcepts, isMemoryMode]);

  // Handle active concept transitions & construct full beautiful AI constellation instantly
  const loadConstellation = (conceptName: string) => {
    setIsLoading(true);
    setSystemLogs(`INITIATING SEMANTIC TUNING FOR "${conceptName.toUpperCase()}"...`);
    
    try {
      // Resolve statically & procedurally with 0ms network latency
      const data: ConstellationData = getStaticConstellation(conceptName);
      
      setConstellation(data);
      setActiveConcept(data.centralConcept);
      setSystemLogs(`NEURAL STABILIZATION COMPLETE // CONCEPT: ${data.centralConcept.toUpperCase()}`);

      // Gently snap camera viewpoint back towards center to witness the majestic constellation structure
      setPanX(0);
      setPanY(0);
      setZoom(1.0);
      setViewMode("constellation");
    } catch (err) {
      console.error(err);
      setSystemLogs("CONNECTION FAILED // PROCEDURAL SCAN ACTIVE");
    } finally {
      setIsLoading(false);
    }
  };


  // Run on startup to populate initial state with "Love"
  useEffect(() => {
    loadConstellation("Love");
  }, []);

  // Handle Canvas sizing and ResizeObserver for true responsiveness
  useEffect(() => {
    if (!containerRef.current || !canvasRef.current) return;

    const updateSize = () => {
      const width = containerRef.current?.clientWidth || 800;
      const height = containerRef.current?.clientHeight || 600;
      setDimensions({ width, height });
      
      if (canvasRef.current) {
        canvasRef.current.width = width;
        canvasRef.current.height = height;
      }
    };

    updateSize();
    const observer = new ResizeObserver(() => updateSize());
    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, []);

  // Interactive mouse/touch tracking
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - panX, y: e.clientY - panY });
    setMouseDownPos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (rect) {
      const canvasX = e.clientX - rect.left;
      const canvasY = e.clientY - rect.top;
      
      // Map screen coordinates back to universe space
      const cx = dimensions.width / 2;
      const cy = dimensions.height / 2;
      animStatesRef.current.mouseX = (canvasX - cx - panX) / zoom;
      animStatesRef.current.mouseY = (canvasY - cy - panY) / zoom;
    }

    if (!isDragging) {
      // Check for node hovering
      const universeMouseX = animStatesRef.current.mouseX;
      const universeMouseY = animStatesRef.current.mouseY;

      let found: WordNode | null = null;
      for (const node of nodes) {
        const dx = (node.currentX || node.x) - universeMouseX;
        const dy = (node.currentY || node.y) - universeMouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 38) { // hover threshold
          found = node;
          break;
        }
      }
      setHoveredNode(found);
      return;
    }

    setPanX(e.clientX - dragStart.x);
    setPanY(e.clientY - dragStart.y);
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    setIsDragging(false);
    
    // Calculate movement distance to detect true clicks
    const dx = e.clientX - mouseDownPos.x;
    const dy = e.clientY - mouseDownPos.y;
    const clickDist = Math.sqrt(dx * dx + dy * dy);
    
    if (clickDist < 5) {
      // It is a click! Check if a node is clicked
      const universeMouseX = animStatesRef.current.mouseX;
      const universeMouseY = animStatesRef.current.mouseY;
      
      let clickedNode: WordNode | null = null;
      for (const node of nodes) {
        const ndx = (node.currentX || node.x) - universeMouseX;
        const ndy = (node.currentY || node.y) - universeMouseY;
        const dist = Math.sqrt(ndx * ndx + ndy * ndy);
        if (dist < 38) { // Match hover threshold
          clickedNode = node;
          break;
        }
      }
      
      if (clickedNode) {
        handleSpeakWord(clickedNode.word, clickedNode.language);
        loadConstellation(clickedNode.concept);
      }
    }
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const zoomFactor = 1.08;
    let nextZoom = zoom;
    if (e.deltaY < 0) {
      nextZoom = Math.min(zoom * zoomFactor, 3.5);
    } else {
      nextZoom = Math.max(zoom / zoomFactor, 0.15);
    }
    setZoom(nextZoom);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    loadConstellation(searchQuery.trim());
    setSearchQuery("");
  };

  // Speech helper
  const handleSpeakWord = (word: string, lang: string) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(word);
    
    // Attempt to match language code for native audio experience
    const langLower = lang.toLowerCase();
    if (langLower.includes("chinese")) utterance.lang = "zh-CN";
    else if (langLower.includes("japanese")) utterance.lang = "ja-JP";
    else if (langLower.includes("korean")) utterance.lang = "ko-KR";
    else if (langLower.includes("french")) utterance.lang = "fr-FR";
    else if (langLower.includes("spanish")) utterance.lang = "es-ES";
    else if (langLower.includes("arabic")) utterance.lang = "ar-SA";
    else if (langLower.includes("german")) utterance.lang = "de-DE";
    else if (langLower.includes("hindi")) utterance.lang = "hi-IN";
    else utterance.lang = "en-US";

    utterance.rate = 0.85; // immersive, slow speed
    window.speechSynthesis.speak(utterance);
    setSystemLogs(`VIBRATIONAL RESONANCE AUDIO ACTIVE // WORD: "${word}" (${lang.toUpperCase()})`);
  };

  // Main Canvas Rendering Loop
  useEffect(() => {
    let animationFrameId: number;
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;

    const render = () => {
      animStatesRef.current.time += 0.012;
      const { time, zoom: currentZoom, panX: currentPanX, panY: currentPanY, viewMode: currentViewMode } = animStatesRef.current;
      const cx = dimensions.width / 2;
      const cy = dimensions.height / 2;

      // Update transition metrics
      if (currentViewMode === "collective") {
        if (animStatesRef.current.collectiveTransitionProgress < 1) {
          animStatesRef.current.collectiveTransitionProgress += 0.02; // slide smoothly
        }
      } else {
        if (animStatesRef.current.collectiveTransitionProgress > 0) {
          animStatesRef.current.collectiveTransitionProgress -= 0.025;
        }
      }
      const transition = animStatesRef.current.collectiveTransitionProgress;

      // Clear with extreme dark canvas
      ctx.fillStyle = "#030303";
      ctx.fillRect(0, 0, dimensions.width, dimensions.height);

      // Draw subtle radial glow matching the layout
      const radialGlow = ctx.createRadialGradient(cx, cy, 50, cx, cy, dimensions.width * 0.7);
      radialGlow.addColorStop(0, "rgba(22, 22, 38, 0.4)");
      radialGlow.addColorStop(0.5, "rgba(10, 10, 15, 0.2)");
      radialGlow.addColorStop(1, "rgba(2, 2, 3, 1)");
      ctx.fillStyle = radialGlow;
      ctx.fillRect(0, 0, dimensions.width, dimensions.height);

      // Save transformations for zoom and panning
      ctx.save();
      ctx.translate(cx + currentPanX, cy + currentPanY);
      ctx.scale(currentZoom, currentZoom);

      // Draw stardust particles (volumetric background layers)
      stardustRef.current.forEach((p, idx) => {
        // Slow rotation around core axis
        p.angle += p.speed;
        
        let targetX = Math.cos(p.angle) * p.distance;
        let targetY = Math.sin(p.angle) * p.distance;

        // Silhouette coordinates for "Collective Intelligence" mode
        // Constructs a breathtaking human head / brain silhouette from millions of stars!
        if (transition > 0) {
          // Math-modeled human silhouette + pulsing brain hemispheres
          const lobeId = idx % 3;
          let sX = 0;
          let sY = 0;

          if (lobeId === 0) {
            // Brain Left Hemisphere
            const t = (idx / 180) * Math.PI * 2;
            sX = -60 + Math.cos(t) * 45 + Math.sin(t * 3) * 10;
            sY = -40 + Math.sin(t) * 55 + Math.cos(t * 2) * 5;
          } else if (lobeId === 1) {
            // Brain Right Hemisphere
            const t = (idx / 180) * Math.PI * 2;
            sX = 60 + Math.cos(t) * 45 + Math.sin(t * 3) * 10;
            sY = -40 + Math.sin(t) * 55 + Math.cos(t * 2) * 5;
          } else {
            // Human Profile Spine & Connection nodes
            const t = (idx / 180) * Math.PI;
            // standard head profile mathematical curve
            sX = Math.sin(t) * 120 + Math.cos(t * 6) * 12;
            sY = (t / Math.PI) * 260 - 130 + Math.sin(t * 2) * 15;
          }

          // Slow rotation of collective form
          const rotationAngle = time * 0.15;
          const rx = sX * Math.cos(rotationAngle) - sY * Math.sin(rotationAngle);
          const ry = sX * Math.sin(rotationAngle) + sY * Math.cos(rotationAngle);

          // Interpolate positions based on active mode progress
          targetX = targetX * (1 - transition) + rx * transition;
          targetY = targetY * (1 - transition) + ry * transition;
        }

        // Apply velocities & smooth movement
        let finalX = p.x + (targetX - p.x) * 0.08;
        let finalY = p.y + (targetY - p.y) * 0.08;

        // Interactive mouse influence: particles react gently when cursor moves near
        const dx = animStatesRef.current.mouseX - finalX;
        const dy = animStatesRef.current.mouseY - finalY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120 && transition < 0.5) {
          const force = (1 - dist / 120) * 15; // gentle repulsion
          finalX -= (dx / dist) * force;
          finalY -= (dy / dist) * force;
        }

        p.x = finalX;
        p.y = finalY;

        // Draw stardust particle with delicate glow
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * (1 + 0.3 * Math.sin(time * 3 + idx)), 0, Math.PI * 2);
        
        // Dynamic opacity pulsing
        const opacity = p.alpha * (0.6 + 0.4 * Math.sin(time * 2 + idx));
        ctx.fillStyle = transition > 0.6 ? `rgba(255, 255, 255, ${opacity * 0.85})` : `rgba(255, 255, 255, ${opacity * 0.4})`;
        ctx.fill();

        // Subtle electric connections for collective mode
        if (transition > 0.8 && idx % 35 === 0 && idx < stardustRef.current.length - 1) {
          const nextP = stardustRef.current[idx + 1];
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(nextP.x, nextP.y);
          ctx.strokeStyle = `rgba(255, 255, 255, ${0.1 * transition})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      });

      // Update and Draw floating Language Words
      nodes.forEach((node) => {
        // Handle positions
        if (node.currentX === undefined) node.currentX = node.x;
        if (node.currentY === undefined) node.currentY = node.y;

        // Apply smooth gravitational drift
        const phase = time + node.pulsePhase;
        const driftX = Math.sin(phase) * 6;
        const driftY = Math.cos(phase * 0.8) * 6;

        let targetPosX = node.x + driftX;
        let targetPosY = node.y + driftY;

        // If in "collective" Mode, pull all words together into a central glowing vortex of light particles
        if (transition > 0) {
          // Collapse towards central vortex
          const vortexAngle = time * 0.8 + node.pulsePhase;
          const vortexRadius = 30 + 40 * (1 - transition);
          const vx = Math.cos(vortexAngle) * vortexRadius;
          const vy = Math.sin(vortexAngle) * vortexRadius;
          
          targetPosX = targetPosX * (1 - transition) + vx * transition;
          targetPosY = targetPosY * (1 - transition) + vy * transition;
        }

        node.currentX += (targetPosX - node.currentX) * 0.22;
        node.currentY += (targetPosY - node.currentY) * 0.22;

        // Determine dynamic opacity based on focus/activation states
        let targetOpacity = 0.3;
        if (currentViewMode === "constellation") {
          targetOpacity = node.isActivated ? 0.95 : 0.12;
        } else if (currentViewMode === "collective") {
          targetOpacity = 0.04; // dissolve words in collective intelligence mode
        } else {
          // Galaxy view
          targetOpacity = 0.7;
        }

        // Boost opacity for hover node
        if (hoveredNode && hoveredNode.id === node.id) {
          targetOpacity = 1.0;
        }

        node.opacity += (targetOpacity - node.opacity) * 0.22;

        if (node.opacity < 0.01) return;

        ctx.save();
        ctx.globalAlpha = node.opacity;

        // Draw glowing halos for activated nodes
        if (node.isActivated && currentViewMode === "constellation") {
          const haloSize = node.r * 1.8 + Math.sin(time * 4) * 4;
          const grad = ctx.createRadialGradient(node.currentX, node.currentY, 1, node.currentX, node.currentY, haloSize);
          grad.addColorStop(0, `${node.glow}2d`);
          grad.addColorStop(0.5, `${node.glow}0b`);
          grad.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(node.currentX, node.currentY, haloSize, 0, Math.PI * 2);
          ctx.fill();

          // Connect activated nodes to the literal central galaxy axis
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(node.currentX, node.currentY);
          ctx.strokeStyle = `rgba(255, 255, 255, ${0.12 * node.opacity})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();

          // Draw small moving energy particles along the active paths!
          const travelPhase = (time * 0.2 + parseFloat(node.id.replace(/\D/g, "")) * 0.001) % 1.0;
          const px = node.currentX * travelPhase;
          const py = node.currentY * travelPhase;
          ctx.beginPath();
          ctx.arc(px, py, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = "#ffffff";
          ctx.shadowBlur = 10;
          ctx.shadowColor = "#ffffff";
          ctx.fill();
          ctx.shadowBlur = 0; // reset
        }

        // Highlight hovered node specifically
        const isHovered = hoveredNode && hoveredNode.id === node.id;
        
        // Draw the text (Word)
        ctx.fillStyle = isHovered ? "#ffffff" : "#e5e7eb";
        ctx.font = isHovered 
          ? `300 24px var(--font-display)` 
          : node.isActivated 
            ? `300 21px var(--font-display)` 
            : `300 16px var(--font-sans)`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(node.word, node.currentX, node.currentY);

        // Draw subtext (language name) in secondary color
        if (isHovered || (node.isActivated && currentViewMode === "constellation")) {
          ctx.fillStyle = isHovered ? node.glow : "rgba(255, 255, 255, 0.4)";
          ctx.font = `400 9px var(--font-mono)`;
          ctx.fillText(node.language.toUpperCase(), node.currentX, node.currentY + (isHovered ? 20 : 16));
        }

        // Draw micro node point
        ctx.beginPath();
        ctx.arc(node.currentX, node.currentY, isHovered ? 3.5 : 1.5, 0, Math.PI * 2);
        ctx.fillStyle = isHovered ? "#ffffff" : node.isActivated ? node.glow : "rgba(255, 255, 255, 0.3)";
        ctx.fill();

        ctx.restore();
      });

      // Draw beautiful central gravitational vortex indicator if in constellation focus
      if (currentViewMode === "constellation" && transition < 0.2) {
        ctx.save();
        ctx.globalAlpha = 1.0 - transition;
        
        // Rotating coordinate ring
        ctx.beginPath();
        ctx.arc(0, 0, 80 + Math.sin(time) * 3, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
        ctx.lineWidth = 1;
        ctx.setLineDash([5, 12]);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, 0, 110, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
        ctx.lineWidth = 0.5;
        ctx.stroke();

        // Core central concept name
        const centralWord = getCentralWord();
        ctx.fillStyle = "#ffffff";
        ctx.font = "300 28px var(--font-display)";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.letterSpacing = "0.15em";
        ctx.fillText(centralWord.toUpperCase(), 0, 0);

        // Core central label
        ctx.fillStyle = "rgba(255,255,255,0.3)";
        ctx.font = "600 7px var(--font-mono)";
        ctx.fillText(`SEMANTIC NUCLEUS (${centerLanguage.toUpperCase()})`, 0, -22);

        ctx.restore();
      }

      ctx.restore(); // Restore global translation scale
      
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [nodes, hoveredNode, activeConcept, dimensions, centerLanguage, constellation]);

  return (
    <div className="relative w-full h-screen bg-[#050505] text-[#E5E7EB] font-sans overflow-hidden flex flex-col" id="applet-root">
      
      {/* Cinematic Ambient Volumetric Lights */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-20%] w-[80vw] h-[80vh] bg-[radial-gradient(circle,rgba(99,102,241,0.12)_0%,transparent_75%)]" />
        <div className="absolute bottom-[-30%] right-[-10%] w-[90vw] h-[90vh] bg-[radial-gradient(circle,rgba(236,72,153,0.08)_0%,transparent_70%)]" />
        <div className="absolute top-[30%] left-[25%] w-[50vw] h-[50vh] bg-[radial-gradient(circle,rgba(255,255,255,0.03)_0%,transparent_60%)]" />
      </div>

      {/* Top Navigation HUD Bar */}
      <header className="relative w-full p-6 md:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 z-20 border-b border-white/5 backdrop-blur-md bg-black/40">
        <div className="flex flex-col">
          <div className="flex items-center space-x-2">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
            <span className="text-[10px] tracking-[0.4em] text-white/40 uppercase font-mono">NEURAL ECOSYSTEM // PORT 3000</span>
          </div>
          <h1 className="text-xl md:text-2xl font-light tracking-[0.1em] text-white/95 uppercase font-display flex items-center gap-2">
            The Language Constellation
            <Sparkles className="w-4 h-4 text-pink-400 opacity-75" />
          </h1>
        </div>

        {/* Dynamic Concept Search Tool */}
        <form onSubmit={handleSearchSubmit} className="relative w-full sm:w-64 md:w-80 group">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Awaken a meaning... (e.g. Hope, Fire, Wave)"
            className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-4 pr-10 text-xs font-light tracking-wide text-white placeholder-white/30 focus:outline-none focus:border-white/35 focus:bg-white/10 transition-all font-sans"
            disabled={isLoading}
          />
          <button
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
            aria-label="Submit search"
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
            ) : (
              <Search className="w-4 h-4" />
            )}
          </button>
        </form>

        {/* Global Statistics Indicators */}
        <div className="hidden md:flex space-x-8">
          <div className="text-right">
            <p className="text-[9px] tracking-[0.2em] text-white/30 uppercase font-mono">Active Nodes</p>
            <p className="text-base font-mono text-white/80">{activeNodeCount.toLocaleString()}</p>
          </div>
          <div className="text-right">
            <p className="text-[9px] tracking-[0.2em] text-white/30 uppercase font-mono">Dimension</p>
            <p className="text-base font-mono text-white/80">{dimensionSeq}</p>
          </div>
        </div>
      </header>

      {/* Main Core Work Area */}
      <div className="flex-1 w-full relative flex flex-row overflow-hidden z-10" ref={containerRef}>
        
        {/* Interactive Galaxy Canvas Container */}
        <div 
          className="flex-1 h-full cursor-grab active:cursor-grabbing relative"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onWheel={handleWheel}
        >
          <canvas ref={canvasRef} className="w-full h-full block" />

          {/* Quick Help Guide HUD overlay */}
          <div className="absolute top-4 left-4 pointer-events-none text-white/40 text-[10px] font-mono uppercase space-y-1 bg-black/40 p-3 rounded border border-white/5 backdrop-blur">
            <p className="text-white/60 font-semibold mb-1">Interaction Diagnostics</p>
            <p>• Drag mouse to pan cosmos</p>
            <p>• Scroll wheel to zoom depth</p>
            <p>• Click floating word to focus</p>
            <p>• Hover word to reveal origin</p>
          </div>

          {/* Floating interactive card for Hovered Word details */}
          {hoveredNode && (
            <div className="absolute pointer-events-auto bg-black/85 border border-white/20 backdrop-blur-md p-4 rounded-xl shadow-2xl max-w-xs z-30 transition-all duration-200"
                 style={{ 
                   left: `${Math.min(dimensions.width - 260, Math.max(16, (dimensions.width / 2) + panX + hoveredNode.currentX! * zoom - 110))}px`,
                   top: `${Math.min(dimensions.height - 220, Math.max(16, (dimensions.height / 2) + panY + hoveredNode.currentY! * zoom - 115))}px`
                 }}>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <span className="text-[9px] font-mono tracking-widest text-indigo-400 uppercase bg-indigo-500/10 px-2 py-0.5 rounded">
                    {hoveredNode.language}
                  </span>
                  <h3 className="text-xl font-light text-white mt-1">{hoveredNode.word}</h3>
                </div>
                <button 
                  onClick={() => handleSpeakWord(hoveredNode.word, hoveredNode.language)}
                  className="p-1.5 hover:bg-white/10 rounded-full transition-colors text-white/60 hover:text-white"
                  title="Resonate Phonetics"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-white/50 mb-3 italic">
                {hoveredNode.concept === "love" ? "Representing connection and deep care." : `An activated synapse of the dynamic concept "${hoveredNode.concept}".`}
              </p>
              <button 
                onClick={() => loadConstellation(hoveredNode.concept)}
                className="w-full bg-white/10 hover:bg-white/20 text-white text-[10px] tracking-widest font-mono uppercase py-1.5 rounded transition-all flex items-center justify-center gap-1 border border-white/10"
              >
                Focus Concept <ChevronRight className="w-3 h-3" />
              </button>
            </div>
          )}

          {/* Floating Central Language Quick Toggle HUD */}
          {viewMode === "constellation" && constellation && (
            <div className="absolute top-4 right-4 bg-black/75 backdrop-blur-md border border-white/10 rounded-xl p-3 max-w-[210px] space-y-2 pointer-events-auto z-10 shadow-[0_0_20px_rgba(0,0,0,0.8)]">
              <span className="text-[8px] tracking-[0.2em] text-indigo-400 uppercase font-mono block">
                Central Word Language / 核心语言
              </span>
              <div className="grid grid-cols-4 gap-1">
                {AVAILABLE_LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setCenterLanguage(lang.code);
                      setSystemLogs(`CENTER NUCLEUS LANGUAGE SWITCHED TO: ${lang.code.toUpperCase()}`);
                    }}
                    className={`py-1 rounded text-[9px] font-mono tracking-wide border transition-all ${
                      centerLanguage.toLowerCase() === lang.code.toLowerCase()
                        ? "bg-indigo-600/35 border-indigo-400 text-white font-medium shadow-[0_0_8px_rgba(99,102,241,0.3)]"
                        : "bg-white/5 border-white/5 text-white/40 hover:text-white/80 hover:bg-white/10"
                    }`}
                    title={lang.code}
                  >
                    {lang.abbrev}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Dynamic Sidebar: Shows nuanced semantic connections for constellation focus */}
        {viewMode === "constellation" && constellation && (
          <aside className="w-80 md:w-96 border-l border-white/10 bg-[#07070a]/90 backdrop-blur-xl h-full flex flex-col z-20 overflow-hidden shadow-2xl transition-all duration-300">
            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-black/40">
              <div>
                <span className="text-[9px] tracking-[0.25em] text-pink-400 uppercase font-mono">Semantic Synthesis</span>
                <h2 className="text-lg font-light text-white font-display tracking-widest uppercase">
                  {constellation.centralConcept}
                </h2>
              </div>
              <button 
                onClick={() => setViewMode("galaxy")} 
                className="p-1 hover:bg-white/10 rounded-full text-white/40 hover:text-white transition-colors"
                title="Return to Galaxy View"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Nuance list */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5 custom-scrollbar">
              <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl">
                <span className="text-[8px] tracking-widest text-white/30 uppercase font-mono">Philosophical Thread</span>
                <p className="text-xs text-white/70 italic leading-relaxed mt-1">
                  "{constellation.poeticOverview}"
                </p>
              </div>

              {/* Central Language Dropdown Select */}
              <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[8px] tracking-widest text-indigo-400 uppercase font-mono flex items-center gap-1">
                    <Globe className="w-3 h-3 text-indigo-400 animate-spin-slow" />
                    Central Language / 核心显示语言
                  </span>
                  <span className="text-[8px] font-mono text-white/40 uppercase">
                    Active: {centerLanguage}
                  </span>
                </div>
                
                <select
                  value={centerLanguage}
                  onChange={(e) => {
                    setCenterLanguage(e.target.value);
                    setSystemLogs(`CENTER NUCLEUS LANGUAGE SWITCHED TO: ${e.target.value.toUpperCase()}`);
                  }}
                  className="w-full bg-black/50 hover:bg-black/70 border border-white/10 rounded-lg px-3 py-2 text-xs font-mono tracking-wider text-white focus:outline-none focus:border-indigo-500/50 transition-colors cursor-pointer"
                >
                  {AVAILABLE_LANGUAGES.map((lang) => (
                    <option key={lang.code} value={lang.code} className="bg-[#0f0f15] text-white">
                      {lang.label}
                    </option>
                  ))}
                </select>
                <p className="text-[10px] text-white/40 leading-normal font-sans">
                  The central concept node on the canvas will instantly translate to this language. You can also click any card below to swap!
                </p>
              </div>

              <div className="space-y-4">
                <span className="text-[10px] tracking-widest text-white/40 uppercase font-mono block">Cultural Resonance</span>
                
                {constellation.connections.map((conn, idx) => {
                  const isCurrentlyCentral = centerLanguage.toLowerCase() === conn.language.toLowerCase();
                  return (
                    <div 
                      key={idx} 
                      onClick={() => {
                        setCenterLanguage(conn.language);
                        setSystemLogs(`CENTER NUCLEUS LANGUAGE SWITCHED TO: ${conn.language.toUpperCase()}`);
                      }}
                      className={`group p-3.5 rounded-lg border cursor-pointer transition-all ${
                        isCurrentlyCentral 
                          ? "border-indigo-500/40 bg-indigo-500/10 shadow-[0_0_15px_rgba(99,102,241,0.15)]" 
                          : "border-white/5 hover:border-white/20 bg-white/[0.01] hover:bg-white/[0.04]"
                      }`}
                    >
                      <div className="flex justify-between items-center mb-1">
                        <div className="flex items-center space-x-2">
                          <span className={`text-base font-light ${isCurrentlyCentral ? "text-indigo-300 font-normal" : "text-white"}`}>
                            {conn.word}
                          </span>
                          <span className="text-[9px] text-white/40 font-serif">/{conn.pronunciation}/</span>
                        </div>
                        <div className="flex items-center space-x-1" onClick={(e) => e.stopPropagation()}>
                          <span className={`text-[8px] font-mono tracking-wider px-1.5 py-0.5 rounded ${
                            isCurrentlyCentral 
                              ? "bg-indigo-500 text-white font-semibold" 
                              : "text-white/30 bg-white/5 uppercase"
                          }`}>
                            {isCurrentlyCentral ? "CENTRAL" : conn.language.toUpperCase()}
                          </span>
                          <button 
                            onClick={() => handleSpeakWord(conn.word, conn.language)}
                            className="p-1 hover:bg-white/10 rounded text-white/40 hover:text-white transition-colors"
                            title="Speak origin"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <p className="text-[11px] text-white/60 leading-relaxed font-sans font-light">
                        {conn.nuance}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick action bar */}
            <div className="p-4 border-t border-white/10 bg-black/50 text-center">
              <button 
                onClick={() => handleSpeakWord(constellation.centralConcept, "English")}
                className="w-full py-2 bg-gradient-to-r from-indigo-500/20 to-pink-500/20 hover:from-indigo-500/30 hover:to-pink-500/30 text-white border border-white/10 text-xs font-mono tracking-widest rounded-lg transition-all uppercase"
              >
                Resonate Central Frequency
              </button>
            </div>
          </aside>
        )}
      </div>

      {/* Bottom HUD Bar / Literary Insight & Visual Controls */}
      <footer className="relative w-full p-6 md:p-8 border-t border-white/5 bg-black/80 backdrop-blur-md z-20 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        
        {/* Literary Insight Section */}
        <div className="max-w-xl">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-8 h-[1px] bg-indigo-500/50" />
            <span className="text-[9px] tracking-[0.3em] uppercase text-white/50 font-mono">Semantic Bridge</span>
          </div>
          <p className="font-serif italic text-base md:text-lg text-white/70 leading-relaxed">
            {constellation?.poeticOverview ? (
              `"${constellation.poeticOverview}"`
            ) : (
              `"Humanity speaks thousands of dialects, yet our core experiences—love, dreams, silence, starlight, and home—are bound by the exact same silent currents."`
            )}
          </p>
        </div>

        {/* Dynamic Controls & Visualization Modes */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 self-stretch md:self-auto justify-end">
          
          {/* Zoom and resetting */}
          <div className="flex items-center space-x-2 bg-white/5 p-1 rounded-full border border-white/10">
            <button 
              onClick={() => setZoom(prev => Math.min(prev * 1.2, 3.5))} 
              className="p-2 hover:bg-white/10 rounded-full text-white/60 hover:text-white transition-colors"
              title="Zoom In"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setZoom(prev => Math.max(prev / 1.2, 0.15))} 
              className="p-2 hover:bg-white/10 rounded-full text-white/60 hover:text-white transition-colors"
              title="Zoom Out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button 
              onClick={() => { setPanX(0); setPanY(0); setZoom(0.9); }} 
              className="p-2 hover:bg-white/10 rounded-full text-white/60 hover:text-white transition-colors"
              title="Reset Horizon"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* Toggle Interactive View Modes */}
          <div className="flex rounded-full border border-white/10 bg-white/5 p-1">
            <button 
              onClick={() => setViewMode("galaxy")}
              className={`px-4 py-1.5 rounded-full text-[10px] tracking-widest font-mono uppercase transition-all ${
                viewMode === "galaxy" ? "bg-white text-black font-semibold shadow-lg" : "text-white/60 hover:text-white"
              }`}
            >
              Galaxy
            </button>
            <button 
              onClick={() => {
                if (constellation) setViewMode("constellation");
                else loadConstellation("Love");
              }}
              className={`px-4 py-1.5 rounded-full text-[10px] tracking-widest font-mono uppercase transition-all ${
                viewMode === "constellation" ? "bg-white text-black font-semibold shadow-lg" : "text-white/60 hover:text-white"
              }`}
            >
              Constellation
            </button>
            <button 
              onClick={() => setViewMode("collective")}
              className={`px-4 py-1.5 rounded-full text-[10px] tracking-widest font-mono uppercase transition-all flex items-center gap-1.5 ${
                viewMode === "collective" ? "bg-gradient-to-r from-pink-500 to-indigo-500 text-white font-semibold shadow-[0_0_15px_rgba(168,85,247,0.4)]" : "text-white/60 hover:text-white"
              }`}
              title="Form Universal Network of Collective Intelligence"
            >
              <Globe className="w-3.5 h-3.5" />
              Collective
            </button>
          </div>

          {/* Neural Memory Mode Toggle */}
          <button
            onClick={() => {
              const nextVal = !isMemoryMode;
              setIsMemoryMode(nextVal);
              localStorage.setItem("semantix_memory_mode", String(nextVal));
              setSystemLogs(`NEURAL MEMORY MODE ${nextVal ? "ENABLED" : "DISABLED"}`);
            }}
            className={`px-3 py-1.5 rounded-full border border-white/10 text-[10px] tracking-widest font-mono uppercase transition-all flex items-center gap-1.5 cursor-pointer ${
              isMemoryMode 
                ? "bg-indigo-500/20 text-indigo-300 border-indigo-500/30 font-medium shadow-[0_0_15px_rgba(99,102,241,0.2)]" 
                : "bg-white/5 text-white/40 hover:text-white/75"
            }`}
            title="Toggle whether explored words dynamically shape the galaxy"
          >
            <Brain className="w-3.5 h-3.5 animate-pulse" />
            Memory: {isMemoryMode ? "Active" : "Off"}
          </button>

          {/* Diagnostics readout */}
          <div className="hidden sm:block text-right border-r border-white/10 pr-4">
            <p className="text-[8px] uppercase tracking-[0.2em] text-white/30 font-mono mb-0.5">User Navigation</p>
            <p className="text-[10px] tracking-tight text-white/50 font-mono uppercase">
              {systemLogs}
            </p>
          </div>

          <button 
            onClick={() => setShowHelp(true)}
            className="p-2 hover:bg-white/5 rounded-full text-white/40 hover:text-white transition-colors"
            title="System Guide"
          >
            <HelpCircle className="w-5 h-5" />
          </button>
        </div>
      </footer>

      {/* Side Decorative Coordinate Rail */}
      <div className="absolute top-[25%] right-4 h-96 hidden lg:flex flex-col items-center justify-between pointer-events-none z-10 opacity-35">
        <div className="h-24 w-[1px] bg-gradient-to-b from-transparent to-white/40" />
        <div className="[writing-mode:vertical-rl] text-[8px] tracking-[0.6em] text-white/30 uppercase font-mono">
          COORDINATE SEQUENCE // SYSTEM_CORE_ACTIVE_3.92
        </div>
        <div className="h-24 w-[1px] bg-gradient-to-t from-transparent to-white/40" />
      </div>

      {/* Introductory Overlay Modal */}
      {showIntro && (
        <div className="absolute inset-0 bg-black/95 backdrop-blur-2xl flex items-center justify-center z-50 p-6">
          <div className="max-w-2xl text-center space-y-8 animate-fade-in relative">
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="space-y-3">
              <span className="text-[10px] tracking-[0.6em] text-indigo-400 uppercase font-mono block">INTERACTIVE ART INSTALLATION</span>
              <h2 className="text-3xl sm:text-5xl font-light tracking-[0.15em] text-white uppercase font-display">
                The Language Constellation
              </h2>
              <div className="w-16 h-[1px] bg-white/20 mx-auto mt-4" />
            </div>

            <p className="text-sm sm:text-base text-white/70 leading-relaxed font-sans max-w-lg mx-auto">
              Welcome to a living neural ecosystem. In this space, thousands of human languages drift slowly as stars. 
              Here, words are not mere code — they are dynamic conduits of our shared human experience.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left max-w-xl mx-auto pt-4">
              <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl">
                <Globe className="w-5 h-5 text-indigo-400 mb-2" />
                <h4 className="text-xs font-mono tracking-widest text-white uppercase mb-1">Navigate</h4>
                <p className="text-[11px] text-white/50 leading-relaxed">
                  Drag the universe or scroll to traverse different sectors of language.
                </p>
              </div>
              <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl">
                <Sparkles className="w-5 h-5 text-pink-400 mb-2" />
                <h4 className="text-xs font-mono tracking-widest text-white uppercase mb-1">Awaken</h4>
                <p className="text-[11px] text-white/50 leading-relaxed">
                  Select any word or type customized concepts to summon full AI networks.
                </p>
              </div>
              <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl">
                <Activity className="w-5 h-5 text-teal-400 mb-2" />
                <h4 className="text-xs font-mono tracking-widest text-white uppercase mb-1">Unify</h4>
                <p className="text-[11px] text-white/50 leading-relaxed">
                  Dissolve scripts into a single grand neural silhouette of collective memory.
                </p>
              </div>
            </div>

            <div className="pt-6">
              <button 
                onClick={() => setShowIntro(false)}
                className="px-8 py-3 bg-white hover:bg-white/90 text-black text-xs font-mono tracking-widest uppercase rounded-full transition-all hover:scale-105 shadow-[0_0_30px_rgba(255,255,255,0.25)] font-semibold"
              >
                Enter the Constellation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Help Overlay Modal */}
      {showHelp && (
        <div className="absolute inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50 p-6">
          <div className="max-w-md w-full bg-[#0a0a0f] border border-white/10 p-6 rounded-2xl relative space-y-6">
            <button 
              onClick={() => setShowHelp(false)}
              className="absolute top-4 right-4 p-1 hover:bg-white/10 rounded-full text-white/40 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div>
              <span className="text-[9px] tracking-widest text-indigo-400 uppercase font-mono">System Manual</span>
              <h3 className="text-xl font-light text-white font-display uppercase tracking-widest mt-0.5">
                Diagnostics Guide
              </h3>
            </div>

            <div className="space-y-4 text-xs text-white/70 leading-relaxed">
              <div className="flex items-start space-x-3">
                <div className="p-1 bg-white/5 rounded mt-0.5 font-mono text-[9px] text-white/80">DRAG</div>
                <p>Move the spatial camera viewpoint around the galactic map.</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="p-1 bg-white/5 rounded mt-0.5 font-mono text-[9px] text-white/80">SCROLL</div>
                <p>Dynamic continuous zoom magnification in and out of clusters.</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="p-1 bg-white/5 rounded mt-0.5 font-mono text-[9px] text-white/80">CLICK</div>
                <p>Awaken and focus the semantic structure of a word, querying the live Google Gemini cognitive framework.</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="p-1 bg-white/5 rounded mt-0.5 font-mono text-[9px] text-white/80">COLLECTIVE</div>
                <p>Animate stardust into a complex neural silhouette signifying universal human understanding.</p>
              </div>
            </div>

            <div className="pt-2">
              <button 
                onClick={() => setShowHelp(false)}
                className="w-full py-2 bg-white/10 hover:bg-white/20 text-white text-[10px] tracking-widest font-mono uppercase rounded-lg transition-all"
              >
                Close Manual
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
