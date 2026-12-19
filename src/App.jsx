import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Sun,
  Moon,
  Menu,
  X,
  ArrowUp,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Phone,
  Copy,
  Check,
  Terminal as TerminalIcon,
  Sparkles,
  Award,
  Code2,
  Palette,
  Cpu,
  Send,
  ChevronRight,
  Layers,
  Activity,
  Trophy,
  GraduationCap,
  Users,
  Compass,
  Play,
  RotateCcw,
  Plus,
  Minus,
  CheckCircle2,
  AlertCircle,
  Zap,
  Globe,
  Camera
} from 'lucide-react';
import profileImage from './assets/radha-upadhye.webp';

// ============================================================================
// 1. DATA & CONSTANTS FOR RADHA UPADHYE
// ============================================================================

const STUDENT = {
  name: 'Radha Upadhye',
  brand: 'RADHA.DEV',
  roleCycle: [
    'AI Engineering Student',
    'Aspiring UI/UX Designer',
    'Full-Stack Web Learner',
    'National Badminton Player'
  ],
  email: 'aaaaaaaaaaaa@gmail.com',
  phone: '+91 8080314444',
  phoneRaw: '+918080314444',
  linkedin:
    'https://www.linkedin.com/in/radha-upadhye-17482644b?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  github: 'https://github.com/radha-upadhye',
  photo: profileImage,
  collegeYear: 'FY AI Engineering',
  school: 'Jawahar Navodaya Vidyalaya (JNV)',
  marks10: '93.40%',
  marks12: '80.00%',
  dreamCompany: 'Google',
  goal: 'UI/UX Designer'
};

const SKILLS_DATA = [
  { name: 'HTML5', level: 92, category: 'Frontend', tag: 'Semantic & A11y', icon: 'code' },
  { name: 'CSS3 & Tailwind', level: 88, category: 'Frontend', tag: '3D & Responsive', icon: 'palette' },
  { name: 'JavaScript (ES6+)', level: 84, category: 'Frontend', tag: 'DOM & Async', icon: 'zap' },
  { name: 'React.js', level: 80, category: 'Frontend', tag: 'Hooks & SPA', icon: 'layers' },
  { name: 'Node.js', level: 75, category: 'Backend & Core', tag: 'REST & Express', icon: 'cpu' },
  { name: 'DSA', level: 78, category: 'Backend & Core', tag: 'Arrays, Trees, Graphs', icon: 'activity' },
  { name: 'UI/UX Design & Wireframing', level: 86, category: 'Design', tag: 'Figma & User Flows', icon: 'palette' },
  { name: 'Responsive Prototyping', level: 85, category: 'Design', tag: 'Design Systems', icon: 'sparkles' }
];

const PROJECTS_DATA = [
  {
    id: 'aerohud',
    title: 'AeroHUD — Drone Club Telemetry Dashboard',
    shortDesc:
      'A high-contrast emerald ground-station interface designed for the College Drone Club to monitor live battery, altitude, wind speed, and GPS lock.',
    categories: ['UI/UX', 'React'],
    tech: ['React', 'Tailwind CSS', 'UI/UX', 'SVG Telemetry'],
    github: 'https://github.com/radha-upadhye/aerohud-drone-ui',
    uxDecisions: [
      'Used high-contrast neon mint on obsidian dark surfaces for outdoor sunlight readability during field tests.',
      'Grouped critical flight safety alerts (battery & GPS lock) in the top-left F-pattern focal zone.',
      'Designed large 48px touch targets for gloved tablet operation on the flying field.'
    ],
    accent: 'from-emerald-500/20 to-teal-500/10'
  },
  {
    id: 'shuttlepulse',
    title: 'ShuttlePulse — Badminton Match Analytics',
    shortDesc:
      'Interactive rally & score tracker inspired by national-level badminton tournaments, featuring live set scoring, smash-rate tracking, and momentum visuals.',
    categories: ['React', 'JavaScript'],
    tech: ['React', 'JavaScript', 'CSS3', 'State Analytics'],
    github: 'https://github.com/radha-upadhye/shuttlepulse-analytics',
    uxDecisions: [
      'One-tap point logging designed for courtside coaches and players between rallies.',
      'Color-coded serve indicator and automatic deuce/game-point highlight.',
      'Instant win-probability momentum bar to visualize match turning points.'
    ],
    accent: 'from-green-500/20 to-lime-500/10'
  },
  {
    id: 'gdghub',
    title: 'GDG Campus Hub — Event & RSVP Portal',
    shortDesc:
      'Single-page event discovery and RSVP platform built for college club members to explore GDG workshops, AI study jams, and hackathons.',
    categories: ['React', 'Node.js', 'UI/UX'],
    tech: ['React', 'Node.js', 'UI/UX', 'REST API'],
    github: 'https://github.com/radha-upadhye/gdg-campus-hub',
    uxDecisions: [
      'Frictionless 1-click RSVP flow with instant seat-counter feedback.',
      'Clear track tags (AI/ML, Web, UI/UX) so first-year students can filter beginner-friendly sessions.',
      'Mobile-first card hierarchy optimized for quick sharing in college WhatsApp groups.'
    ],
    accent: 'from-teal-500/20 to-emerald-500/10'
  },
  {
    id: 'algoflow',
    title: 'AlgoFlow — DSA Visual Playground',
    shortDesc:
      'Interactive sorting and array algorithm visualizer helping first-year engineering students grasp DSA concepts through step-by-step animated bars.',
    categories: ['JavaScript', 'UI/UX'],
    tech: ['JavaScript', 'DSA', 'HTML5', 'UI/UX'],
    github: 'https://github.com/radha-upadhye/algoflow-dsa',
    uxDecisions: [
      'Visual color encoding: emerald for sorted elements, bright lime for active comparisons.',
      'Minimalist control deck with instant shuffle and step execution to reduce cognitive load.',
      'Live comparison counter so learners intuitively feel time complexity differences.'
    ],
    accent: 'from-lime-500/20 to-green-500/10'
  }
];

const TIMELINE_DATA = [
  {
    period: '2025 — Present',
    title: 'B.Tech in Artificial Intelligence (1st Year)',
    org: 'Engineering College • Active in GDG & Drone Club',
    badge: 'Current',
    description:
      'Building a strong foundation in AI, Data Structures & Algorithms, and Full-Stack Web Development while actively contributing to Google Developer Groups (GDG) workshops and designing telemetry UIs for the College Drone Club.',
    icon: GraduationCap
  },
  {
    period: 'National Level',
    title: 'National-Level Badminton Player',
    org: 'Inter-State & National Championships',
    badge: 'Achievement',
    description:
      'Competed at the national level in badminton. The sport instilled razor-sharp focus, split-second decision-making, discipline, and resilience—qualities I bring directly into UI/UX design and engineering.',
    icon: Trophy
  },
  {
    period: 'Class 12th • 80.00%',
    title: 'Higher Secondary Education (Science)',
    org: 'Jawahar Navodaya Vidyalaya (JNV)',
    badge: '80.00%',
    description:
      'Completed senior secondary schooling in the residential JNV ecosystem, balancing rigorous PCM academics with national sports training and peer leadership.',
    icon: Award
  },
  {
    period: 'Class 10th • 93.40%',
    title: 'Secondary School Education',
    org: 'Jawahar Navodaya Vidyalaya (JNV)',
    badge: '93.40%',
    description:
      'Achieved 93.40% distinction at JNV, developing early curiosity for logical problem-solving, visual storytelling, and technology.',
    icon: Sparkles
  }
];

const TESTIMONIALS_DATA = [
  {
    quote:
      'Radha brings a rare mix of first-year curiosity and mature UI/UX intuition. Her wireframes for our GDG Campus Study Jam portal were clean, accessible, and immediately ready for React implementation.',
    author: 'Aarav Kulkarni',
    role: 'GDG Campus Senior Lead',
    tag: 'GDG Club'
  },
  {
    quote:
      'When we needed a daylight-readable telemetry interface for our quadcopter ground station, Radha stepped up and designed AeroHUD. She listens carefully to hardware constraints and turns them into sleek interfaces.',
    author: 'Rohan Deshmukh',
    role: 'Coordinator, College Drone Club',
    tag: 'Drone Club'
  },
  {
    quote:
      'Coaching Radha to the national level showed me her extraordinary composure under pressure. She reads the court two shots ahead—the exact same strategic mindset that makes her stand out in tech.',
    author: 'Coach Vikram Patil',
    role: 'Badminton Coach',
    tag: 'National Sports'
  }
];

