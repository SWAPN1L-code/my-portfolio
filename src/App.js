import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import {
  X, Info, Link, Briefcase, HelpCircle, Mail, Twitter, Instagram, Github, Linkedin,
  Moon, Sun, Menu, Maximize2, Minimize2, Volume2, VolumeX, GraduationCap, Award,
  Trophy, FileText, Play, Code2, Phone, Copy, Check, ChevronDown, FolderGit2,
  Monitor, LayoutList, ArrowUpRight, Terminal
} from 'lucide-react';
import { motion, AnimatePresence, useDragControls } from 'framer-motion';
import { Button } from './components/ui/button';
import { GlassButton } from './components/ui/glass-button';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { cn } from './lib/utils';
import AnimatedList from './components/ui/AnimatedList';
import { SpotifyWidget } from './components/ui/SpotifyWidget';

const LaserFlow = lazy(() => import('./components/ui/LaserFlow'));

const EDUCATION_DATA = {
  institution: "Graphic Era Hill University, Dehradun",
  degree: "B.Tech in Computer Science and Engineering",
  period: "2023 – Present",
  cgpa: "CGPA: 8.05"
};

const EXPERIENCE_DATA = [
  {
    role: "Software Engineering Intern",
    company: "SPAI Labs",
    date: "Dec 2025 – Feb 2026",
    location: "India",
    highlights: [
      "Designed and integrated RESTful APIs to support communication between frontend and backend services.",
      "Worked with databases to perform CRUD operations and manage application data efficiently.",
      "Collaborated with 4+ engineers in Agile development, contributing to code reviews, bug fixes, and feature development."
    ]
  }
];

const PROJECTS_DATA = [
  {
    title: "AI-Powered Public Speaking & Interview Coach",
    summary: "Full-stack speech + computer vision interview coach with LLM scoring & PDF reports.",
    github: "https://github.com/SWAPN1L-code/ai-interview-coach",
    description: [
      "Built a full-stack application combining speech recognition and computer vision to evaluate interview and public-speaking performance.",
      "Developed analysis pipelines for transcription, filler-word detection, speaking pace, eye contact, and posture, generating actionable AI feedback.",
      "Implemented JWT authentication, interview history, AI question generation, answer evaluation, and downloadable PDF reports."
    ],
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Python', 'OpenCV', 'MediaPipe', 'FFmpeg']
  },
  {
    title: "Concurrent Web Search Engine (mysearch)",
    summary: "Concurrent Go web crawler, inverted index, BM25 ranking, PostgreSQL & Redis.",
    github: "https://github.com/SWAPN1L-code/mysearch",
    description: [
      "Built a concurrent web crawler using Go routines and channels to discover and extract web pages through BFS-based traversal.",
      "Implemented a custom inverted indexing system and BM25-based ranking algorithm for efficient document retrieval and relevance-based search.",
      "Developed RESTful APIs for search queries, document indexing, pagination, and crawler management.",
      "Integrated PostgreSQL for persistent storage and Redis for caching frequently requested search queries."
    ],
    tags: ['Go', 'React.js', 'TypeScript', 'PostgreSQL', 'Redis', 'Docker']
  },
  {
    title: "DisasterNet – Offline Emergency Communication System",
    summary: "Offline-first P2P emergency messaging over local networks via Go, mDNS & libp2p.",
    github: "https://github.com/SWAPN1L-code/Disaster_Management",
    description: [
      "Built an offline-first peer-to-peer messaging system for emergency communication without internet access.",
      "Implemented automatic peer discovery using mDNS and decentralized device-to-device communication using libp2p."
    ],
    tags: ['Go', 'libp2p', 'mDNS', 'P2P Networking']
  },
  {
    title: "Navigatorrr — AI Chat Outline Browser Extension",
    summary: "Cross-browser outline sidebar, heading navigation & instant search for AI chats.",
    github: "https://github.com/SWAPN1L-code/navigatorrr",
    demo: "https://www.youtube.com/watch?v=C0d9YiIgGQY",
    description: [
      "Built a cross-browser extension for Claude, ChatGPT, and Gemini with a collapsible smart outline panel, heading navigation, and instant search.",
      "Added starred messages, keyboard shortcuts, quick copy, draggable toggle, and auto light/dark theme support."
    ],
    tags: ['JavaScript', 'Browser Extension', 'DOM APIs']
  },
  {
    title: "AI Vision Analysis System (Image & Video Detector)",
    summary: "Real-time YOLOv8 object detection for images and videos with FastAPI & React.",
    github: "https://github.com/SWAPN1L-code/image-detector-",
    description: [
      "Built a real-time object detection web app for both images and videos using a React.js frontend and a FastAPI + YOLOv8 Nano backend.",
      "Added image pre-processing adjustments (brightness, contrast, sharpness, clarity), attention heatmaps, bounding-box overlays, and video keyframe detection timelines."
    ],
    tags: ['React.js', 'Tailwind CSS', 'FastAPI', 'YOLOv8', 'OpenCV', 'Python']
  }
];

const SKILL_GROUPS = [
  { category: "Languages", items: ["C", "C++", "Go", "Python"] },
  { category: "Backend", items: ["Node.js", "REST APIs", "Socket.IO", "JWT", "Redis"] },
  { category: "Databases", items: ["MongoDB", "MySQL", "PostgreSQL"] },
  { category: "AI & Computer Vision", items: ["OpenCV", "MediaPipe", "FFmpeg", "Faster-Whisper"] },
  { category: "Core CS", items: ["Data Structures and Algorithms", "OOP", "Operating Systems", "DBMS"] },
  { category: "Tools", items: ["Git", "GitHub", "VS Code", "Postman", "Docker"] }
];

const CERTIFICATIONS = [
  "Developing Generative Artificial Intelligence Solutions – AWS Training",
  "Fundamentals of Artificial Intelligence – AWS Training"
];

const ACHIEVEMENTS = [
  "Solved 400+ algorithmic problems across LeetCode and GeeksforGeeks.",
  "Achieved competitive global rankings in programming contests."
];

const FOOTER_SOCIALS = [
  { icon: <Instagram size={16} />, href: "https://www.instagram.com/swapnil_negi_/", label: "Instagram" },
  { icon: <Twitter size={16} />, href: "https://x.com/SwapnilNegi11rl", label: "Twitter" },
  { icon: <Linkedin size={16} />, href: "https://www.linkedin.com/in/swapnil-negi-46048725a/", label: "LinkedIn" },
  { icon: <Github size={16} />, href: "https://github.com/SWAPN1L-code", label: "GitHub" }
];

const PROFILE_LINKS = [
  { icon: <Instagram size={22} />, label: "Instagram", href: "https://www.instagram.com/swapnil_negi_/" },
  { icon: <Twitter size={22} />, label: "X (Twitter)", href: "https://x.com/SwapnilNegi11rl" },
  { icon: <Linkedin size={22} />, label: "LinkedIn", href: "https://www.linkedin.com/in/swapnil-negi-46048725a/" },
  { icon: <Code2 size={22} />, label: "LeetCode", href: "https://leetcode.com/u/30NK3T28Ag/" },
  { icon: <Github size={22} />, label: "GitHub", href: "https://github.com/SWAPN1L-code", full: true }
];

const FAQ_ITEMS = [
  { q: "What technologies do you use?", a: "I work with Go, Python, C/C++, React.js, TypeScript, Node.js, PostgreSQL, MongoDB, Redis, Docker, and computer vision tools like OpenCV and MediaPipe." },
  { q: "Are you available for freelance work?", a: "Yes! I'm currently open to new opportunities and interesting projects." },
  { q: "How long have you been coding?", a: "I'm a B.Tech CSE student (2023 – Present) and have solved 400+ algorithmic problems across LeetCode and GeeksforGeeks." },
  { q: "What's your development process?", a: "I focus on user-centric design, clean architecture, and performance optimization." },
  { q: "Do you work remotely?", a: "Absolutely! I'm comfortable working remotely and have experience collaborating with distributed teams." },
  { q: "What's your favorite tech stack?", a: "I love building high-performance backends in Go or Node.js paired with React.js, PostgreSQL, and Redis." }
];