// ============================================================================
// 2. REUSABLE 3D & ANIMATION COMPONENTS
// ============================================================================

/**
 * Interactive 3D Spatial Background Canvas
 * Renders a 3D perspective wireframe icosahedron + depth-sorted glowing emerald
 * particle network that smoothly reacts to mouse movement and scroll position.
 */
const Spatial3DBackground = ({ isDark }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollY = window.scrollY;

    // Generate 3D floating particles
    const particleCount = window.innerWidth < 768 ? 38 : 70;
    const particles = Array.from({ length: particleCount }, () => ({
      x: (Math.random() - 0.5) * 1400,
      y: (Math.random() - 0.5) * 1000,
      z: Math.random() * 900 + 100,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      vz: (Math.random() - 0.5) * 0.4,
      size: Math.random() * 2.2 + 1
    }));

    // 3D Octahedron / Crystal Wireframe vertices
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVerts = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
    ];
    const scale = 150;
    const verts = rawVerts.map(([x, y, z]) => ({ x: x * scale, y: y * scale, z: z * scale }));
    const edges = [];
    for (let i = 0; i < verts.length; i++) {
      for (let j = i + 1; j < verts.length; j++) {
        const dx = rawVerts[i][0] - rawVerts[j][0];
        const dy = rawVerts[i][1] - rawVerts[j][1];
        const dz = rawVerts[i][2] - rawVerts[j][2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 2.1) edges.push([i, j]);
      }
    }

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    const handleMouseMove = (e) => {
      mouse.targetX = (e.clientX / width - 0.5) * 2;
      mouse.targetY = (e.clientY / height - 0.5) * 2;
    };
    const handleScroll = () => {
      scrollY = window.scrollY;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll, { passive: true });

    let angle = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;
      angle += 0.0035;

      const rotY = angle + mouse.x * 0.65;
      const rotX = angle * 0.6 + mouse.y * 0.45 + scrollY * 0.0005;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const focal = 650;
      const cx = width * 0.5;
      const cy = height * 0.5;

      // 1. Draw rotating 3D wireframe icosahedron in background
      const projectedVerts = verts.map((v) => {
        // Rotate Y
        let x1 = v.x * cosY - v.z * sinY;
        let z1 = v.z * cosY + v.x * sinY;
        // Rotate X
        let y2 = v.y * cosX - z1 * sinX;
        let z2 = z1 * cosX + v.y * sinX;

        const zDepth = z2 + 650;
        const pScale = focal / zDepth;
        return {
          x: cx + width * 0.22 + x1 * pScale,
          y: cy - 40 + y2 * pScale
        };
      });

      ctx.strokeStyle = isDark ? 'rgba(74, 222, 128, 0.14)' : 'rgba(21, 128, 61, 0.12)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      edges.forEach(([i, j]) => {
        ctx.moveTo(projectedVerts[i].x, projectedVerts[i].y);
        ctx.lineTo(projectedVerts[j].x, projectedVerts[j].y);
      });
      ctx.stroke();

      // 2. Update & project 3D particle network
      const projected = [];
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.z += p.vz;

        if (p.x > 700) p.x = -700;
        if (p.x < -700) p.x = 700;
        if (p.y > 500) p.y = -500;
        if (p.y < -500) p.y = 500;
        if (p.z > 1000) p.z = 120;
        if (p.z < 120) p.z = 1000;

        // Subtle camera parallax
        const px = p.x + mouse.x * 80;
        const py = p.y + mouse.y * 60 - (scrollY % 1000) * 0.15;
        const pScale = focal / p.z;
        const sx = cx + px * pScale;
        const sy = cy + py * pScale;

        projected.push({ sx, sy, pScale, z: p.z, size: p.size });

        const alpha = Math.max(0.08, Math.min(0.8, (1 - p.z / 1100) * 0.9));
        ctx.fillStyle = isDark
          ? `rgba(74, 222, 128, ${alpha})`
          : `rgba(22, 163, 74, ${alpha * 0.7})`;
        ctx.beginPath();
        ctx.arc(sx, sy, Math.max(0.8, p.size * pScale), 0, Math.PI * 2);
        ctx.fill();
      }

      // Connect nearby particles
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dx = projected[i].sx - projected[j].sx;
          const dy = projected[i].sy - projected[j].sy;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            const lineAlpha = (1 - dist / 130) * (isDark ? 0.18 : 0.13);
            ctx.strokeStyle = isDark
              ? `rgba(52, 211, 153, ${lineAlpha})`
              : `rgba(21, 128, 61, ${lineAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(projected[i].sx, projected[i].sy);
            ctx.lineTo(projected[j].sx, projected[j].sy);
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
    />
  );
};

/**
 * Reusable 3D Tilt & Specular Glare Card
 */
const TiltCard = ({ children, className = '', isDark = true, intensity = 10 }) => {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -intensity;
    const rotateY = ((x - centerX) / centerX) * intensity;

    setTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
        2
      )}deg) translateZ(8px) scale3d(1.015, 1.015, 1.015)`
    );
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 1
    });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale3d(1,1,1)');
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transition: 'transform 220ms cubic-bezier(0.23, 1, 0.32, 1)',
        transformStyle: 'preserve-3d'
      }}
      className={`relative overflow-hidden rounded-2xl border backdrop-blur-md ${
        isDark
          ? 'bg-[#0c1f13]/80 border-emerald-500/20 shadow-[0_12px_40px_rgba(0,0,0,0.45)] hover:border-emerald-400/45'
          : 'bg-white/90 border-emerald-200/90 shadow-[0_12px_36px_rgba(21,128,61,0.08)] hover:border-emerald-400/70'
      } ${className}`}
    >
      {/* Dynamic Radial Specular Glare */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: glare.opacity,
          background: isDark
            ? `radial-gradient(circle 280px at ${glare.x}% ${glare.y}%, rgba(74, 222, 128, 0.16), transparent 70%)`
            : `radial-gradient(circle 280px at ${glare.x}% ${glare.y}%, rgba(34, 197, 94, 0.14), transparent 70%)`
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};

/**
 * Scroll Reveal Wrapper using IntersectionObserver
 */
const Reveal = ({ children, delay = 0, className = '' }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`
      }}
      className={`transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
    >
      {children}
    </div>
  );
};

// ============================================================================
// 3. PROJECT MOCKUPS & LIVE INTERACTIVE MODAL WIDGETS
// ============================================================================