const HOBBIES_DATA = [
  {
    title: "⚽ Football & Tactics",
    description: "If passion had a Premier League table, I'd be sitting top of the league with football—blue side of Manchester, obviously. I don't just watch Man City, I overanalyze Pep’s tactics like it's a PhD thesis.",
    images: ['football1.png', 'football2.png', 'football3.png'],
    alt: "football"
  },
  {
    title: "🎵 Music",
    description: "When life gets noisy, Kanye and Frank Ocean run my soundtrack. One gives me stadium-level confidence, the other makes me stare at the ceiling and question the universe—balance is key.",
    images: ['kanye.png', 'frank.png'],
    alt: "music"
  },
  {
    title: "🏔️ Hiking",
    description: "And when I'm not yelling 'GOAAALLL,' I'm chasing actual goals—like climbing at least 10 mountains before 2030.",
    images: ['mountain1.png', 'mountain2.png', 'mountain3.png', 'mountain4.png'],
    alt: "mountain"
  }
];

const Y2KDesktopPortfolio = () => {
  const [windows, setWindows] = useState([]);
  const [viewMode, setViewMode] = useState(() => {
    try {
      const saved = localStorage.getItem('viewMode');
      if (saved === 'desktop' || saved === 'normal') return saved;
      return 'normal';
    } catch (e) {
      return 'normal';
    }
  });
  const [isDarkMode, setIsDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem('theme');
      if (saved === null) return false;
      return JSON.parse(saved) === true;
    } catch (e) {
      return false;
    }
  });
  const [isMuted, setIsMuted] = useState(() => {
    try {
      const saved = localStorage.getItem('isMuted');
      if (saved === null) return false;
      return JSON.parse(saved) === true;
    } catch (e) {
      return false;
    }
  });
  const [zIndexCounter, setZIndexCounter] = useState(1000);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const revealImgRef = useRef(null);

  const handleRevealMove = (e) => {
    if (!revealImgRef.current) return;
    const x = e.clientX;
    const y = e.clientY;
    revealImgRef.current.style.setProperty('--mx', `${x}px`);
    revealImgRef.current.style.setProperty('--my', `${y}px`);
  };

  const handleRevealLeave = () => {
    if (!revealImgRef.current) return;
    revealImgRef.current.style.setProperty('--mx', '-9999px');
    revealImgRef.current.style.setProperty('--my', '-9999px');
  };

  // Handle resize
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Persist viewMode, theme and mute state
  useEffect(() => {
    localStorage.setItem('viewMode', viewMode);
  }, [viewMode]);

  useEffect(() => {
    localStorage.setItem('theme', JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  useEffect(() => {
    localStorage.setItem('isMuted', JSON.stringify(isMuted));
  }, [isMuted]);

  const audioCtxRef = useRef(null);

  // Subtle paper-click sound effects using short bandpass-filtered noise
  const playPaperSound = ({ freq = 1800, q = 1.4, duration = 0.025, volume = 0.02 } = {}, force = false) => {
    if (isMuted && !force) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const bufferSize = Math.max(1, Math.floor(ctx.sampleRate * duration));
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        const env = Math.pow(1 - i / bufferSize, 2.2);
        data[i] = (Math.random() * 2 - 1) * env;
      }

      const source = ctx.createBufferSource();
      source.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(freq, ctx.currentTime);
      filter.Q.setValueAtTime(q, ctx.currentTime);

      const gainNode = ctx.createGain();
      gainNode.gain.setValueAtTime(volume, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

      source.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);

      source.start(ctx.currentTime);
      source.stop(ctx.currentTime + duration);
    } catch (e) {
      // Audio not available
    }
  };

  const playClickSound = () => playPaperSound({ freq: 1800, q: 1.5, duration: 0.025, volume: 0.022 });
  const playHoverSound = () => {
    if (!isMobile) {
      playPaperSound({ freq: 2400, q: 1.8, duration: 0.014, volume: 0.006 });
    }
  };
  const playOpenSound = () => playPaperSound({ freq: 1400, q: 1.1, duration: 0.045, volume: 0.018 });
  const playCloseSound = () => playPaperSound({ freq: 1000, q: 1.3, duration: 0.03, volume: 0.015 });

  const switchViewMode = (mode) => {
    if (mode === viewMode) return;
    playClickSound();
    setViewMode(mode);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const createWindow = (type, title) => {
    playOpenSound();
    const existingWindow = windows.find(w => w.type === type);

    if (existingWindow) {
      bringToFront(existingWindow.id);
      return;
    }

    const newWindow = {
      id: Date.now(),
      type,
      title,
      x: isMobile ? 0 : Math.random() * 100 + 100,
      y: isMobile ? 0 : Math.random() * 100 + 50,
      width: isMobile ? '100%' : 660,
      height: isMobile ? '100%' : 540,
      zIndex: zIndexCounter,
      isMaximized: isMobile
    };
    setWindows(prev => [...prev, newWindow]);
    setZIndexCounter(prev => prev + 1);
    if (isMobile) setIsMenuOpen(false);
  };

  const closeWindow = (id) => {
    playCloseSound();
    setWindows(prev => prev.filter(w => w.id !== id));
  };

  const bringToFront = (id) => {
    setWindows(prev => prev.map(w =>
      w.id === id ? { ...w, zIndex: zIndexCounter } : w
    ));
    setZIndexCounter(prev => prev + 1);
  };

  const toggleMaximize = (id) => {
    setWindows(prev => prev.map(w =>
      w.id === id ? { ...w, isMaximized: !w.isMaximized } : w
    ));
  };

  const openAbout = () => createWindow('about', 'About Me');
  const openWork = () => createWindow('work', 'My Work');
  const openLinks = () => createWindow('links', 'Links');
  const openContact = () => createWindow('contact', 'Contact');
  const openFaq = () => createWindow('faq', 'FAQ');
  const openTerminal = () => createWindow('terminal', 'Terminal');

  const openWindowByName = (name) => {
    switch (name) {
      case 'about': openAbout(); return true;
      case 'work': openWork(); return true;
      case 'links': openLinks(); return true;
      case 'contact': openContact(); return true;
      case 'faq': openFaq(); return true;
      default: return false;
    }
  };

  const renderWindowContent = (type) => {
    switch (type) {
      case 'about':
        return <AboutContent />;
      case 'work':
        return <WorkContent isDarkMode={isDarkMode} onSound={playClickSound} />;
      case 'links':
        return <LinksContent isDarkMode={isDarkMode} />;
      case 'contact':
        return <ContactContent isDarkMode={isDarkMode} onCopySound={playClickSound} />;
      case 'faq':
        return <FaqContent />;
      case 'terminal':
        return (
          <TerminalContent
            isDarkMode={isDarkMode}
            onSound={playClickSound}
            onOpenWindow={openWindowByName}
            onSwitchToNormal={() => switchViewMode('normal')}
            onToggleTheme={toggleTheme}
          />
        );
      default:
        return null;
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    if (isMuted) {
      playPaperSound({ freq: 1800, q: 1.5, duration: 0.025, volume: 0.022 }, true);
    }
  };

  const toggleTheme = () => {
    playClickSound();
    setIsDarkMode(!isDarkMode);
  };

  const ModeControls = ({ compact = false }) => (
    <div className="flex items-center gap-2">
      <div
        className={cn(
          "flex items-center p-1 rounded-full border backdrop-blur-md shadow-lg",
          isDarkMode ? "bg-slate-900/70 border-white/15" : "bg-white/70 border-black/10"
        )}
        role="group"
        aria-label="Portfolio view mode"
      >
        <button
          onClick={() => switchViewMode('normal')}
          className={cn(
            "flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-all",
            viewMode === 'normal'
              ? "bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900 shadow-sm"
              : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
          )}
          title="Standard scrolling portfolio"
        >
          <LayoutList size={14} />
          {!compact && <span>Normal</span>}
        </button>
        <button
          onClick={() => switchViewMode('desktop')}
          className={cn(
            "flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-all",
            viewMode === 'desktop'
              ? "bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900 shadow-sm"
              : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
          )}
          title="Interactive OS desktop mode"
        >
          <Monitor size={14} />
          {!compact && <span>Desktop</span>}
        </button>
      </div>

      <Button
        variant="outline"
        size="icon"
        onClick={toggleMute}
        className="rounded-full shadow-lg glass-morphism hover:bg-white/20 transition-all"
        title={isMuted ? "Unmute sounds" : "Mute sounds"}
      >
        {isMuted ? <VolumeX size={18} className="text-slate-500" /> : <Volume2 size={18} className="text-gray-600 dark:text-gray-300" />}
      </Button>
      <Button
        variant="outline"
        size="icon"
        onClick={toggleTheme}
        className="rounded-full shadow-lg glass-morphism hover:bg-white/20 transition-all"
        title="Toggle Theme"
      >
        {isDarkMode ? <Moon size={18} className="text-gray-300" /> : <Sun size={18} className="text-gray-600" />}
      </Button>
    </div>
  );

  return (
    <div
      className={cn(
        "min-h-screen transition-colors duration-500 relative font-sans",
        viewMode === 'desktop' ? "overflow-hidden" : "overflow-x-hidden",
        isDarkMode ? "text-slate-100" : "text-slate-900"
      )}
      onMouseMove={handleRevealMove}
      onMouseLeave={handleRevealLeave}
    >
      {/* Background Base Layer */}
      <div className="fixed inset-0 z-[-2] pointer-events-none" style={{ backgroundColor: isDarkMode ? '#060010' : '#f8faff' }} />

      <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
        <Suspense fallback={null}>
          <LaserFlow
            color={isDarkMode ? "#ffffff" : "#000000"}
            backgroundColor={isDarkMode ? "#040008" : "#ffffff"}
            fogIntensity={isDarkMode ? 0.38 : 0.18}
            horizontalBeamOffset={0.0}
            verticalBeamOffset={-0.5}
            horizontalSizing={3.8}
            verticalSizing={2.8}
          />
        </Suspense>

        {/* Reveal Image Effect */}
        <div
          ref={revealImgRef}
          className="absolute inset-0 pointer-events-none opacity-40 transition-opacity duration-500"
          style={{
            zIndex: 1,
            mixBlendMode: isDarkMode ? 'screen' : 'multiply',
            '--mx': '-9999px',
            '--my': '-9999px',
            filter: isDarkMode ? 'grayscale(100%)' : 'grayscale(100%) contrast(1.2)',
            backgroundImage: `url('https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=65&w=1200&fm=webp&auto=format&fit=crop')`,
            backgroundSize: 'cover',
            WebkitMaskImage: 'radial-gradient(circle at var(--mx) var(--my), rgba(255,255,255,1) 0px, rgba(255,255,255,0.95) 80px, rgba(255,255,255,0.6) 160px, rgba(255,255,255,0.25) 240px, rgba(255,255,255,0) 320px)',
            maskImage: 'radial-gradient(circle at var(--mx) var(--my), rgba(255,255,255,1) 0px, rgba(255,255,255,0.95) 80px, rgba(255,255,255,0.6) 160px, rgba(255,255,255,0.25) 240px, rgba(255,255,255,0) 320px)',
            WebkitMaskRepeat: 'no-repeat',
            maskRepeat: 'no-repeat'
          }}
        />
      </div>

      {/* Dynamic Background Blobs */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className={cn(
          "absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full blur-[120px] opacity-10 animate-pulse",
          isDarkMode ? "bg-white" : "bg-slate-300"
        )} />
        <div className={cn(
          "absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full blur-[120px] opacity-10 animate-pulse delay-1000",
          isDarkMode ? "bg-slate-500" : "bg-slate-200"
        )} />
      </div>

      {viewMode === 'normal' ? (
        <NormalPortfolioView
          isDarkMode={isDarkMode}
          isMobile={isMobile}
          isMenuOpen={isMenuOpen}
          setIsMenuOpen={setIsMenuOpen}
          onSound={playClickSound}
          onHover={playHoverSound}
          onSwitchToDesktop={() => switchViewMode('desktop')}
          controls={<ModeControls compact={isMobile} />}
        />
      ) : (
        <>
          {/* Top Controls (Desktop Mode) */}
          <div className="fixed top-4 right-4 z-50">
            <ModeControls compact={isMobile} />
          </div>

          {isMobile && (
            <div className="fixed top-4 left-4 z-50">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="rounded-full shadow-lg glass-morphism hover:bg-white/20 transition-all"
              >
                <Menu size={20} />
              </Button>
            </div>
          )}

          {/* Main Home Content (Desktop Mode) */}
          <div className="fixed inset-0 flex items-center justify-center p-4 pointer-events-none z-20">
            <motion.div
              drag
              dragMomentum={false}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className={cn(
                "pointer-events-auto w-full max-w-2xl rounded-2xl shadow-2xl border overflow-hidden cursor-grab active:cursor-grabbing",
                isDarkMode ? "glass-dark" : "glass"
              )}
            >
              {/* Window Header */}
              <div className={cn(
                "h-12 flex items-center justify-between px-6 border-b select-none",
                isDarkMode ? "bg-white/5 border-white/10" : "bg-black/5 border-black/5"
              )}>
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-gray-400/50 dark:bg-gray-500/50 rounded-full hover:bg-gray-500 transition-colors" />
                  <div className="w-3 h-3 bg-gray-400/50 dark:bg-gray-500/50 rounded-full hover:bg-gray-500 transition-colors" />
                  <div className="w-3 h-3 bg-gray-400/50 dark:bg-gray-500/50 rounded-full hover:bg-gray-500 transition-colors" />
                </div>
                <span className="text-xs font-mono tracking-wider text-slate-400 dark:text-slate-500">swapnil.os</span>
              </div>

              {/* Window Content */}
              <div className="p-8 text-center space-y-8">
                <div className="space-y-3">
                  <motion.h1
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="text-4xl md:text-5xl font-extralight tracking-tight"
                  >
                    Hi, I'm <span className="font-medium text-gray-500 dark:text-gray-400 drop-shadow-sm">Swapnil</span>
                  </motion.h1>
                  <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="text-lg text-slate-500 dark:text-slate-400 font-light"
                  >
                    Full-Stack, Systems & AI Developer
                  </motion.p>
                  <motion.div
                    initial={{ y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.15 }}
                    className="inline-flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 px-3 py-1 rounded-full bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-gray-400 animate-pulse" />
                    Dehradun, India • Open to opportunities
                  </motion.div>
                </div>

                <div className="grid grid-cols-3 md:grid-cols-6 gap-3 justify-items-center">
                  {[
                    { type: 'about', icon: <Info />, label: 'About', action: openAbout },
                    { type: 'work', icon: <Briefcase />, label: 'Work', action: openWork },
                    { type: 'links', icon: <Link />, label: 'Links', action: openLinks },
                    { type: 'faq', icon: <HelpCircle />, label: 'FAQ', action: openFaq },
                    { type: 'contact', icon: <Mail />, label: 'Contact', action: openContact },
                    { type: 'terminal', icon: <Terminal />, label: 'Terminal', action: openTerminal },
                  ].map((item, index) => (
                    <NavigationBox
                      key={item.label}
                      {...item}
                      isOpen={windows.some(w => w.type === item.type)}
                      delay={index * 0.1}
                      onHover={playHoverSound}
                      onClick={() => {
                        playClickSound();
                        item.action();
                      }}
                    />
                  ))}
                </div>

                <div className="flex justify-center pt-1">
                  <GlassButton isDarkMode={isDarkMode} asChild className="px-5 py-2 text-sm h-auto">
                    <a
                      href={`${process.env.PUBLIC_URL}/resume.pdf`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={playClickSound}
                      onMouseEnter={playHoverSound}
                    >
                      <FileText className="mr-2 h-4 w-4" /> View Resume
                    </a>
                  </GlassButton>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Windows */}
          <AnimatePresence>
            {windows.map(window => (
              <DraggableWindow
                key={window.id}
                window={window}
                content={renderWindowContent(window.type)}
                onClose={() => closeWindow(window.id)}
                onFocus={() => bringToFront(window.id)}
                onMaximize={() => toggleMaximize(window.id)}
                isDarkMode={isDarkMode}
                isMobile={isMobile}
              />
            ))}
          </AnimatePresence>

          {/* Footer & Open Windows Dock */}
          <div className="fixed bottom-0 left-0 right-0 pb-3 pt-4 z-40 pointer-events-none">
            <div className="flex flex-col items-center gap-2.5">
              <AnimatePresence>
                {windows.length > 0 && !isMobile && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className={cn(
                      "pointer-events-auto flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border backdrop-blur-md shadow-lg",
                      isDarkMode ? "bg-slate-900/70 border-white/10" : "bg-white/70 border-black/10"
                    )}
                  >
                    {windows.map(win => (
                      <button
                        key={win.id}
                        onClick={() => {
                          playClickSound();
                          bringToFront(win.id);
                        }}
                        className={cn(
                          "px-3 py-1 rounded-full text-xs font-medium transition-colors flex items-center gap-1.5",
                          isDarkMode
                            ? "hover:bg-white/10 text-gray-200"
                            : "hover:bg-black/5 text-gray-700"
                        )}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-gray-400" />
                        {win.title}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex items-center gap-3 pointer-events-auto">
                {FOOTER_SOCIALS.map((social, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      onClick={playClickSound}
                      onMouseEnter={playHoverSound}
                      className={cn(
                        "flex items-center justify-center w-11 h-11 rounded-full transition-all duration-300",
                        isDarkMode
                          ? "bg-slate-700/60 hover:bg-slate-600/70 text-white/80 hover:text-white border border-slate-600/40"
                          : "bg-slate-400/60 hover:bg-slate-500/70 text-white hover:text-white border border-slate-300/40",
                        "backdrop-blur-md shadow-md hover:shadow-lg"
                      )}
                    >
                      {social.icon}
                    </a>
                  </motion.div>
                ))}
              </div>

              <p className={cn(
                "text-xs font-medium tracking-wide",
                isDarkMode ? "text-slate-400/70" : "text-slate-500/70"
              )}>
                © 2026 Swapnil
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

// Shared Project Card
const ProjectCard = ({ project, isDarkMode, isExpanded, onToggle }) => (
  <Card
    onClick={onToggle}
    className="overflow-hidden group cursor-pointer transition-all border-black/10 dark:border-white/10 glass-morphism hover:bg-white/10 dark:hover:bg-white/5 hover:shadow-md flex flex-col justify-between"
  >
    <div>
      <CardHeader className="pb-2">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="space-y-1 flex-1">
            <div className="flex items-center gap-2">
              <CardTitle className="text-base sm:text-lg text-slate-800 dark:text-slate-100 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors">
                {project.title}
              </CardTitle>
              <ChevronDown
                size={16}
                className={cn(
                  "text-gray-400 shrink-0 transition-transform duration-200",
                  isExpanded ? "rotate-180" : ""
                )}
              />
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {project.summary}
            </p>
          </div>
          <div className="flex gap-2 shrink-0" onClick={(e) => e.stopPropagation()}>
            {project.github && (
              <GlassButton isDarkMode={isDarkMode} asChild className="px-3 py-1.5 text-xs h-auto">
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <Github className="mr-1.5 h-3.5 w-3.5" /> GitHub
                </a>
              </GlassButton>
            )}
            {project.demo && (
              <GlassButton isDarkMode={isDarkMode} asChild className="px-3 py-1.5 text-xs h-auto bg-gray-500/10 hover:bg-gray-500/20 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-700 border">
                <a href={project.demo} target="_blank" rel="noopener noreferrer">
                  <Play className="mr-1.5 h-3.5 w-3.5" /> Demo
                </a>
              </GlassButton>
            )}
          </div>
        </div>
      </CardHeader>
    </div>

    <CardContent className="space-y-3 pt-1">
      {isExpanded && (
        <ul className="list-disc list-inside space-y-1.5 text-sm text-muted-foreground pt-2 border-t border-black/5 dark:border-white/5">
          {project.description.map((desc, i) => (
            <li key={i} className="leading-relaxed">
              <span className="-ml-1">{desc}</span>
            </li>
          ))}
        </ul>
      )}
      <div className="flex flex-wrap items-center gap-1.5">
        {project.tags.map(tag => (
          <span key={tag} className="px-2 py-0.5 bg-black/5 dark:bg-white/10 rounded-md text-[10px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            {tag}
          </span>
        ))}
      </div>
    </CardContent>
  </Card>
);

// Normal Scrolling Portfolio Mode
const NormalPortfolioView = ({
  isDarkMode,
  isMobile,
  isMenuOpen,
  setIsMenuOpen,
  onSound,
  onHover,
  onSwitchToDesktop,
  controls
}) => {
  const [expandedProjects, setExpandedProjects] = useState({});

  const toggleProject = (title) => {
    if (onSound) onSound();
    setExpandedProjects(prev => ({ ...prev, [title]: !prev[title] }));
  };

  const navLinks = [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' }
  ];

  const scrollToSection = (id) => {
    if (onSound) onSound();
    setIsMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative z-10 min-h-screen flex flex-col">
      {/* Sticky Top Navbar */}
      <header
        className={cn(
          "sticky top-0 z-50 border-b backdrop-blur-xl transition-colors",
          isDarkMode ? "bg-slate-950/60 border-white/10" : "bg-white/60 border-black/10"
        )}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {isMobile && (
              <Button
                variant="outline"
                size="icon"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="rounded-full glass-morphism"
                aria-label="Toggle navigation menu"
              >
                {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </Button>
            )}
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                if (onSound) onSound();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="font-semibold tracking-tight text-base sm:text-lg"
            >
              Swapnil <span className="text-gray-500 dark:text-gray-400 font-normal">Negi</span>
            </a>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map(item => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                onMouseEnter={onHover}
                className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {controls}
        </div>

        {/* Mobile Dropdown Nav */}
        {isMobile && isMenuOpen && (
          <div className={cn(
            "px-4 pb-4 pt-2 border-t flex flex-wrap gap-2",
            isDarkMode ? "border-white/10 bg-slate-950/80" : "border-black/10 bg-white/80"
          )}>
            {navLinks.map(item => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="px-3 py-1.5 rounded-full text-xs font-medium bg-black/5 dark:bg-white/10 text-slate-700 dark:text-slate-200"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main id="top" className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-20">
        {/* Hero */}
        <section className={cn(
          "rounded-3xl p-8 sm:p-12 border shadow-2xl",
          isDarkMode ? "glass-dark" : "glass"
        )}>
          <div className="flex flex-col md:flex-row items-center gap-8">
            <img
              src={`${process.env.PUBLIC_URL}/swapnil.jpg`}
              alt="Swapnil Negi"
              decoding="async"
              className="w-28 h-28 sm:w-36 sm:h-36 rounded-full object-cover border-4 border-white/40 dark:border-white/10 shadow-xl shrink-0"
            />
            <div className="text-center md:text-left space-y-4 flex-1">
              <div className="inline-flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 px-3 py-1 rounded-full bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10">
                <span className="w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-gray-400 animate-pulse" />
                Dehradun, India • Open to opportunities
              </div>
              <h1 className="text-4xl sm:text-5xl font-extralight tracking-tight">
                Hi, I'm <span className="font-medium text-gray-500 dark:text-gray-400">Swapnil Negi</span>
              </h1>
              <p className="text-lg text-slate-600 dark:text-slate-300 font-light">
                Full-Stack, Systems & AI Developer
              </p>
              <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
                B.Tech Computer Science and Engineering student at Graphic Era Hill University (CGPA: 8.05) building full-stack platforms, concurrent systems in Go, and computer vision pipelines in Python.
              </p>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
                <GlassButton isDarkMode={isDarkMode} asChild className="px-5 py-2.5 text-sm h-auto">
                  <a href={`${process.env.PUBLIC_URL}/resume.pdf`} target="_blank" rel="noopener noreferrer" onClick={onSound}>
                    <FileText className="mr-2 h-4 w-4" /> View Resume
                  </a>
                </GlassButton>
                <GlassButton isDarkMode={isDarkMode} onClick={() => scrollToSection('contact')} className="px-5 py-2.5 text-sm h-auto">
                  <Mail className="mr-2 h-4 w-4" /> Contact Me
                </GlassButton>
                <button
                  onClick={onSwitchToDesktop}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-medium border border-black/10 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                >
                  <Monitor size={14} /> Try Desktop Mode
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* About & Interests */}
        <section id="about" className="scroll-mt-24 space-y-6">
          <div className="flex items-center gap-2 border-b pb-2 border-black/10 dark:border-white/10">
            <Info className="text-gray-500 dark:text-gray-400" size={20} />
            <h2 className="text-2xl font-bold">About Me</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {HOBBIES_DATA.map((hobby) => (
              <Card key={hobby.title} className="border-black/10 dark:border-white/10 glass-morphism hover:bg-white/10 dark:hover:bg-white/5 transition-all flex flex-col justify-between">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">{hobby.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">{hobby.description}</p>
                  <div className="flex gap-3 overflow-x-auto pb-1">
                    {hobby.images.map((img, i) => (
                      <img key={i} src={`${process.env.PUBLIC_URL}/${img}`} alt={hobby.alt} loading="lazy" decoding="async" className="w-12 h-12 object-contain shrink-0" />
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Experience & Education */}
        <section id="experience" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold flex items-center gap-2 border-b pb-2 border-black/10 dark:border-white/10">
              <Briefcase className="text-gray-500 dark:text-gray-400" size={20} /> Experience
            </h2>
            {EXPERIENCE_DATA.map((job, idx) => (
              <Card key={idx} className="border-black/10 dark:border-white/10 glass-morphism hover:bg-white/10 dark:hover:bg-white/5 transition-all">
                <CardHeader className="pb-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <CardTitle className="text-lg font-bold text-slate-800 dark:text-slate-100">{job.role}</CardTitle>
                      <p className="text-gray-600 dark:text-gray-400 font-medium">{job.company}</p>
                    </div>
                    <div className="text-left sm:text-right text-xs text-slate-500">
                      <p className="font-semibold">{job.date}</p>
                      <p>{job.location}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc list-inside space-y-1.5 text-sm text-muted-foreground mt-1">
                    {job.highlights.map((item, i) => (
                      <li key={i} className="leading-relaxed">
                        <span className="-ml-1">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold flex items-center gap-2 border-b pb-2 border-black/10 dark:border-white/10">
              <GraduationCap className="text-gray-500 dark:text-gray-400" size={20} /> Education
            </h2>
            <Card className="border-black/10 dark:border-white/10 glass-morphism hover:bg-white/10 dark:hover:bg-white/5 transition-all">
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <CardTitle className="text-lg font-bold text-slate-800 dark:text-slate-100">{EDUCATION_DATA.institution}</CardTitle>
                    <p className="text-gray-600 dark:text-gray-400 font-medium">{EDUCATION_DATA.degree}</p>
                  </div>
                  <div className="text-left sm:text-right text-sm text-slate-500">
                    <p className="font-semibold">{EDUCATION_DATA.period}</p>
                    <p className="font-semibold text-slate-700 dark:text-slate-300">{EDUCATION_DATA.cgpa}</p>
                  </div>
                </div>
              </CardHeader>
            </Card>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <Card className="border-black/10 dark:border-white/10 glass-morphism">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-semibold flex items-center gap-2">
                    <Award size={16} className="text-gray-500 dark:text-gray-400" /> Certifications
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc list-inside space-y-1 text-xs text-muted-foreground">
                    {CERTIFICATIONS.map((c, i) => (
                      <li key={i}><span className="-ml-1">{c}</span></li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-black/10 dark:border-white/10 glass-morphism">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-semibold flex items-center gap-2">
                    <Trophy size={16} className="text-gray-500 dark:text-gray-400" /> Achievements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc list-inside space-y-1 text-xs text-muted-foreground">
                    {ACHIEVEMENTS.map((a, i) => (
                      <li key={i}><span className="-ml-1">{a}</span></li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="scroll-mt-24 space-y-6">
          <div className="flex items-center justify-between border-b pb-2 border-black/10 dark:border-white/10">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <FolderGit2 className="text-gray-500 dark:text-gray-400" size={20} /> Projects
            </h2>
            <span className="text-xs text-muted-foreground">Click any card to expand details</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PROJECTS_DATA.map((project) => (
              <ProjectCard
                key={project.title}
                project={project}
                isDarkMode={isDarkMode}
                isExpanded={!!expandedProjects[project.title]}
                onToggle={() => toggleProject(project.title)}
              />
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section id="skills" className="scroll-mt-24 space-y-6">
          <h2 className="text-2xl font-bold flex items-center gap-2 border-b pb-2 border-black/10 dark:border-white/10">
            <Code2 className="text-gray-500 dark:text-gray-400" size={20} /> Technical Skills
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SKILL_GROUPS.map((skillGroup, idx) => (
              <Card key={idx} className="border-black/10 dark:border-white/10 glass-morphism hover:bg-white/10 dark:hover:bg-white/5 transition-all">
                <CardContent className="p-4 flex flex-col h-full">
                  <span className="text-xs uppercase tracking-wider text-muted-foreground font-bold mb-3">{skillGroup.category}</span>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {skillGroup.items.map(skill => (
                      <span key={skill} className="px-2.5 py-1 bg-black/5 dark:bg-white/10 text-slate-700 dark:text-slate-300 rounded-full text-xs font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Links & Music + FAQ */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold flex items-center gap-2 border-b pb-2 border-black/10 dark:border-white/10">
              <Link className="text-gray-500 dark:text-gray-400" size={20} /> Links & Vibes
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {PROFILE_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onSound}
                  className={cn(
                    "flex items-center justify-between p-3.5 rounded-xl border transition-all hover:scale-[1.02] glass-morphism",
                    isDarkMode ? "bg-white/5 border-white/10 hover:bg-white/10" : "bg-black/5 border-black/10 hover:bg-black/10",
                    link.full ? "col-span-2" : ""
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-gray-700 dark:text-gray-200">{link.icon}</span>
                    <span className="text-sm font-medium">{link.label}</span>
                  </div>
                  <ArrowUpRight size={14} className="text-gray-400" />
                </a>
              ))}
            </div>
            <SpotifyWidget isDarkMode={isDarkMode} />
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold flex items-center gap-2 border-b pb-2 border-black/10 dark:border-white/10">
              <HelpCircle className="text-gray-500 dark:text-gray-400" size={20} /> FAQ
            </h2>
            <div className="space-y-3">
              {FAQ_ITEMS.map((item, i) => (
                <Card key={i} className="border-black/10 dark:border-white/10 glass-morphism">
                  <CardContent className="p-4 space-y-1">
                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">{item.q}</p>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{item.a}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24">
          <div className={cn(
            "rounded-3xl p-8 sm:p-10 border shadow-xl",
            isDarkMode ? "glass-dark" : "glass"
          )}>
            <ContactContent isDarkMode={isDarkMode} onCopySound={onSound} />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-black/10 dark:border-white/10 py-8 mt-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            © 2026 Swapnil Negi
          </p>
          <div className="flex items-center gap-3">
            {FOOTER_SOCIALS.map((social, idx) => (
              <a
                key={idx}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                onClick={onSound}
                className={cn(
                  "flex items-center justify-center w-9 h-9 rounded-full border transition-all",
                  isDarkMode
                    ? "bg-white/5 hover:bg-white/15 border-white/10 text-gray-300"
                    : "bg-black/5 hover:bg-black/10 border-black/10 text-gray-700"
                )}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

const NavigationBox = ({ icon, label, isOpen, onClick, onHover, delay }) => (
  <motion.button
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ delay: 0.2 + delay, type: "spring" }}
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.95 }}
    onClick={onClick}
    onMouseEnter={onHover}
    className="relative flex flex-col items-center gap-2 p-4 rounded-2xl hover:bg-white/10 dark:hover:bg-black/10 transition-all group scale-100 hover:scale-105 active:scale-95"
  >
    <div className="p-4 rounded-2xl glass-morphism text-slate-600 group-hover:text-gray-900 group-hover:shadow-[0_0_20px_rgba(107,114,128,0.25)] dark:text-slate-300 dark:group-hover:text-gray-100 transition-all border border-white/20">
      {icon}
    </div>
    <span className="text-xs font-semibold tracking-wide text-slate-500 group-hover:text-slate-900 dark:text-slate-400 dark:group-hover:text-slate-100">{label}</span>
    {isOpen && (
      <span className="w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-gray-300" />
    )}
  </motion.button>
);

const DraggableWindow = ({ window, content, onClose, onFocus, onMaximize, isDarkMode, isMobile }) => {
  const dragControls = useDragControls();

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0, y: 20 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0.9, opacity: 0, y: 20 }}
      drag={!window.isMaximized && !isMobile}
      dragMomentum={false}
      dragListener={true}
      dragControls={dragControls}
      className={cn(
        "fixed rounded-2xl shadow-2xl border overflow-hidden flex flex-col",
        isDarkMode ? "glass-dark" : "glass",
        window.isMaximized || isMobile ? "inset-0 rounded-none m-0" : ""
      )}
      style={{
        left: window.isMaximized || isMobile ? 0 : window.x,
        top: window.isMaximized || isMobile ? 0 : window.y,
        width: window.isMaximized || isMobile ? '100%' : window.width,
        height: window.isMaximized || isMobile ? '100%' : window.height,
        zIndex: window.zIndex,
        position: window.isMaximized || isMobile ? 'fixed' : 'absolute'
      }}
      onClick={onFocus}
    >
      {/* Window Header */}
      <div
        className={cn(
          "h-12 flex items-center justify-between px-6 border-b select-none",
          isDarkMode ? "bg-white/5 border-white/10" : "bg-black/5 border-black/5",
          !window.isMaximized && !isMobile ? "cursor-move" : ""
        )}
        onPointerDown={(e) => {
          if (!window.isMaximized && !isMobile) {
            dragControls.start(e);
            onFocus();
          }
        }}
      >
        <div className="flex items-center gap-3">
          <div className="flex space-x-1.5">
            <button
              onClick={(e) => { e.stopPropagation(); onClose(); }}
              aria-label="Close window"
              className="w-3 h-3 bg-gray-400/50 dark:bg-gray-500/50 rounded-full hover:bg-gray-600 dark:hover:bg-gray-300 transition-colors"
            />
            {!isMobile && (
              <button
                onClick={(e) => { e.stopPropagation(); onMaximize(); }}
                aria-label="Toggle maximize window"
                className="w-3 h-3 bg-gray-400/50 dark:bg-gray-500/50 rounded-full hover:bg-gray-600 dark:hover:bg-gray-300 transition-colors"
              />
            )}
            <div className="w-3 h-3 bg-gray-400/30 dark:bg-gray-500/30 rounded-full" />
          </div>
          <span className="text-sm font-medium">{window.title}</span>
        </div>
        <div className="flex items-center gap-2">
          {!isMobile && (
            <button
              onClick={(e) => { e.stopPropagation(); onMaximize(); }}
              className="p-1 hover:bg-black/10 dark:hover:bg-white/10 rounded"
            >
              {window.isMaximized ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            </button>
          )}
          <button
            onClick={(e) => { e.stopPropagation(); onClose(); }}
            className="p-1 hover:bg-black/10 dark:hover:bg-white/10 rounded transition-colors"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Window Content */}
      <div className="flex-1 overflow-auto p-6">
        {content}
      </div>
    </motion.div>
  );
};

// Window Content Components
const AboutContent = () => {
  const hobbies = HOBBIES_DATA.map((hobby) => (
    <Card key={hobby.title} className="border-0 shadow-none bg-transparent">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">{hobby.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">{hobby.description}</p>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {hobby.images.map((img, i) => (
            <img key={i} src={`${process.env.PUBLIC_URL}/${img}`} alt={hobby.alt} loading="lazy" decoding="async" className="w-16 h-16 object-contain" />
          ))}
        </div>
      </CardContent>
    </Card>
  ));

  return (
    <div className="space-y-8 max-w-2xl mx-auto">
      <div className="flex flex-col md:flex-row items-center gap-6">
        <img
          src={`${process.env.PUBLIC_URL}/swapnil.jpg`}
          alt="Swapnil"
          loading="lazy"
          decoding="async"
          className="w-32 h-32 rounded-full object-cover border-4 border-slate-100 dark:border-slate-800 shadow-xl"
        />
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Swapnil Negi</h2>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Software Engineer • Full-Stack & Systems Developer</p>
          <p className="text-sm text-muted-foreground mt-1">Dehradun, Uttarakhand, India</p>
        </div>
      </div>

      <div className="space-y-6 text-lg leading-relaxed opacity-90">
        <p>
          Hi, I'm Swapnil — a B.Tech Computer Science and Engineering student at Graphic Era Hill University (CGPA: 8.05) who loves building full-stack, distributed, and AI-powered software.
        </p>
        <p>
          From concurrent web crawlers and peer-to-peer networking in Go to computer vision pipelines in Python and modern React/Node.js apps, I enjoy turning challenging engineering ideas into reliable products.
        </p>
      </div>

      <AnimatedList
        items={hobbies}
        showGradients={true}
        enableArrowNavigation={false}
        displayScrollbar={true}
      />
    </div>
  );
};

const WorkContent = ({ isDarkMode, onSound }) => {
  const [activeTab, setActiveTab] = useState('all');
  const [expandedProjects, setExpandedProjects] = useState({});

  const toggleProject = (title) => {
    if (onSound) onSound();
    setExpandedProjects(prev => ({ ...prev, [title]: !prev[title] }));
  };

  const tabs = [
    { id: 'all', label: 'All' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'more', label: 'Edu & More' }
  ];

  const showSection = (id) => activeTab === 'all' || activeTab === id;

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="text-center mb-6 space-y-4">
        <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-gray-700 to-gray-500 dark:from-gray-100 dark:to-gray-400 bg-clip-text text-transparent">
          My Experience & Projects
        </h2>
        <p className="text-muted-foreground text-base">A detailed look at my professional journey and recent work</p>
        <div className="flex justify-center">
          <GlassButton isDarkMode={isDarkMode} asChild className="px-4 py-2 text-sm h-auto">
            <a href={`${process.env.PUBLIC_URL}/resume.pdf`} target="_blank" rel="noopener noreferrer" onClick={onSound}>
              <FileText className="mr-2 h-4 w-4" /> Download Resume
            </a>
          </GlassButton>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-2 pb-2">
        {tabs.map(tab => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                if (onSound) onSound();
                setActiveTab(tab.id);
              }}
              className={cn(
                "px-3.5 py-1.5 rounded-full text-xs font-medium transition-all border",
                active
                  ? "bg-gray-900 text-white border-gray-900 dark:bg-gray-100 dark:text-gray-900 dark:border-gray-100 shadow-sm"
                  : "bg-black/5 dark:bg-white/5 border-black/10 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-black/10 dark:hover:bg-white/10"
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {showSection('more') && (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold flex items-center gap-2 border-b pb-2 border-black/10 dark:border-white/10">
            <GraduationCap className="text-gray-500 dark:text-gray-400" size={20} /> Education
          </h3>
          <Card className="overflow-hidden transition-all border-black/10 dark:border-white/10 glass-morphism hover:bg-white/10 dark:hover:bg-white/5">
            <CardHeader className="pb-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                <div>
                  <CardTitle className="text-lg font-bold text-slate-800 dark:text-slate-100">{EDUCATION_DATA.institution}</CardTitle>
                  <p className="text-gray-600 dark:text-gray-400 font-medium">{EDUCATION_DATA.degree}</p>
                </div>
                <div className="text-left md:text-right text-sm text-slate-500">
                  <p className="font-semibold">{EDUCATION_DATA.period}</p>
                  <p className="font-semibold text-slate-700 dark:text-slate-300">{EDUCATION_DATA.cgpa}</p>
                </div>
              </div>
            </CardHeader>
          </Card>
        </div>
      )}

      {showSection('experience') && (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold flex items-center gap-2 border-b pb-2 border-black/10 dark:border-white/10">
            <Briefcase className="text-gray-500 dark:text-gray-400" size={20} /> Experience
          </h3>
          <div className="grid gap-4">
            {EXPERIENCE_DATA.map((job, idx) => (
              <Card key={idx} className="overflow-hidden transition-all border-black/10 dark:border-white/10 glass-morphism hover:bg-white/10 dark:hover:bg-white/5">
                <CardHeader className="pb-2">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <div>
                      <CardTitle className="text-lg font-bold text-slate-800 dark:text-slate-100">{job.role}</CardTitle>
                      <p className="text-gray-600 dark:text-gray-400 font-medium">{job.company}</p>
                    </div>
                    <div className="text-left md:text-right text-sm text-slate-500">
                      <p className="font-semibold">{job.date}</p>
                      <p>{job.location}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc list-inside space-y-1.5 text-sm text-muted-foreground mt-2">
                    {job.highlights.map((item, i) => (
                      <li key={i} className="leading-relaxed">
                        <span className="-ml-1">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {showSection('projects') && (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold flex items-center gap-2 border-b pb-2 border-black/10 dark:border-white/10">
            <FolderGit2 className="text-gray-500 dark:text-gray-400" size={20} /> Projects
          </h3>
          <div className="grid gap-4">
            {PROJECTS_DATA.map((project) => (
              <ProjectCard
                key={project.title}
                project={project}
                isDarkMode={isDarkMode}
                isExpanded={!!expandedProjects[project.title]}
                onToggle={() => toggleProject(project.title)}
              />
            ))}
          </div>
        </div>
      )}

      {showSection('skills') && (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold flex items-center gap-2 border-b pb-2 border-black/10 dark:border-white/10">
            <Code2 className="text-gray-500 dark:text-gray-400" size={20} /> Technical Skills
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SKILL_GROUPS.map((skillGroup, idx) => (
              <Card key={idx} className="border-black/10 dark:border-white/10 glass-morphism hover:bg-white/10 dark:hover:bg-white/5 transition-all">
                <CardContent className="p-4 flex flex-col h-full">
                  <span className="text-xs uppercase tracking-wider text-muted-foreground font-bold mb-3">{skillGroup.category}</span>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {skillGroup.items.map(skill => (
                      <span key={skill} className="px-2.5 py-1 bg-black/5 dark:bg-white/10 text-slate-700 dark:text-slate-300 rounded-full text-xs font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {showSection('more') && (
        <>
          <div className="space-y-4">
            <h3 className="text-xl font-semibold flex items-center gap-2 border-b pb-2 border-black/10 dark:border-white/10">
              <Award className="text-gray-500 dark:text-gray-400" size={20} /> Certifications & Technical Training
            </h3>
            <Card className="border-black/10 dark:border-white/10 glass-morphism hover:bg-white/10 dark:hover:bg-white/5 transition-all">
              <CardContent className="p-4">
                <ul className="list-disc list-inside space-y-1.5 text-sm text-muted-foreground">
                  {CERTIFICATIONS.map((cert, i) => (
                    <li key={i} className="leading-relaxed">
                      <span className="-ml-1">{cert}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold flex items-center gap-2 border-b pb-2 border-black/10 dark:border-white/10">
              <Trophy className="text-gray-500 dark:text-gray-400" size={20} /> Achievements
            </h3>
            <Card className="border-black/10 dark:border-white/10 glass-morphism hover:bg-white/10 dark:hover:bg-white/5 transition-all">
              <CardContent className="p-4">
                <ul className="list-disc list-inside space-y-1.5 text-sm text-muted-foreground">
                  {ACHIEVEMENTS.map((ach, i) => (
                    <li key={i} className="leading-relaxed">
                      <span className="-ml-1">{ach}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
};

const LinksContent = ({ isDarkMode }) => (
  <div className="space-y-6 max-w-2xl mx-auto">
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {PROFILE_LINKS.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "flex items-center gap-4 p-4 rounded-xl border transition-all hover:scale-[1.02] glass-morphism",
            isDarkMode ? "bg-white/5 border-white/10 hover:bg-white/10" : "bg-black/5 border-black/10 hover:bg-black/10",
            link.full ? "sm:col-span-2" : ""
          )}
        >
          <div className="p-2.5 rounded-full shadow-sm bg-black/5 dark:bg-white/10 text-gray-700 dark:text-gray-200">
            {link.icon}
          </div>
          <span className="font-medium">{link.label}</span>
        </a>
      ))}
    </div>

    <div className="pt-4 mt-4 border-t border-black/10 dark:border-white/10">
      <h3 className="text-lg font-semibold mb-4 text-slate-700 dark:text-slate-200">
        Currently Vibing To
      </h3>
      <SpotifyWidget isDarkMode={isDarkMode} />
    </div>
  </div>
);

const ContactContent = ({ isDarkMode, onCopySound }) => {
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = (field, value) => {
    if (onCopySound) onCopySound();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(value);
    }
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="max-w-md mx-auto text-center space-y-8">
      <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800/50 rounded-full flex items-center justify-center mx-auto">
        <Mail size={48} className="text-gray-500 dark:text-gray-400" />
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-2">Get in Touch</h2>
        <p className="text-muted-foreground">
          Have a project in mind or just want to say hi? I'd love to hear from you.
        </p>
      </div>

      <div className="space-y-4">
        <Card className="p-4 flex items-center justify-between gap-4 border-black/10 dark:border-white/10 glass-morphism hover:bg-white/10 dark:hover:bg-white/5 transition-colors">
          <div className="flex items-center gap-4 min-w-0">
            <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-full text-gray-600 dark:text-gray-300 shrink-0">
              <Mail size={20} />
            </div>
            <div className="text-left min-w-0">
              <p className="text-sm font-medium text-muted-foreground">Email</p>
              <p className="font-medium truncate">swapnilnegi06@gmail.com</p>
            </div>
          </div>
          <button
            onClick={() => handleCopy('email', 'swapnilnegi06@gmail.com')}
            className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 text-gray-500 dark:text-gray-400 transition-colors shrink-0"
            title="Copy email"
          >
            {copiedField === 'email' ? <Check size={16} /> : <Copy size={16} />}
          </button>
        </Card>

        <Card className="p-4 flex items-center justify-between gap-4 border-black/10 dark:border-white/10 glass-morphism hover:bg-white/10 dark:hover:bg-white/5 transition-colors">
          <div className="flex items-center gap-4 min-w-0">
            <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-full text-gray-600 dark:text-gray-300 shrink-0">
              <Phone size={20} />
            </div>
            <div className="text-left min-w-0">
              <p className="text-sm font-medium text-muted-foreground">Phone</p>
              <p className="font-medium truncate">+91 9149177159</p>
            </div>
          </div>
          <button
            onClick={() => handleCopy('phone', '+919149177159')}
            className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 text-gray-500 dark:text-gray-400 transition-colors shrink-0"
            title="Copy phone number"
          >
            {copiedField === 'phone' ? <Check size={16} /> : <Copy size={16} />}
          </button>
        </Card>
      </div>

      <div className="flex gap-4 justify-center pt-4">
        <GlassButton isDarkMode={isDarkMode} className="flex-1" asChild>
          <a href="mailto:swapnilnegi06@gmail.com">Send Email</a>
        </GlassButton>
        <GlassButton isDarkMode={isDarkMode} className="flex-1" asChild>
          <a href="tel:+919149177159">Call Now</a>
        </GlassButton>
      </div>
    </div>
  );
};

const FaqContent = () => {
  const faqItems = FAQ_ITEMS.map((item, i) => (
    <Card key={i} className="hover:border-gray-300 dark:hover:border-gray-600 transition-colors border-0 shadow-none bg-transparent">
      <CardHeader>
        <CardTitle className="text-base text-gray-600 dark:text-gray-300">{item.q}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{item.a}</p>
      </CardContent>
    </Card>
  ));

  return (
    <div className="max-w-2xl mx-auto">
      <AnimatedList
        items={faqItems}
        showGradients={true}
        enableArrowNavigation={true}
        displayScrollbar={true}
      />
    </div>
  );
};

const TerminalContent = ({ isDarkMode, onSound, onOpenWindow, onSwitchToNormal, onToggleTheme }) => {
  const [history, setHistory] = useState([
    {
      type: 'output',
      lines: [
        "swapnil.os v2.0 — interactive shell",
        "Type 'help' for available commands, or click a quick command below."
      ]
    }
  ]);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const COMMAND_LIST = [
    'help', 'whoami', 'education', 'experience', 'projects',
    'skills', 'links', 'open', 'resume', 'normal', 'theme', 'clear', 'echo'
  ];

  const runCommand = (raw) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    if (onSound) onSound();

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(' ');

    setCmdHistory(prev => [trimmed, ...prev]);
    setHistoryIndex(-1);

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    let lines = [];

    switch (cmd) {
      case 'help':
        lines = [
          "Available commands:",
          "  whoami        - profile, degree & focus",
          "  education     - university & CGPA",
          "  experience    - internship history",
          "  projects      - list featured repositories",
          "  skills        - technical skills breakdown",
          "  links         - GitHub, LinkedIn, LeetCode & contact",
          "  open <window> - open window (about | work | links | faq | contact)",
          "  resume        - open resume PDF in a new tab",
          "  normal        - switch to Normal scrolling portfolio",
          "  theme         - toggle dark / light theme",
          "  clear         - clear terminal output"
        ];
        break;

      case 'whoami':
        lines = [
          "Swapnil Negi",
          "Role:      Full-Stack, Systems & AI Developer",
          "Location:  Dehradun, Uttarakhand, India",
          `Education: ${EDUCATION_DATA.degree} @ ${EDUCATION_DATA.institution} (${EDUCATION_DATA.cgpa})`,
          "Focus:     Go, P2P networking, distributed search, React/Node.js, Computer Vision"
        ];
        break;

      case 'education':
        lines = [
          `${EDUCATION_DATA.institution}`,
          `${EDUCATION_DATA.degree} (${EDUCATION_DATA.period})`,
          `${EDUCATION_DATA.cgpa}`
        ];
        break;

      case 'experience':
        lines = EXPERIENCE_DATA.flatMap(job => [
          `${job.role} @ ${job.company} (${job.date}) — ${job.location}`,
          ...job.highlights.map(h => `  • ${h}`)
        ]);
        break;

      case 'projects':
        lines = PROJECTS_DATA.flatMap((p, idx) => [
          `[${idx + 1}] ${p.title}`,
          `    ${p.summary}`,
          `    Stack: ${p.tags.join(', ')}`,
          `    Repo:  ${p.github}${p.demo ? ` | Demo: ${p.demo}` : ''}`
        ]);
        break;

      case 'skills':
        lines = SKILL_GROUPS.map(g => `${g.category.padEnd(20, ' ')} : ${g.items.join(', ')}`);
        break;

      case 'links':
        lines = [
          "Email:    swapnilnegi06@gmail.com",
          "Phone:    +91 9149177159",
          ...PROFILE_LINKS.map(l => `${l.label.padEnd(9, ' ')} : ${l.href}`)
        ];
        break;

      case 'open': {
        const target = arg.toLowerCase();
        if (!target) {
          lines = ["Usage: open <about|work|links|faq|contact>"];
        } else if (onOpenWindow(target)) {
          lines = [`Opened '${target}' window.`];
        } else {
          lines = [`Unknown window '${arg}'. Try: about, work, links, faq, contact.`];
        }
        break;
      }

      case 'resume':
        window.open(`${process.env.PUBLIC_URL}/resume.pdf`, '_blank', 'noopener,noreferrer');
        lines = ["Opening /resume.pdf in a new tab..."];
        break;

      case 'normal':
        lines = ["Switching to Normal scrolling mode..."];
        setTimeout(() => onSwitchToNormal(), 150);
        break;

      case 'theme':
        onToggleTheme();
        lines = [`Switched to ${isDarkMode ? 'light' : 'dark'} theme.`];
        break;

      case 'echo':
        lines = [arg];
        break;

      default:
        lines = [`command not found: ${cmd}. Type 'help' for available commands.`];
    }

    setHistory(prev => [
      ...prev,
      { type: 'command', text: trimmed },
      { type: 'output', lines }
    ]);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      runCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIndex = Math.min(historyIndex + 1, cmdHistory.length - 1);
      setHistoryIndex(nextIndex);
      setInput(cmdHistory[nextIndex]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        const nextIndex = historyIndex - 1;
        setHistoryIndex(nextIndex);
        setInput(cmdHistory[nextIndex]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const val = input.trim().toLowerCase();
      if (!val) return;
      const match = COMMAND_LIST.find(c => c.startsWith(val));
      if (match) setInput(match + (match === 'open' ? ' ' : ''));
    }
  };

  const quickCommands = ['whoami', 'projects', 'skills', 'open work', 'resume', 'normal'];

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className={cn(
        "h-full flex flex-col rounded-xl border p-4 font-mono text-xs sm:text-sm cursor-text",
        isDarkMode
          ? "bg-black/60 border-white/10 text-gray-200"
          : "bg-slate-950/90 border-black/20 text-gray-100"
      )}
    >
      {/* Quick Command Chips */}
      <div className="flex flex-wrap gap-1.5 pb-3 mb-3 border-b border-white/10" onClick={(e) => e.stopPropagation()}>
        {quickCommands.map(cmd => (
          <button
            key={cmd}
            onClick={() => runCommand(cmd)}
            className="px-2.5 py-1 rounded-md text-[11px] bg-white/10 hover:bg-white/20 text-gray-200 transition-colors"
          >
            $ {cmd}
          </button>
        ))}
      </div>

      {/* Output Log */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-1">
        {history.map((entry, idx) => (
          <div key={idx} className="space-y-1">
            {entry.type === 'command' ? (
              <div className="flex items-center gap-2 text-gray-400">
                <span className="text-gray-300 font-semibold">swapnil@os:~$</span>
                <span className="text-white">{entry.text}</span>
              </div>
            ) : (
              <div className="space-y-0.5 text-gray-300 whitespace-pre-wrap break-words leading-relaxed">
                {entry.lines.map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </div>
            )}
          </div>
        ))}

        {/* Active Prompt */}
        <div className="flex items-center gap-2 pt-1">
          <span className="text-gray-300 font-semibold shrink-0">swapnil@os:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            spellCheck={false}
            autoComplete="off"
            aria-label="Terminal command input"
            placeholder="type a command..."
            className="flex-1 bg-transparent outline-none text-white placeholder:text-gray-500 caret-white"
          />
        </div>
        <div ref={bottomRef} />
      </div>
    </div>
  );
};

export default Y2KDesktopPortfolio;