const ProjectVisualMockup = ({ projectId, isDark }) => {
  if (projectId === 'aerohud') {
    return (
      <div
        className={`relative h-44 w-full rounded-xl overflow-hidden border p-3 flex flex-col justify-between ${
          isDark ? 'bg-[#051209] border-emerald-500/25' : 'bg-[#071a0e] border-emerald-600/30'
        }`}
      >
        <div className="flex items-center justify-between text-[10px] font-mono text-emerald-400">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            DRONE_01 // GPS LOCK
          </span>
          <span>BAT 88%</span>
        </div>
        <svg viewBox="0 0 240 80" className="w-full h-20">
          <defs>
            <linearGradient id="hudGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4ade80" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#4ade80" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 60 Q 40 20, 80 42 T 160 28 T 240 18 L 240 80 L 0 80 Z"
            fill="url(#hudGrad)"
          />
          <path
            d="M0 60 Q 40 20, 80 42 T 160 28 T 240 18"
            fill="none"
            stroke="#4ade80"
            strokeWidth="2.5"
          />
          <circle cx="160" cy="28" r="4" fill="#86efac" />
          <line x1="160" y1="28" x2="160" y2="75" stroke="#4ade80" strokeDasharray="3 3" strokeOpacity="0.5" />
        </svg>
        <div className="grid grid-cols-3 gap-2 text-[10px] font-mono text-emerald-200/90">
          <div className="bg-emerald-950/70 rounded px-2 py-1 border border-emerald-500/20">ALT: 42.5m</div>
          <div className="bg-emerald-950/70 rounded px-2 py-1 border border-emerald-500/20">SPD: 11 m/s</div>
          <div className="bg-emerald-950/70 rounded px-2 py-1 border border-emerald-500/20">SIG: 98%</div>
        </div>
      </div>
    );
  }

  if (projectId === 'shuttlepulse') {
    return (
      <div
        className={`relative h-44 w-full rounded-xl overflow-hidden border p-3 flex flex-col justify-between ${
          isDark ? 'bg-[#051209] border-emerald-500/25' : 'bg-[#071a0e] border-emerald-600/30'
        }`}
      >
        <div className="flex justify-between items-center text-[10px] font-mono text-emerald-400">
          <span>COURT 01 • SET 2</span>
          <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300">LIVE RALLY</span>
        </div>
        <div className="flex items-center justify-around my-1">
          <div className="text-center">
            <div className="text-[10px] font-mono text-emerald-300/70">RADHA</div>
            <div className="text-3xl font-black text-emerald-400 font-mono">19</div>
          </div>
          <div className="text-xs font-mono text-emerald-500/70">VS</div>
          <div className="text-center">
            <div className="text-[10px] font-mono text-emerald-300/70">OPPONENT</div>
            <div className="text-3xl font-black text-white/80 font-mono">15</div>
          </div>
        </div>
        <div className="space-y-1">
          <div className="flex justify-between text-[10px] font-mono text-emerald-300/80">
            <span>WIN MOMENTUM</span>
            <span>74%</span>
          </div>
          <div className="h-2 w-full bg-emerald-950 rounded-full overflow-hidden">
            <div className="h-full w-[74%] bg-gradient-to-r from-emerald-500 to-lime-400 rounded-full" />
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'gdghub') {
    return (
      <div
        className={`relative h-44 w-full rounded-xl overflow-hidden border p-3 flex flex-col justify-between ${
          isDark ? 'bg-[#051209] border-emerald-500/25' : 'bg-[#071a0e] border-emerald-600/30'
        }`}
      >
        <div className="flex items-center justify-between text-[10px] font-mono text-emerald-400">
          <span>GDG ON CAMPUS</span>
          <span>3 UPCOMING</span>
        </div>
        <div className="space-y-2">
          {[
            { name: 'UI/UX Design Sprint', seats: '42/50' },
            { name: 'AI & Gemini Study Jam', seats: '68/80' }
          ].map((ev) => (
            <div
              key={ev.name}
              className="flex items-center justify-between bg-emerald-950/70 border border-emerald-500/20 rounded-lg px-2.5 py-2"
            >
              <div>
                <div className="text-xs font-semibold text-white">{ev.name}</div>
                <div className="text-[10px] font-mono text-emerald-400">{ev.seats} RSVPs</div>
              </div>
              <span className="text-[10px] font-mono px-2 py-1 rounded bg-emerald-500 text-emerald-950 font-bold">
                RSVP
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // AlgoFlow
  return (
    <div
      className={`relative h-44 w-full rounded-xl overflow-hidden border p-3 flex flex-col justify-between ${
        isDark ? 'bg-[#051209] border-emerald-500/25' : 'bg-[#071a0e] border-emerald-600/30'
      }`}
    >
      <div className="flex justify-between text-[10px] font-mono text-emerald-400">
        <span>BUBBLE_SORT.JS</span>
        <span>O(n²) VISUALIZER</span>
      </div>
      <div className="flex items-end justify-center gap-1.5 h-24 pt-2">
        {[35, 70, 48, 92, 58, 82, 40, 98, 65].map((h, idx) => (
          <div
            key={idx}
            style={{ height: `${h}%` }}
            className={`w-4 rounded-t-sm transition-all ${
              idx === 3 || idx === 7
                ? 'bg-lime-400 shadow-[0_0_12px_rgba(163,230,53,0.7)]'
                : 'bg-emerald-500/75'
            }`}
          />
        ))}
      </div>
      <div className="text-[10px] font-mono text-emerald-300/70 flex justify-between">
        <span>ARRAY: [9]</span>
        <span>STATUS: SORTING...</span>
      </div>
    </div>
  );
};

/**
 * Interactive Mini-Widget inside the Project Live Preview Modal
 */
const ProjectLiveWidget = ({ projectId, isDark }) => {
  // AeroHUD State
  const [altitude, setAltitude] = useState(42);
  const [battery, setBattery] = useState(88);

  // ShuttlePulse State
  const [radhaScore, setRadhaScore] = useState(18);
  const [oppScore, setOppScore] = useState(15);

  // GDG Hub State
  const [rsvps, setRsvps] = useState({ sprint: false, ai: true });

  // AlgoFlow State
  const [bars, setBars] = useState([65, 30, 88, 45, 95, 52, 74, 38]);
  const [sortedIdx, setSortedIdx] = useState(0);

  if (projectId === 'aerohud') {
    return (
      <div className={`p-4 rounded-xl border ${isDark ? 'bg-[#051209] border-emerald-500/30' : 'bg-emerald-50/70 border-emerald-200'}`}>
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-mono font-semibold text-emerald-400">INTERACTIVE TELEMETRY SIMULATOR</span>
          <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400">
            ALT: {altitude}m • BAT: {battery}%
          </span>
        </div>
        <div className="space-y-3">
          <div>
            <label className="text-xs font-mono opacity-80 block mb-1">Adjust Drone Target Altitude ({altitude}m)</label>
            <input
              type="range"
              min="5"
              max="120"
              value={altitude}
              onChange={(e) => {
                setAltitude(Number(e.target.value));
                setBattery((b) => Math.max(20, 95 - Math.floor(Number(e.target.value) / 3)));
              }}
              className="w-full accent-emerald-500 cursor-pointer"
            />
          </div>
          <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs">
            <div className={`p-2 rounded-lg border ${isDark ? 'bg-emerald-950/60 border-emerald-500/20' : 'bg-white border-emerald-200'}`}>
              <div className="opacity-60 text-[10px]">STATUS</div>
              <div className="text-emerald-500 font-bold">{altitude > 90 ? 'HIGH ALT' : 'NOMINAL'}</div>
            </div>
            <div className={`p-2 rounded-lg border ${isDark ? 'bg-emerald-950/60 border-emerald-500/20' : 'bg-white border-emerald-200'}`}>
              <div className="opacity-60 text-[10px]">WIND</div>
              <div className="font-bold">8.4 km/h</div>
            </div>
            <div className={`p-2 rounded-lg border ${isDark ? 'bg-emerald-950/60 border-emerald-500/20' : 'bg-white border-emerald-200'}`}>
              <div className="opacity-60 text-[10px]">SATELLITES</div>
              <div className="font-bold text-emerald-500">14 LOCKED</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'shuttlepulse') {
    return (
      <div className={`p-4 rounded-xl border ${isDark ? 'bg-[#051209] border-emerald-500/30' : 'bg-emerald-50/70 border-emerald-200'}`}>
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-mono font-semibold text-emerald-400">LIVE BADMINTON SCOREBOARD</span>
          <button
            onClick={() => {
              setRadhaScore(0);
              setOppScore(0);
            }}
            className="text-xs font-mono flex items-center gap-1 text-emerald-400 hover:underline cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" /> Reset
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className={`p-3 rounded-xl border text-center ${isDark ? 'bg-emerald-950/50 border-emerald-500/25' : 'bg-white border-emerald-200'}`}>
            <div className="text-xs font-mono opacity-75">RADHA</div>
            <div className="text-3xl font-black font-mono text-emerald-500 my-1">{radhaScore}</div>
            <div className="flex justify-center gap-2">
              <button
                onClick={() => setRadhaScore((s) => Math.max(0, s - 1))}
                className="p-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/30 text-emerald-400 cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setRadhaScore((s) => s + 1)}
                className="p-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-emerald-950 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          <div className={`p-3 rounded-xl border text-center ${isDark ? 'bg-emerald-950/50 border-emerald-500/25' : 'bg-white border-emerald-200'}`}>
            <div className="text-xs font-mono opacity-75">OPPONENT</div>
            <div className="text-3xl font-black font-mono my-1">{oppScore}</div>
            <div className="flex justify-center gap-2">
              <button
                onClick={() => setOppScore((s) => Math.max(0, s - 1))}
                className="p-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/30 text-emerald-400 cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setOppScore((s) => s + 1)}
                className="p-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-emerald-950 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'gdghub') {
    return (
      <div className={`p-4 rounded-xl border ${isDark ? 'bg-[#051209] border-emerald-500/30' : 'bg-emerald-50/70 border-emerald-200'}`}>
        <div className="text-xs font-mono font-semibold text-emerald-400 mb-3">1-CLICK CAMPUS RSVP DEMO</div>
        <div className="space-y-2">
          {[
            { key: 'sprint', title: 'Figma to React UI/UX Sprint', date: 'Sat, 10:00 AM' },
            { key: 'ai', title: 'GDG Generative AI Study Jam', date: 'Wed, 4:30 PM' }
          ].map((ev) => (
            <div
              key={ev.key}
              className={`flex items-center justify-between p-2.5 rounded-lg border ${
                isDark ? 'bg-emerald-950/50 border-emerald-500/20' : 'bg-white border-emerald-200'
              }`}
            >
              <div>
                <div className="text-xs font-semibold">{ev.title}</div>
                <div className="text-[11px] font-mono opacity-70">{ev.date}</div>
              </div>
              <button
                onClick={() => setRsvps((prev) => ({ ...prev, [ev.key]: !prev[ev.key] }))}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition cursor-pointer ${
                  rsvps[ev.key]
                    ? 'bg-emerald-500 text-emerald-950'
                    : 'border border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/15'
                }`}
              >
                {rsvps[ev.key] ? '✓ Registered' : 'RSVP Now'}
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // AlgoFlow Interactive Sort Step
  const handleStepSort = () => {
    const arr = [...bars];
    let swapped = false;
    for (let i = 0; i < arr.length - 1; i++) {
      if (arr[i] > arr[i + 1]) {
        [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
        setSortedIdx(i + 1);
        swapped = true;
        break;
      }
    }
    if (!swapped) setSortedIdx(arr.length);
    setBars(arr);
  };

  const handleShuffle = () => {
    setBars(Array.from({ length: 8 }, () => Math.floor(Math.random() * 75) + 20));
    setSortedIdx(0);
  };

  return (
    <div className={`p-4 rounded-xl border ${isDark ? 'bg-[#051209] border-emerald-500/30' : 'bg-emerald-50/70 border-emerald-200'}`}>
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-mono font-semibold text-emerald-400">STEP-BY-STEP SORT PLAYGROUND</span>
        <div className="flex gap-2">
          <button
            onClick={handleShuffle}
            className="px-2.5 py-1 rounded-md text-xs font-mono border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10 cursor-pointer"
          >
            Shuffle
          </button>
          <button
            onClick={handleStepSort}
            className="px-2.5 py-1 rounded-md text-xs font-mono bg-emerald-500 text-emerald-950 font-bold hover:bg-emerald-400 flex items-center gap-1 cursor-pointer"
          >
            <Play className="w-3 h-3" /> Step Sort
          </button>
        </div>
      </div>
      <div className="flex items-end justify-center gap-2 h-24 pt-2">
        {bars.map((val, idx) => (
          <div key={idx} className="flex flex-col items-center gap-1 flex-1">
            <div
              style={{ height: `${val}%` }}
              className={`w-full rounded-t transition-all duration-300 ${
                idx === sortedIdx ? 'bg-lime-400' : 'bg-emerald-500'
              }`}
            />
            <span className="text-[10px] font-mono opacity-75">{val}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================================================
// 4. MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Theme state (Dark obsidian forest by default)
  const [isDark, setIsDark] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Profile photo state with optional local file override
  const [profilePhoto, setProfilePhoto] = useState(STUDENT.photo);
  const fileInputRef = useRef(null);

  // Typing animation state
  const [typedText, setTypedText] = useState('');
  const [roleIdx, setRoleIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Skills & Projects filter states
  const [skillFilter, setSkillFilter] = useState('All');
  const [projectFilter, setProjectFilter] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  // Scroll-triggered skill bar animation
  const skillsRef = useRef(null);
  const [skillsVisible, setSkillsVisible] = useState(false);

  // Interactive Terminal state
  const [termHistory, setTermHistory] = useState([
    {
      cmd: 'welcome',
      output:
        'Welcome to Radha Upadhye’s interactive CLI! Type "help" or click any quick-command chip above to explore.'
    }
  ]);
  const [termInput, setTermInput] = useState('');
  const termEndRef = useRef(null);

  // GitHub-style Heatmap state
  const [hoveredCell, setHoveredCell] = useState(null);
  const heatmapData = useMemo(() => {
    const cells = [];
    const totalDays = 140; // 20 weeks x 7 days
    const today = new Date();
    for (let i = totalDays - 1; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      // Deterministic pseudo-random commit count for consistent rendering
      const seed = (i * 17 + d.getDate() * 13 + d.getMonth() * 7) % 11;
      const count = seed < 3 ? 0 : seed < 6 ? 2 : seed < 9 ? 4 : 7;
      cells.push({
        id: `cell-${i}`,
        count,
        date: d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
      });
    }
    return cells;
  }, []);

  // Contact form & clipboard states
  const [copiedField, setCopiedField] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formErrors, setFormErrors] = useState({});
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Smooth scroll helper
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMobileMenuOpen(false);
  };

  // Back-to-top button visibility on scroll
  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Typing animation effect
  useEffect(() => {
    const currentRole = STUDENT.roleCycle[roleIdx];
    const speed = isDeleting ? 45 : 85;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        const next = currentRole.slice(0, typedText.length + 1);
        setTypedText(next);
        if (next === currentRole) {
          setTimeout(() => setIsDeleting(true), 1400);
        }
      } else {
        const next = currentRole.slice(0, typedText.length - 1);
        setTypedText(next);
        if (next === '') {
          setIsDeleting(false);
          setRoleIdx((prev) => (prev + 1) % STUDENT.roleCycle.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, roleIdx]);

  // Animate skill bars when scrolled into view
  useEffect(() => {
    const el = skillsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSkillsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const objectUrl = URL.createObjectURL(file);
      setProfilePhoto(objectUrl);
    }
  };

  // Working Resume Download (generates and downloads a clean styled HTML resume)
  const handleDownloadResume = () => {
    const resumeHTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>Radha Upadhye - Resume</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #062313; max-width: 800px; margin: 40px auto; padding: 0 24px; line-height: 1.6; }
  h1 { color: #15803d; margin-bottom: 4px; }
  h2 { color: #166534; border-bottom: 2px solid #bbf7d0; padding-bottom: 4px; margin-top: 24px; }
  .meta { color: #374151; font-size: 14px; }
  ul { padding-left: 20px; }
</style>
</head>
<body>
  <h1>Radha Upadhye</h1>
  <div class="meta">First-Year B.Tech Artificial Intelligence Student • Aspiring UI/UX Designer (Dream: Google)</div>
  <div class="meta">Email: ${STUDENT.email} | Phone: ${STUDENT.phone} | LinkedIn: ${STUDENT.linkedin}</div>

  <h2>Education</h2>
  <ul>
    <li><strong>B.Tech in Artificial Intelligence (1st Year)</strong> — Present</li>
    <li><strong>Class 12th (80.00%)</strong> — Jawahar Navodaya Vidyalaya (JNV)</li>
    <li><strong>Class 10th (93.40%)</strong> — Jawahar Navodaya Vidyalaya (JNV)</li>
  </ul>

  <h2>Technical & Design Skills</h2>
  <p>HTML5, CSS3 & Tailwind CSS, JavaScript (ES6+), React.js, Node.js, Data Structures & Algorithms (DSA), UI/UX Design, Wireframing & Responsive Prototyping.</p>

  <h2>Featured Projects</h2>
  <ul>
    <li><strong>AeroHUD — Drone Club Telemetry Dashboard</strong> (React, UI/UX): High-contrast ground station interface for college drone flights.</li>
    <li><strong>ShuttlePulse — Badminton Match Analytics</strong> (React, JavaScript): Live rally & score tracker with momentum analytics.</li>
    <li><strong>GDG Campus Hub</strong> (React, Node.js, UI/UX): Event discovery and RSVP portal for campus workshops.</li>
    <li><strong>AlgoFlow — DSA Visual Playground</strong> (JavaScript, UI/UX): Interactive sorting visualizer for first-year learners.</li>
  </ul>

  <h2>Achievements & Extracurriculars</h2>
  <ul>
    <li><strong>National-Level Badminton Player</strong> — Competed at national championships.</li>
    <li><strong>Google Developer Groups (GDG)</strong> — Active campus member.</li>
    <li><strong>College Drone Club</strong> — UI/UX & telemetry contributor.</li>
  </ul>
</body>
</html>`;
    const blob = new Blob([resumeHTML], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Radha_Upadhye_Resume.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Copy to clipboard helper
  const handleCopy = (text, field) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  // Interactive Terminal Command Processor
  const executeCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setTermHistory([]);
      setTermInput('');
      return;
    }

    const responses = {
      help: 'Available commands: about | skills | projects | clubs | achievements | dream | contact | clear',
      about:
        'Radha Upadhye — 1st-Year B.Tech Artificial Intelligence student. JNV alumnus (10th: 93.40%, 12th: 80%). Passionate about merging AI engineering with intuitive, human-centered UI/UX design.',
      skills:
        'Frontend: HTML5 (92%), CSS3 & Tailwind (88%), JavaScript (84%), React (80%) | Core: Node.js (75%), DSA (78%) | Design: UI/UX & Prototyping (86%)',
      projects:
        '1. AeroHUD (Drone Telemetry UI) | 2. ShuttlePulse (Badminton Analytics) | 3. GDG Campus Hub (Event RSVP) | 4. AlgoFlow (DSA Visualizer)',
      clubs:
        'Active member of Google Developer Groups (GDG) and the College Drone Club — collaborating on campus tech events & autonomous drone interfaces.',
      achievements:
        'National-Level Badminton Player • 93.40% in Class 10th (JNV) • 80% in Class 12th (JNV) • Building full-stack UI/UX projects in 1st year.',
      dream:
        'Career Goal: UI/UX Designer | Dream Company: Google — crafting accessible, delightful products used by billions.',
      contact: `Email: ${STUDENT.email} | Phone: ${STUDENT.phone} | LinkedIn: linkedin.com/in/radha-upadhye-17482644b`
    };

    const output =
      responses[cmd] ||
      `Command not found: "${cmd}". Type "help" to see all available commands.`;

    setTermHistory((prev) => [...prev, { cmd, output }]);
    setTermInput('');
    setTimeout(() => {
      termEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 50);
  };

  // Contact Form Validation & Submit
  const handleFormSubmit = (e) => {
    e.preventDefault();
    const errors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errors.message = 'Please write a short message (at least 10 characters).';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setFormSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  // Filtered lists
  const filteredSkills =
    skillFilter === 'All'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((s) => s.category === skillFilter);

  const filteredProjects =
    projectFilter === 'All'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.categories.includes(projectFilter));

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Projects', id: 'projects' },
    { label: 'Journey', id: 'journey' },
    { label: 'Terminal', id: 'terminal' },
    { label: 'Contact', id: 'contact' }
  ];

  return (
    <div
      className={`min-h-screen transition-colors duration-500 selection:bg-emerald-500 selection:text-emerald-950 ${
        isDark ? 'bg-[#040d07] text-[#ecfdf5]' : 'bg-[#f2fbf5] text-[#062313]'
      }`}
      style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif" }}
    >
      {/* Inline Keyframes for Floating 3D Depth & Rotating Border */}
      <style>{`
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px) translateZ(24px); }
          50% { transform: translateY(-9px) translateZ(36px); }
        }
        @keyframes floatReverse {
          0%, 100% { transform: translateY(0px) translateZ(20px); }
          50% { transform: translateY(8px) translateZ(32px); }
        }
        .animate-float-slow { animation: floatSlow 4.5s ease-in-out infinite; }
        .animate-float-reverse { animation: floatReverse 5.2s ease-in-out infinite; }
      `}</style>

      {/* Interactive 3D Spatial Background */}
      <Spatial3DBackground isDark={isDark} />

      {/* ====================================================================
          STICKY RESPONSIVE NAVBAR
         ==================================================================== */}
      <header
        className={`sticky top-0 z-40 backdrop-blur-xl border-b transition-colors ${
          isDark
            ? 'bg-[#040d07]/80 border-emerald-500/15'
            : 'bg-[#f2fbf5]/85 border-emerald-200/80'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand */}
          <button
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-2 font-mono font-bold text-lg tracking-tight cursor-pointer group"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_#4ade80] group-hover:scale-125 transition" />
            <span>
              RADHA<span className="text-emerald-500">.DEV</span>
            </span>
          </button>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition cursor-pointer ${
                  isDark
                    ? 'text-emerald-100/80 hover:text-emerald-300 hover:bg-emerald-500/10'
                    : 'text-emerald-950/80 hover:text-emerald-700 hover:bg-emerald-100/80'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5">
            {/* Availability Status Pill */}
            <div
              className={`hidden sm:flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono border ${
                isDark
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                  : 'bg-emerald-100 border-emerald-300 text-emerald-800'
              }`}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              Open to Internships
            </div>

            {/* Dark/Light Mode Toggle */}
            <button
              onClick={() => setIsDark(!isDark)}
              aria-label="Toggle Dark or Light Mode"
              className={`p-2 rounded-xl border transition cursor-pointer ${
                isDark
                  ? 'bg-emerald-950/70 border-emerald-500/25 text-emerald-300 hover:bg-emerald-900/70'
                  : 'bg-white border-emerald-200 text-emerald-800 hover:bg-emerald-50'
              }`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              className={`lg:hidden p-2 rounded-xl border transition cursor-pointer ${
                isDark
                  ? 'bg-emerald-950/70 border-emerald-500/25 text-emerald-300'
                  : 'bg-white border-emerald-200 text-emerald-800'
              }`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div
            className={`lg:hidden border-b px-4 py-4 space-y-1 ${
              isDark ? 'bg-[#07140c] border-emerald-500/20' : 'bg-white border-emerald-200'
            }`}
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isDark ? 'hover:bg-emerald-500/15 text-emerald-100' : 'hover:bg-emerald-50 text-emerald-950'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ==================================================================
            01 // HERO SECTION
           ================================================================== */}
        <section id="home" className="pt-12 pb-20 lg:pt-20 lg:pb-28">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-6">
              <div
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono border ${
                  isDark
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                    : 'bg-emerald-100/90 border-emerald-300 text-emerald-800'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
                <span>01 // FIRST-YEAR AI ENGINEERING • UI/UX DESIGNER</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
                Hi, I&apos;m{' '}
                <span className="bg-gradient-to-r from-emerald-400 via-green-400 to-lime-300 bg-clip-text text-transparent">
                  Radha Upadhye
                </span>
              </h1>

              {/* Animated Typing Text */}
              <div className="h-9 flex items-center text-lg sm:text-2xl font-mono font-semibold text-emerald-500">
                <span>&gt;&nbsp;{typedText}</span>
                <span className="inline-block w-2.5 h-6 ml-1 bg-emerald-400 animate-pulse" />
              </div>

              <p
                className={`text-base sm:text-lg max-w-2xl leading-relaxed ${
                  isDark ? 'text-emerald-100/80' : 'text-emerald-950/80'
                }`}
              >
                From my residential school roots at <strong>Jawahar Navodaya Vidyalaya (JNV)</strong> and competing
                as a <strong>National-Level Badminton Player</strong>, I am now a 1st-year{' '}
                <strong>B.Tech Artificial Intelligence</strong> student crafting clean, human-centered interfaces
                with React &amp; Node.js—on a mission to design products at <strong>Google</strong>.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={() => scrollToSection('projects')}
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-emerald-950 font-bold text-sm shadow-[0_8px_28px_rgba(34,197,94,0.35)] hover:shadow-[0_10px_35px_rgba(74,222,128,0.5)] transition flex items-center gap-2 cursor-pointer"
                >
                  View Projects <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className={`px-6 py-3.5 rounded-xl font-semibold text-sm border transition cursor-pointer ${
                    isDark
                      ? 'border-emerald-500/40 bg-emerald-950/60 hover:bg-emerald-900/70 text-emerald-200'
                      : 'border-emerald-300 bg-white hover:bg-emerald-50 text-emerald-900'
                  }`}
                >
                  Contact Me
                </button>
                <button
                  onClick={handleDownloadResume}
                  className={`px-5 py-3.5 rounded-xl font-semibold text-sm border transition flex items-center gap-2 cursor-pointer ${
                    isDark
                      ? 'border-emerald-500/25 hover:border-emerald-400/60 text-emerald-300 hover:bg-emerald-500/10'
                      : 'border-emerald-200 hover:border-emerald-400 text-emerald-800 hover:bg-emerald-100/60'
                  }`}
                >
                  <Download className="w-4 h-4" /> Resume
                </button>
              </div>
            </div>

            {/* Right Column — 3D Interactive Profile Card */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm">
                <TiltCard
                  isDark={isDark}
                  intensity={12}
                  className="p-3.5 ring-1 ring-emerald-400/50 shadow-[0_0_45px_rgba(16,185,129,0.28)]"
                >
                  <div className="relative group rounded-xl overflow-hidden aspect-[4/5] border-2 border-emerald-400/60 shadow-[inset_0_0_25px_rgba(16,185,129,0.25)] bg-[#04140b]">
                    <img
                      src={profilePhoto}
                      alt="Radha Upadhye — FY AI Engineering"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />

                    {/* Subtle emerald vignette for crisp badge readability */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#02100a]/90 via-transparent to-transparent" />

                    {/* Hover Camera Button for Optional Local Photo Override */}
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                      aria-label="Upload custom profile photo"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      title="Change profile photo"
                      className="absolute top-3 right-3 p-2.5 rounded-xl bg-[#02100a]/75 hover:bg-emerald-500 text-emerald-300 hover:text-emerald-950 border border-emerald-400/40 backdrop-blur-md opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all duration-200 shadow-lg cursor-pointer"
                    >
                      <Camera className="w-4 h-4" />
                    </button>

                    {/* Glassmorphic Overlay Badge at Bottom */}
                    <div className="absolute bottom-3 left-3 right-3 px-3.5 py-2.5 rounded-xl bg-[#02100a]/70 backdrop-blur-md border border-emerald-400/35 flex items-center justify-between shadow-lg">
                      <div>
                        <div className="text-sm font-bold text-white tracking-tight">
                          Radha Upadhye · FY AI Engineering
                        </div>
                        <div className="text-[11px] font-mono text-emerald-300">
                          JNV Alumna • UI/UX &amp; React
                        </div>
                      </div>
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399] shrink-0" />
                    </div>
                  </div>
                </TiltCard>

                {/* Floating 3D Depth Chips */}
                <div
                  className={`animate-float-slow hidden sm:flex items-center gap-2 absolute -top-4 -left-6 px-3.5 py-2 rounded-xl border backdrop-blur-md shadow-xl text-xs font-mono font-semibold ${
                    isDark
                      ? 'bg-[#061c11]/90 border-emerald-400/45 text-emerald-300'
                      : 'bg-white/95 border-emerald-300 text-emerald-800'
                  }`}
                >
                  <Trophy className="w-3.5 h-3.5 text-emerald-500" /> National Badminton
                </div>

                <div
                  className={`animate-float-reverse hidden sm:flex items-center gap-2 absolute top-1/2 -right-8 -translate-y-1/2 px-3.5 py-2 rounded-xl border backdrop-blur-md shadow-xl text-xs font-mono font-semibold ${
                    isDark
                      ? 'bg-[#061c11]/90 border-emerald-400/45 text-emerald-300'
                      : 'bg-white/95 border-emerald-300 text-emerald-800'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> Dream: Google UI/UX
                </div>

                <div
                  className={`animate-float-slow hidden sm:flex items-center gap-2 absolute -bottom-4 -left-4 px-3.5 py-2 rounded-xl border backdrop-blur-md shadow-xl text-xs font-mono font-semibold ${
                    isDark
                      ? 'bg-[#061c11]/90 border-emerald-400/45 text-emerald-300'
                      : 'bg-white/95 border-emerald-300 text-emerald-800'
                  }`}
                >
                  <Users className="w-3.5 h-3.5 text-emerald-500" /> GDG &amp; Drone Club
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================
            02 // ABOUT ME (3D BENTO GRID)
           ================================================================== */}
        <section id="about" className="py-16 lg:py-24">
          <Reveal>
            <div className="mb-10">
              <span className="font-mono text-xs uppercase tracking-widest text-emerald-500 font-semibold">
                02 // About Me
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold mt-1">
                Where AI Logic Meets Human-Centered Design
              </h2>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            <Reveal delay={50} className="lg:col-span-2">
              <TiltCard isDark={isDark} className="p-6 h-full">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold mb-2">My Story &amp; JNV Foundation</h3>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-emerald-100/75' : 'text-emerald-950/75'}`}>
                  An alumna of <strong>Jawahar Navodaya Vidyalaya (JNV)</strong>—where I scored{' '}
                  <strong>93.40% in Class 10th</strong> and <strong>80% in Class 12th</strong>—I am currently a
                  first-year <strong>B.Tech Artificial Intelligence</strong> student. I love bridging algorithmic
                  problem-solving (DSA) with expressive, intuitive frontend experiences.
                </p>
              </TiltCard>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-2">
              <TiltCard isDark={isDark} className="p-6 h-full">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold mb-2">Dream: UI/UX Designer at Google</h3>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-emerald-100/75' : 'text-emerald-950/75'}`}>
                  My ultimate goal is to become a <strong>UI/UX Designer at Google</strong>. I obsess over clean
                  visual hierarchy, micro-interactions, and accessibility—designing interfaces that feel effortless
                  on both laptops and mobile screens.
                </p>
              </TiltCard>
            </Reveal>

            <Reveal delay={180} className="lg:col-span-2">
              <TiltCard isDark={isDark} className="p-6 h-full">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4">
                  <Trophy className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold mb-2">National-Level Badminton Edge</h3>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-emerald-100/75' : 'text-emerald-950/75'}`}>
                  Competing at the <strong>National Level in Badminton</strong> taught me rapid reflexes, calm
                  execution under pressure, and relentless practice—the same mindset I bring to every hackathon and
                  design critique.
                </p>
              </TiltCard>
            </Reveal>

            <Reveal delay={240} className="lg:col-span-2">
              <TiltCard isDark={isDark} className="p-6 h-full">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4">
                  <Users className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold mb-2">Campus Life: GDG &amp; Drone Club</h3>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-emerald-100/75' : 'text-emerald-950/75'}`}>
                  Outside lectures, I actively collaborate with seniors and peers in{' '}
                  <strong>Google Developer Groups (GDG)</strong> and the <strong>College Drone Club</strong>,
                  building event portals and ground-station telemetry interfaces.
                </p>
              </TiltCard>
            </Reveal>
          </div>
        </section>

        {/* ==================================================================
            03 // INTERACTIVE SKILLS SECTION
           ================================================================== */}
        <section id="skills" ref={skillsRef} className="py-16 lg:py-24">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-emerald-500 font-semibold">
                  03 // Technical &amp; Design Arsenal
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold mt-1">Skills &amp; Proficiency</h2>
              </div>

              {/* Category Filters */}
              <div className="flex flex-wrap gap-2">
                {['All', 'Frontend', 'Backend & Core', 'Design'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSkillFilter(cat)}
                    className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold transition cursor-pointer ${
                      skillFilter === cat
                        ? 'bg-emerald-500 text-emerald-950 shadow-[0_0_20px_rgba(34,197,94,0.4)]'
                        : isDark
                        ? 'bg-emerald-950/60 border border-emerald-500/20 text-emerald-200 hover:border-emerald-400/50'
                        : 'bg-white border border-emerald-200 text-emerald-900 hover:bg-emerald-50'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredSkills.map((skill, idx) => (
              <Reveal key={skill.name} delay={idx * 50}>
                <TiltCard isDark={isDark} className="p-5 h-full">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-emerald-500/15 text-emerald-400 font-semibold">
                      {skill.category}
                    </span>
                    <span className="font-mono text-sm font-bold text-emerald-500">{skill.level}%</span>
                  </div>
                  <h3 className="text-lg font-bold">{skill.name}</h3>
                  <p className={`text-xs font-mono mt-1 mb-4 ${isDark ? 'text-emerald-200/60' : 'text-emerald-800/70'}`}>
                    {skill.tag}
                  </p>
                  {/* Animated Progress Bar */}
                  <div
                    className={`h-2 w-full rounded-full overflow-hidden ${
                      isDark ? 'bg-emerald-950' : 'bg-emerald-100'
                    }`}
                  >
                    <div
                      style={{ width: skillsVisible ? `${skill.level}%` : '0%' }}
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-green-400 to-lime-400 transition-all duration-1000 ease-out"
                    />
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ==================================================================
            04 // FEATURED MINI-PROJECTS
           ================================================================== */}
        <section id="projects" className="py-16 lg:py-24">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-emerald-500 font-semibold">
                  04 // Featured Mini-Projects
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold mt-1">Built with Code &amp; Craft</h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {['All', 'React', 'UI/UX', 'Node.js', 'JavaScript'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setProjectFilter(tab)}
                    className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold transition cursor-pointer ${
                      projectFilter === tab
                        ? 'bg-emerald-500 text-emerald-950 shadow-[0_0_20px_rgba(34,197,94,0.4)]'
                        : isDark
                        ? 'bg-emerald-950/60 border border-emerald-500/20 text-emerald-200 hover:border-emerald-400/50'
                        : 'bg-white border border-emerald-200 text-emerald-900 hover:bg-emerald-50'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6">
            {filteredProjects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 80}>
                <TiltCard isDark={isDark} className="p-5 flex flex-col justify-between h-full">
                  <div>
                    <ProjectVisualMockup projectId={project.id} isDark={isDark} />
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full border ${
                            isDark
                              ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300'
                              : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                          }`}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-xl font-bold mt-3">{project.title}</h3>
                    <p
                      className={`text-sm mt-2 leading-relaxed ${
                        isDark ? 'text-emerald-100/75' : 'text-emerald-950/75'
                      }`}
                    >
                      {project.shortDesc}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 mt-5 pt-4 border-t border-emerald-500/15">
                    <button
                      onClick={() => setActiveProject(project)}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold text-xs font-mono flex items-center justify-center gap-2 transition cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" /> Live Preview
                    </button>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className={`py-2.5 px-4 rounded-xl border text-xs font-mono font-semibold flex items-center gap-2 transition ${
                        isDark
                          ? 'border-emerald-500/30 hover:bg-emerald-500/10 text-emerald-200'
                          : 'border-emerald-300 hover:bg-emerald-50 text-emerald-900'
                      }`}
                    >
                      <Github className="w-3.5 h-3.5" /> GitHub
                    </a>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ==================================================================
            05 // EDUCATION, CLUBS & ACHIEVEMENTS TIMELINE
           ================================================================== */}
        <section id="journey" className="py-16 lg:py-24">
          <Reveal>
            <div className="mb-10">
              <span className="font-mono text-xs uppercase tracking-widest text-emerald-500 font-semibold">
                05 // Education &amp; Milestones
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold mt-1">Journey &amp; Achievements</h2>
            </div>
          </Reveal>

          <div className="relative pl-6 sm:pl-8 border-l-2 border-emerald-500/30 space-y-6">
            {TIMELINE_DATA.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 80}>
                  <div className="relative">
                    <span className="absolute -left-[35px] sm:-left-[43px] top-5 w-4 h-4 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20" />
                    <TiltCard isDark={isDark} intensity={6} className="p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2 text-emerald-500 font-mono text-xs font-semibold">
                          <Icon className="w-4 h-4" />
                          <span>{item.period}</span>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                          {item.badge}
                        </span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold">{item.title}</h3>
                      <div className="text-xs font-mono text-emerald-500/90 mt-0.5 mb-2">{item.org}</div>
                      <p className={`text-sm leading-relaxed ${isDark ? 'text-emerald-100/75' : 'text-emerald-950/75'}`}>
                        {item.description}
                      </p>
                    </TiltCard>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* ==================================================================
            06 // INTERACTIVE TERMINAL
           ================================================================== */}
        <section id="terminal" className="py-16 lg:py-24">
          <Reveal>
            <div className="mb-8">
              <span className="font-mono text-xs uppercase tracking-widest text-emerald-500 font-semibold">
                06 // Interactive CLI
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold mt-1">Explore via Terminal</h2>
            </div>

            <div className="rounded-2xl overflow-hidden border border-emerald-500/30 bg-[#051008] text-emerald-100 shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
              {/* Terminal Top Bar */}
              <div className="px-4 py-3 bg-[#091c10] border-b border-emerald-500/20 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-400/80" />
                  <span className="w-3 h-3 rounded-full bg-yellow-400/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400" />
                  <span className="ml-2 text-xs font-mono text-emerald-300/80 flex items-center gap-1.5">
                    <TerminalIcon className="w-3.5 h-3.5" /> radha@ai-portfolio:~
                  </span>
                </div>
                <span className="text-[11px] font-mono text-emerald-400/70">bash</span>
              </div>

              {/* Quick Command Pills */}
              <div className="px-4 py-2.5 bg-[#07150c] border-b border-emerald-500/15 flex flex-wrap gap-2">
                {['help', 'about', 'skills', 'projects', 'clubs', 'achievements', 'dream', 'contact', 'clear'].map(
                  (cmd) => (
                    <button
                      key={cmd}
                      onClick={() => executeCommand(cmd)}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-emerald-500/10 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/25 transition cursor-pointer"
                    >
                      {cmd}
                    </button>
                  )
                )}
              </div>

              {/* Output Area */}
              <div className="p-4 sm:p-5 h-64 overflow-y-auto font-mono text-xs sm:text-sm space-y-3">
                {termHistory.map((entry, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="text-emerald-400">
                      <span className="text-lime-300">radha@ai-portfolio:~$</span> {entry.cmd}
                    </div>
                    <div className="text-emerald-100/85 pl-3 border-l-2 border-emerald-500/30 leading-relaxed">
                      {entry.output}
                    </div>
                  </div>
                ))}
                <div ref={termEndRef} />
              </div>

              {/* Input Row */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  executeCommand(termInput);
                }}
                className="px-4 py-3 bg-[#07150c] border-t border-emerald-500/20 flex items-center gap-2 font-mono text-sm"
              >
                <span className="text-lime-300 shrink-0">radha@ai-portfolio:~$</span>
                <input
                  type="text"
                  value={termInput}
                  onChange={(e) => setTermInput(e.target.value)}
                  placeholder='Type a command (e.g., "skills")...'
                  className="w-full bg-transparent outline-none text-emerald-100 placeholder:text-emerald-500/50"
                />
                <button
                  type="submit"
                  className="px-3 py-1 rounded-md bg-emerald-500 text-emerald-950 font-bold text-xs cursor-pointer"
                >
                  Run
                </button>
              </form>
            </div>
          </Reveal>
        </section>

        {/* ==================================================================
            07 // CODING ACTIVITY & TESTIMONIALS
           ================================================================== */}
        <section className="py-16 lg:py-24 space-y-14">
          {/* Coding Activity Heatmap */}
          <Reveal>
            <div className="mb-8">
              <span className="font-mono text-xs uppercase tracking-widest text-emerald-500 font-semibold">
                07 // Activity &amp; Endorsements
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold mt-1">Consistent Builder Momentum</h2>
            </div>

            <TiltCard isDark={isDark} intensity={5} className="p-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                {[
                  { label: 'Public Repos', val: '14+' },
                  { label: 'Yearly Commits', val: '420+' },
                  { label: 'Club Events', val: '12' },
                  { label: 'UI Prototypes', val: '18' }
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className={`p-3.5 rounded-xl border ${
                      isDark ? 'bg-emerald-950/50 border-emerald-500/20' : 'bg-emerald-50/70 border-emerald-200'
                    }`}
                  >
                    <div className="text-2xl font-extrabold font-mono text-emerald-500">{stat.val}</div>
                    <div className="text-xs font-mono opacity-75">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-semibold text-emerald-500">
                  GITHUB-STYLE CONTRIBUTION HEATMAP
                </span>
                <span className="text-xs font-mono opacity-80">
                  {hoveredCell ? `${hoveredCell.count} commits on ${hoveredCell.date}` : 'Hover cells to inspect'}
                </span>
              </div>

              <div className="overflow-x-auto pb-2">
                <div className="grid grid-flow-col grid-rows-7 gap-1.5 min-w-[480px]">
                  {heatmapData.map((cell) => {
                    const colorClass =
                      cell.count === 0
                        ? isDark
                          ? 'bg-emerald-950/80'
                          : 'bg-emerald-100'
                        : cell.count <= 2
                        ? 'bg-emerald-700/70'
                        : cell.count <= 5
                        ? 'bg-emerald-500'
                        : 'bg-lime-400';
                    return (
                      <div
                        key={cell.id}
                        onMouseEnter={() => setHoveredCell(cell)}
                        onMouseLeave={() => setHoveredCell(null)}
                        className={`w-3.5 h-3.5 rounded-sm ${colorClass} hover:scale-125 transition cursor-pointer`}
                      />
                    );
                  })}
                </div>
              </div>
            </TiltCard>
          </Reveal>

          {/* Testimonials */}
          <div className="grid md:grid-cols-3 gap-5">
            {TESTIMONIALS_DATA.map((item, idx) => (
              <Reveal key={item.author} delay={idx * 80}>
                <TiltCard isDark={isDark} className="p-6 h-full flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
                      {item.tag}
                    </span>
                    <p
                      className={`text-sm mt-4 leading-relaxed italic ${
                        isDark ? 'text-emerald-100/80' : 'text-emerald-950/80'
                      }`}
                    >
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-emerald-500/15">
                    <div className="font-bold text-sm">{item.author}</div>
                    <div className="text-xs font-mono text-emerald-500">{item.role}</div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ==================================================================
            08 // CONTACT SECTION
           ================================================================== */}
        <section id="contact" className="py-16 lg:py-24">
          <Reveal>
            <div className="mb-10">
              <span className="font-mono text-xs uppercase tracking-widest text-emerald-500 font-semibold">
                08 // Let&apos;s Connect
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold mt-1">Start a Conversation</h2>
            </div>
          </Reveal>

          <div className="grid lg:grid-cols-12 gap-8">
            {/* Contact Cards */}
            <div className="lg:col-span-5 space-y-4">
              {/* Email Card */}
              <TiltCard isDark={isDark} intensity={6} className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <a href={`mailto:${STUDENT.email}`} className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-mono opacity-70">EMAIL</div>
                      <div className="text-sm font-semibold truncate">{STUDENT.email}</div>
                    </div>
                  </a>
                  <button
                    onClick={() => handleCopy(STUDENT.email, 'email')}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 flex items-center gap-1 shrink-0 cursor-pointer"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copy
                      </>
                    )}
                  </button>
                </div>
              </TiltCard>

              {/* Phone Card */}
              <TiltCard isDark={isDark} intensity={6} className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <a href={`tel:${STUDENT.phoneRaw}`} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-mono opacity-70">PHONE</div>
                      <div className="text-sm font-semibold">{STUDENT.phone}</div>
                    </div>
                  </a>
                  <button
                    onClick={() => handleCopy(STUDENT.phone, 'phone')}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 flex items-center gap-1 shrink-0 cursor-pointer"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copy
                      </>
                    )}
                  </button>
                </div>
              </TiltCard>

              {/* LinkedIn & Resume */}
              <div className="grid grid-cols-2 gap-4">
                <a
                  href={STUDENT.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className={`p-4 rounded-2xl border flex items-center justify-center gap-2 font-semibold text-sm transition ${
                    isDark
                      ? 'bg-[#0c1f13]/80 border-emerald-500/20 hover:border-emerald-400 text-emerald-200'
                      : 'bg-white border-emerald-200 hover:border-emerald-400 text-emerald-900'
                  }`}
                >
                  <Linkedin className="w-4 h-4 text-emerald-500" /> LinkedIn
                </a>
                <button
                  onClick={handleDownloadResume}
                  className="p-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold text-sm flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  <Download className="w-4 h-4" /> Resume
                </button>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <TiltCard isDark={isDark} intensity={4} className="p-6 sm:p-8">
                {formSubmitted ? (
                  <div className="py-10 text-center space-y-3">
                    <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold">Message Sent!</h3>
                    <p className="text-sm opacity-80 max-w-md mx-auto">
                      Thank you for reaching out to Radha Upadhye. I&apos;ll get back to you soon!
                    </p>
                    <button
                      onClick={() => setFormSubmitted(false)}
                      className="mt-2 px-5 py-2 rounded-xl bg-emerald-500 text-emerald-950 font-bold text-xs font-mono cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4" noValidate>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-mono font-semibold mb-1.5">YOUR NAME</label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g., Priya Sharma"
                          className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition ${
                            isDark
                              ? 'bg-[#051209] border-emerald-500/25 focus:border-emerald-400 text-white'
                              : 'bg-emerald-50/40 border-emerald-200 focus:border-emerald-500 text-emerald-950'
                          }`}
                        />
                        {formErrors.name && (
                          <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" /> {formErrors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-mono font-semibold mb-1.5">EMAIL ADDRESS</label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="you@example.com"
                          className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition ${
                            isDark
                              ? 'bg-[#051209] border-emerald-500/25 focus:border-emerald-400 text-white'
                              : 'bg-emerald-50/40 border-emerald-200 focus:border-emerald-500 text-emerald-950'
                          }`}
                        />
                        {formErrors.email && (
                          <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" /> {formErrors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-semibold mb-1.5">MESSAGE</label>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Hi Radha, let's collaborate on a UI/UX or React project..."
                        className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition resize-none ${
                          isDark
                            ? 'bg-[#051209] border-emerald-500/25 focus:border-emerald-400 text-white'
                            : 'bg-emerald-50/40 border-emerald-200 focus:border-emerald-500 text-emerald-950'
                        }`}
                      />
                      {formErrors.message && (
                        <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" /> {formErrors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-emerald-950 font-bold text-sm flex items-center justify-center gap-2 shadow-[0_8px_25px_rgba(34,197,94,0.3)] transition cursor-pointer"
                    >
                      <Send className="w-4 h-4" /> Send Message
                    </button>
                  </form>
                )}
              </TiltCard>
            </div>
          </div>
        </section>
      </main>

      {/* ====================================================================
          FOOTER
         ==================================================================== */}
      <footer
        className={`relative z-10 border-t py-8 mt-8 ${
          isDark ? 'border-emerald-500/15 bg-[#030a05]/80' : 'border-emerald-200 bg-white/70'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono opacity-80">
          <div>
            © 2026 <strong className="text-emerald-500">Radha Upadhye</strong> • B.Tech AI &amp; UI/UX Portfolio
          </div>
          <div className="flex items-center gap-4">
            <a href={STUDENT.linkedin} target="_blank" rel="noreferrer" className="hover:text-emerald-400">
              LinkedIn
            </a>
            <a href={`mailto:${STUDENT.email}`} className="hover:text-emerald-400">
              Email
            </a>
            <button onClick={handleDownloadResume} className="hover:text-emerald-400 cursor-pointer">
              Resume
            </button>
          </div>
        </div>
      </footer>

      {/* ====================================================================
          FLOATING BACK TO TOP 3D BUTTON
         ==================================================================== */}
      {showBackToTop && (
        <button
          onClick={() => scrollToSection('home')}
          aria-label="Back to Top"
          className="fixed bottom-6 right-6 z-40 p-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-emerald-950 shadow-[0_10px_30px_rgba(34,197,94,0.45)] hover:-translate-y-1 transition cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* ====================================================================
          LIVE PROJECT PREVIEW MODAL
         ==================================================================== */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
          onClick={() => setActiveProject(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-xl rounded-2xl border p-6 shadow-2xl max-h-[90vh] overflow-y-auto ${
              isDark ? 'bg-[#08190e] border-emerald-500/35 text-emerald-50' : 'bg-white border-emerald-200 text-emerald-950'
            }`}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="text-xs font-mono text-emerald-500 font-semibold">LIVE INTERACTIVE PREVIEW</span>
                <h3 className="text-xl font-extrabold mt-0.5">{activeProject.title}</h3>
              </div>
              <button
                onClick={() => setActiveProject(null)}
                className="p-2 rounded-xl hover:bg-emerald-500/15 text-emerald-400 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Interactive Widget */}
            <ProjectLiveWidget projectId={activeProject.id} isDark={isDark} />

            {/* UX Decisions */}
            <div className="mt-5">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-500 mb-2">
                Key UI/UX Design Decisions
              </h4>
              <ul className="space-y-2 text-sm">
                {activeProject.uxDecisions.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2 opacity-90">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <a
                href={activeProject.github}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl border border-emerald-500/35 text-xs font-mono font-semibold flex items-center gap-2 hover:bg-emerald-500/10"
              >
                <Github className="w-4 h-4" /> View Source
              </a>
              <button
                onClick={() => setActiveProject(null)}
                className="px-5 py-2 rounded-xl bg-emerald-500 text-emerald-950 font-bold text-xs font-mono cursor-pointer"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
