import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useDragControls,
} from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  FaReact,
  FaNodeJs,
  FaDocker,
  FaAws,
  FaUser,
  FaFolder,
  FaEnvelope,
  FaGraduationCap,
  FaBriefcase,
  FaLayerGroup,
  FaWifi,
  FaBatteryThreeQuarters,
  FaSearch,
  FaImage,
} from "react-icons/fa";
import {
  SiTypescript,
  SiSpringboot,
  SiKubernetes,
  SiPostgresql,
} from "react-icons/si";

import { Journal, Calculator, appCss } from "./MacApps";

const DEVICON = "https://cdn.jsdelivr.net/npm/devicon@2.16.0/icons/";
const logos = {
  react: "react/react-original",
  ts: "typescript/typescript-original",
  node: "nodejs/nodejs-original",
  spring: "spring/spring-original",
  pg: "postgresql/postgresql-original",
  docker: "docker/docker-original",
  k8s: "kubernetes/kubernetes-plain",
  aws: "amazonwebservices/amazonwebservices-original-wordmark",
};
// Thumbnails: add public/desk/<id>.jpg (e.g. public/desk/react.jpg) to replace any generated cover

/* x and y are desktop positions in percent */
const files = [
  {
    id: "about",
    label: "About me",
    Icon: FaUser,
    c: ["#64D2FF", "#0A84FF"],
    x: 17,
    y: 22,
    text: "I’m Chathura Jayashan. I build clean, scalable systems from frontend to infrastructure.",
  },
  {
    id: "work",
    label: "SilverLine IT",
    Icon: FaBriefcase,
    c: ["#8E8E93", "#1D1D1F"],
    x: 11,
    y: 58,
    text: "Software Engineering Intern at SilverLine IT PVT Ltd.",
  },
  {
    id: "edu",
    label: "SLIIT",
    Icon: FaGraduationCap,
    c: ["#FFD60A", "#FF9F0A"],
    x: 27,
    y: 68,
    text: "BSc (Hons) in Information Technology, specializing in Software Engineering.",
  },
  {
    id: "projects",
    label: "Projects",
    Icon: FaFolder,
    c: ["#7DD3FC", "#2563EB"],
    x: 78,
    y: 20,
    text: "See what I’ve built.",
    action: "View projects",
  },
  {
    id: "react",
    label: "React",
    Icon: FaReact,
    c: ["#22D3EE", "#0E7490"],
    x: 35,
    y: 10,
    text: "Interfaces people see and touch.",
  },
  {
    id: "ts",
    label: "TypeScript",
    Icon: SiTypescript,
    c: ["#60A5FA", "#1D4ED8"],
    x: 25,
    y: 42,
    text: "Typed, maintainable frontend code.",
  },
  {
    id: "node",
    label: "Node.js",
    Icon: FaNodeJs,
    c: ["#4ADE80", "#15803D"],
    x: 60,
    y: 8,
    text: "APIs and business logic.",
  },
  {
    id: "spring",
    label: "Spring Boot",
    Icon: SiSpringboot,
    c: ["#A3E635", "#4D7C0F"],
    x: 68,
    y: 36,
    text: "APIs and business logic.",
  },
  {
    id: "pg",
    label: "PostgreSQL",
    Icon: SiPostgresql,
    c: ["#818CF8", "#3730A3"],
    x: 79,
    y: 62,
    text: "Where information lives.",
  },
  {
    id: "docker",
    label: "Docker",
    Icon: FaDocker,
    c: ["#38BDF8", "#0369A1"],
    x: 43,
    y: 40,
    text: "Packaging and shipping.",
  },
  {
    id: "k8s",
    label: "Kubernetes",
    Icon: SiKubernetes,
    c: ["#6366F1", "#1E3A8A"],
    x: 55,
    y: 66,
    text: "Keeping services running.",
  },
  {
    id: "aws",
    label: "AWS",
    Icon: FaAws,
    c: ["#FDBA74", "#EA580C"],
    x: 88,
    y: 40,
    text: "Cloud infrastructure.",
  },
];

const css = `
:where(.mac) *{box-sizing:border-box;margin:0;padding:0}
:where(.mac) button{appearance:none;border:0;background:none;font:inherit;color:inherit;cursor:pointer;min-width:0;text-transform:none;letter-spacing:normal;box-shadow:none}
:where(.mac) svg{width:1em;height:1em;display:block}
.mac{position:relative;isolation:isolate;display:flex;flex-direction:column;width:100%;min-height:100vh;min-height:100svh;overflow:hidden;padding-bottom:110px;background:#f2f1f3;color:#1d1d1f;text-align:center}
.mac button:focus-visible{outline:2px solid #0a84ff;outline-offset:2px}
.mac-wall{position:absolute;inset:0;z-index:-1}
.mac-photo{position:absolute;bottom:0;left:50%;z-index:-1;width:100%;max-width:640px;height:75%;object-fit:contain;object-position:bottom;pointer-events:none}
.mac-menu{display:flex;align-items:center;gap:20px;height:36px;padding:0 16px;font-size:14px;background:rgba(255,255,255,.55);backdrop-filter:blur(30px)}
.mac-time{margin-left:auto;white-space:nowrap}
.mac-head{padding:96px 24px 0;pointer-events:none}
.mac .mac-name{font-size:clamp(36px,5vw,64px);font-weight:700;line-height:1.1;letter-spacing:-.03em;color:#1d1d1f}
.mac .mac-role{margin-top:8px;font-weight:500;color:#515154}
.mac-files{position:relative;flex:1;display:flex;flex-wrap:wrap;justify-content:center;align-content:flex-start;gap:16px;margin-top:32px;padding:0 16px}
.mac-file{display:flex;flex-direction:column;align-items:center;gap:6px;width:88px}
.mac-tile{display:grid;place-items:center;flex:none;width:60px;height:60px;border-radius:16px;font-size:28px;color:#fff;box-shadow:0 0 0 2px #fff,0 10px 24px rgba(0,0,0,.18)}
.mac-label{font-size:12px;font-weight:600;white-space:nowrap;padding:1px 6px;border-radius:6px;background:rgba(255,255,255,.75)}
.mac-win{position:absolute;z-index:30;width:340px;overflow:hidden;border-radius:16px;background:rgba(255,255,255,.88);backdrop-filter:blur(30px);box-shadow:0 30px 70px rgba(0,0,0,.25)}
.mac-win.big{width:520px}
.mac-bar{display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid rgba(0,0,0,.1);cursor:grab;touch-action:none}
.mac-dot{width:14px;height:14px;flex:none;border-radius:50%}
.mac-title{margin-left:8px;font-size:14px;font-weight:600}
.mac-body{padding:24px}
.mac-big{margin:0 auto}
.mac .mac-text{margin-top:16px;line-height:1.6}
.mac .mac-cta{margin-top:16px;padding:8px 20px;border-radius:99px;background:#0071e3;color:#fff}
.mac-dock{position:absolute;bottom:16px;left:50%;z-index:40;display:flex;align-items:flex-end;gap:12px;height:68px;padding:10px;border:1px solid rgba(255,255,255,.7);border-radius:24px;background:rgba(255,255,255,.45);backdrop-filter:blur(30px);box-shadow:0 20px 50px rgba(0,0,0,.18)}
.mac-app{position:relative;display:grid;place-items:center;flex:none;border-radius:16px;font-size:24px}
.mac .mac-app{color:#fff}
.mac-tip{position:absolute;bottom:calc(100% + 14px);white-space:nowrap;padding:4px 8px;border-radius:6px;font-size:12px;background:rgba(0,0,0,.75);opacity:0;pointer-events:none}
.mac-app:hover .mac-tip,.mac-app:focus-visible .mac-tip{opacity:1}
@media(min-width:1024px){.mac-files{min-height:420px}.mac .mac-file{position:absolute;left:var(--x);top:var(--y)}}
@media(max-width:1023px){.mac .mac-win{left:16px!important;width:calc(100% - 32px)}}
.mac{background:#f2f0f2}
.mac-photo{height:92%;max-width:720px}
.mac .mac-shadow{width:720px;height:88%;transform:translateX(-50%);filter:blur(9px)}
.mac-real{filter:blur(2px)}
.mac-files{margin-top:96px}
.mac-file{width:104px;gap:5px}
.mac-thumb{position:relative;display:grid;place-items:center;width:58px;height:58px;overflow:hidden;border-radius:4px;font-size:30px;color:#fff;box-shadow:0 8px 20px rgba(0,0,0,.28);animation:mac-float 6s ease-in-out infinite}
.mac-file:nth-child(even) .mac-thumb{animation-delay:-3s}
.mac-thumb img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.mac .mac-label{background:none;color:#fff;font-size:11px;font-weight:700;text-transform:uppercase;text-shadow:0 0 3px rgba(0,0,0,.75),0 1px 8px rgba(0,0,0,.5)}
@keyframes mac-float{50%{transform:translateY(-6px)}}
.mac-head{padding:8px 16px 0}
.mac .mac-name{font-size:18px;color:#fff;text-shadow:0 1px 8px rgba(0,0,0,.8)}
.mac .mac-role{margin-top:2px;font-size:13px;color:#fff;text-shadow:0 1px 8px rgba(0,0,0,.9)}
.mac-dock{gap:8px;background:rgba(120,120,128,.35)}
.mac .mac-app svg{width:100%;height:100%;filter:drop-shadow(0 3px 4px rgba(0,0,0,.25))}
.mac-app:last-child{margin-left:10px}
.mac-app:last-child::before{content:"";position:absolute;left:-10px;top:8%;height:84%;width:1px;background:rgba(0,0,0,.25)}
.mac .mac-tip{color:#fff}
@media(min-width:1024px){.mac-files{min-height:460px}}
@media(max-width:480px){.mac-dock{zoom:.82}}
@media(prefers-reduced-motion:reduce){.mac-thumb{animation:none}}
.mac{background:#1b3a8f}
.mac-wall{width:100%;height:100%}
.mac-menu{position:relative;color:#fff;background:rgba(0,0,0,.18);text-shadow:0 1px 3px rgba(0,0,0,.3)}
.mac-status{margin-left:auto;display:flex;align-items:center;gap:14px;white-space:nowrap}
.mac-art{display:grid;place-items:center;width:64px;height:60px}
.mac-shot{width:58px;height:58px;object-fit:cover;border-radius:8px;box-shadow:0 8px 20px rgba(0,0,0,.3)}
.mac-app-tile{display:grid;place-items:center;width:58px;height:58px;border-radius:14px;font-size:34px;background:linear-gradient(#fff,#e9e9ee);box-shadow:inset 0 1px 0 #fff,0 10px 22px rgba(0,0,0,.3)}
.mac-app-tile img{width:40px;height:40px;object-fit:contain}
.mac-folder{position:relative;display:block;width:64px;filter:drop-shadow(0 8px 10px rgba(0,0,0,.3))}
.mac .mac-folder>svg{width:64px;height:52px}
.mac .mac-folder>svg+svg{position:absolute;left:22px;top:21px;width:20px;height:20px;color:#1c6fb8}
.mac-file:hover .mac-label,.mac-file:focus-visible .mac-label{background:#0a63e0;text-shadow:none}
.mac-run{position:absolute;bottom:-7px;width:4px;height:4px;border-radius:50%;background:#fff}
.mac-spot{position:absolute;top:110px;left:50%;z-index:50;width:min(520px,calc(100% - 32px));padding:8px;border-radius:18px;background:rgba(245,245,247,.92);backdrop-filter:blur(40px);box-shadow:0 30px 80px rgba(0,0,0,.4)}
.mac-spot input{width:100%;padding:10px 12px;border:0;outline:0;background:none;color:#1d1d1f;font-size:22px}
.mac-spot button{display:flex;align-items:center;gap:12px;width:100%;padding:8px 12px;border-radius:8px}
.mac-spot button:hover{background:#0a63e0;color:#fff}
.mac-picker{position:absolute;top:44px;right:12px;z-index:50;display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:12px;border-radius:16px;background:rgba(245,245,247,.9);backdrop-filter:blur(40px);box-shadow:0 24px 60px rgba(0,0,0,.35);font-size:12px;font-weight:600}
.mac-picker span{display:block;width:112px;height:70px;margin-bottom:4px;border-radius:8px}
.mac-picker button[aria-pressed="true"] span{outline:3px solid #0a84ff;outline-offset:2px}
.mac-menu{background:rgba(0,0,0,.08)}
.mac-dock{border-radius:28px;background:rgba(255,255,255,.22);box-shadow:inset 0 1px 1px rgba(255,255,255,.7),0 20px 50px rgba(0,0,0,.25);backdrop-filter:blur(30px) saturate(1.8)}
@media(max-width:640px){.mac-dock{zoom:.66}}
`;

const tile = ([a, b]) => ({ background: `linear-gradient(145deg,${a},${b})` });
const goTo = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

function useDesktop() {
  const [desktop, setDesktop] = useState(
    () => window.matchMedia("(min-width: 1024px)").matches,
  );
  useEffect(() => {
    const m = window.matchMedia("(min-width: 1024px)");
    const on = () => setDesktop(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return desktop;
}

function Folder({ Icon, id }) {
  return (
    <span className="mac-folder">
      <svg viewBox="0 0 64 52" aria-hidden="true">
        <defs>
          <linearGradient id={`f-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#8fd8ff" />
            <stop offset="1" stopColor="#3f9fe8" />
          </linearGradient>
        </defs>
        <path
          d="M2 8q0-6 6-6h15q3 0 5 3l3 4h25q6 0 6 6v27q0 6-6 6H8q-6 0-6-6z"
          fill="#2f86d1"
        />
        <rect
          x="2"
          y="14"
          width="60"
          height="36"
          rx="6"
          fill={`url(#f-${id})`}
        />
        <path d="M5 16h54" stroke="#fff" strokeOpacity=".6" />
      </svg>
      <Icon aria-hidden="true" />
    </span>
  );
}

const HILLS = [
  "M0 430C240 300 430 330 690 450S1180 520 1440 340V900H0Z",
  "M0 560C300 470 470 640 800 600S1190 420 1440 500V900H0Z",
  "M0 690C220 570 520 600 760 720S1210 720 1440 620V900H0Z",
  "M0 790C360 720 620 860 950 800S1300 720 1440 770V900H0Z",
];
const RIBBONS = [
  "M-100 520C200 120 520 620 860 260S1300 80 1540 260V330C1250 190 1120 420 860 390S300 420 -100 640Z",
  "M-100 640C260 300 560 700 920 420S1350 260 1540 380V450C1300 370 1150 580 920 560S320 560 -100 740Z",
  "M0 760C300 680 520 800 800 750S1200 660 1440 720V900H0Z",
  "M0 830C330 770 640 880 950 830S1300 780 1440 810V900H0Z",
];
const BOKEH = [
  [180, 180, 190, 0],
  [520, 90, 150, 2],
  [1180, 220, 230, 0],
  [900, 640, 200, 1],
  [260, 720, 260, 3],
  [1320, 760, 240, 3],
  [760, 380, 90, 2],
  [640, 620, 70, 2],
];
const walls = {
  mist: {
    name: "Soft garden",
    sky: ["#7d929e", "#56634a"],
    colors: ["#c9d6dc", "#8fa184", "#eef3f4", "#3f4c36"],
    paths: [],
    bokeh: true,
  },
  aurora: {
    name: "Aurora",
    sky: ["#020617", "#112a55"],
    colors: ["#22d3a6", "#7c5cff", "#0b1d3a", "#050b18"],
    paths: RIBBONS,
    stars: true,
  },
  dunes: {
    name: "Golden dunes",
    sky: ["#2b1b5a", "#ff8a5c"],
    colors: ["#ffb45c", "#f0703f", "#b8405e", "#4a1f4f"],
    paths: HILLS,
  },
  coast: {
    name: "Big coast",
    sky: ["#0a4fb5", "#a8e6ff"],
    colors: ["#53c7d8", "#1c8fbd", "#14608f", "#0b3559"],
    paths: HILLS,
  },
  waves: {
    name: "Colour waves",
    sky: ["#1b3a8f", "#1b3a8f"],
    colors: ["#5e5ce6", "#bf5af2", "#ff6482", "#ff9f0a"],
    paths: HILLS,
  },
};

function Wallpaper({ id }) {
  const { sky, colors, paths, stars, bokeh } = walls[id];
  return (
    <motion.svg
      className="mac-wall"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9 }}
    >
      <defs>
        <linearGradient id={`sky-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor={sky[0]} />
          <stop offset="1" stopColor={sky[1]} />
        </linearGradient>
        {colors.map((c, i) => (
          <linearGradient key={i} id={`${id}-${i}`} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor={c} />
            <stop
              offset="1"
              stopColor={c}
              stopOpacity={stars && i < 2 ? 0.1 : 0.75}
            />
          </linearGradient>
        ))}
      </defs>
      <rect width="1440" height="900" fill={`url(#sky-${id})`} />
      {bokeh && (
        <g style={{ filter: "blur(34px)" }}>
          {BOKEH.map(([x, y, r, c], i) => (
            <motion.circle
              key={i}
              cx={x}
              cy={y}
              r={r}
              fill={colors[c]}
              opacity=".75"
              animate={{ x: [0, i % 2 ? 30 : -30, 0], y: [0, -24, 0] }}
              transition={{
                duration: 12 + i * 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
          <path
            d="M520 900C600 640 560 480 420 340M620 900C640 700 760 560 900 480"
            fill="none"
            stroke="#c3cdb8"
            strokeWidth="22"
            opacity=".6"
          />
        </g>
      )}
      {stars &&
        Array.from({ length: 60 }, (_, i) => (
          <circle
            key={i}
            cx={(i * 397) % 1440}
            cy={(i * 211) % 520}
            r={i % 3 ? 1 : 2}
            fill="#fff"
            opacity={0.3 + (i % 5) / 8}
          />
        ))}
      {paths.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          fill={`url(#${id}-${i})`}
          style={{ scale: 1.15 }}
          animate={{
            x: i % 2 ? [40, -40, 40] : [-40, 40, -40],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 18 + i * 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </motion.svg>
  );
}

function Spotlight({ onPick, onClose }) {
  const [q, setQ] = useState("");
  const hits = files
    .filter((f) => f.label.toLowerCase().includes(q.toLowerCase()))
    .slice(0, 6);
  return (
    <motion.div
      className="mac-spot"
      initial={{ opacity: 0, scale: 0.95, x: "-50%" }}
      animate={{ opacity: 1, scale: 1, x: "-50%" }}
      exit={{ opacity: 0, scale: 0.97, x: "-50%" }}
    >
      <input
        autoFocus
        value={q}
        aria-label="Spotlight search"
        placeholder="Spotlight Search"
        onChange={(e) => setQ(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && hits[0]) onPick(hits[0].id);
          if (e.key === "Escape") {
            e.stopPropagation();
            onClose();
          }
        }}
      />
      {hits.map((f) => (
        <button key={f.id} onClick={() => onPick(f.id)}>
          <f.Icon aria-hidden="true" />
          {f.label}
        </button>
      ))}
    </motion.div>
  );
}

function FileIcon({ file, i, area, desktop, onOpen }) {
  const dragged = useRef(false);
  const [missing, setMissing] = useState(false);
  const [broken, setBroken] = useState(false);
  const { Icon } = file;
  return (
    <motion.button
      drag={desktop}
      dragConstraints={area}
      dragElastic={0.15}
      onPointerDown={() => (dragged.current = false)}
      onDragStart={() => (dragged.current = true)}
      onClick={() => !dragged.current && onOpen(file.id)}
      initial={{ opacity: 0, scale: 0.3 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        type: "spring",
        stiffness: 220,
        damping: 18,
        delay: 0.3 + i * 0.06,
      }}
      whileHover={{ scale: 1.12 }}
      whileDrag={{ scale: 1.18, zIndex: 20 }}
      style={{
        "--x": `${file.x}%`,
        "--y": `calc((100% - 100px) * ${file.y / 100})`,
      }}
      className="mac-file"
    >
      <span className="mac-art">
        {!missing ? (
          <img
            src={`/desk/${file.id}.jpg`}
            alt=""
            draggable={false}
            className="mac-shot"
            onError={() => setMissing(true)}
          />
        ) : logos[file.id] ? (
          <span className="mac-app-tile">
            {broken ? (
              <Icon color={file.c[1]} />
            ) : (
              <img
                src={`${DEVICON}${logos[file.id]}.svg`}
                alt=""
                draggable={false}
                onError={() => setBroken(true)}
              />
            )}
          </span>
        ) : (
          <Folder Icon={Icon} id={file.id} />
        )}
      </span>
      <span className="mac-label">{file.label}</span>
    </motion.button>
  );
}

function Window({ file, offset, desktop, area, onClose, onFocus }) {
  const drag = useDragControls();
  const [big, setBig] = useState(false);
  const navigate = useNavigate();
  const { Icon } = file;
  return (
    <motion.div
      role="dialog"
      aria-label={file.label}
      drag={desktop}
      dragControls={drag}
      dragListener={false}
      dragConstraints={area}
      dragMomentum={false}
      onPointerDown={onFocus}
      initial={{
        opacity: 0,
        scale: 0.15,
        x: (file.x - 50) * 9,
        y: file.y * 3 - 100,
      }}
      animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
      exit={{ opacity: 0, scale: 0.05, y: 420 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      style={{
        left: `calc(50% - ${big ? 260 : 170}px + ${offset}px)`,
        top: 140 + offset,
      }}
      className={big ? "mac-win big" : "mac-win"}
    >
      <div onPointerDown={(e) => drag.start(e)} className="mac-bar">
        {[
          ["#FF5F57", "Close", onClose],
          ["#FEBC2E", "Minimize", onClose],
          ["#28C840", "Zoom", () => setBig(!big)],
        ].map(([color, label, fn]) => (
          <button
            key={label}
            aria-label={label}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={fn}
            className="mac-dot"
            style={{ background: color }}
          />
        ))}
        <span className="mac-title">{file.label}</span>
      </div>
      <div className="mac-body">
        <span style={tile(file.c)} className="mac-tile mac-big">
          <Icon aria-hidden="true" />
        </span>
        <p className="mac-text">{file.text}</p>
        {file.action && (
          <button onClick={() => navigate("/projects")} className="mac-cta">
            {file.action}
          </button>
        )}
      </div>
    </motion.div>
  );
}

const bg = (id, a, b) => (
  <>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop stopColor={a} />
        <stop offset="1" stopColor={b} />
      </linearGradient>
    </defs>
    <rect width="64" height="64" rx="15" fill={`url(#${id})`} />
  </>
);

const dockArt = {
  journal: (
    <>
      {bg("d-j", "#ffb088", "#e0527a")}
      <path d="M16 14h26q6 0 6 6v30H22q-6 0-6-6z" fill="#fff" />
      <path
        d="M24 24h16M24 32h16M24 40h10"
        stroke="#e0527a"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </>
  ),
  calc: (
    <>
      {bg("d-k", "#5a5a60", "#222226")}
      <rect x="14" y="10" width="36" height="12" rx="4" fill="#cfe8d4" />
      {[0, 1, 2].flatMap((r) =>
        [0, 1, 2].map((c) => (
          <circle
            key={`${r}${c}`}
            cx={20 + c * 12}
            cy={31 + r * 10}
            r="4"
            fill={c === 2 ? "#ff9f0a" : "#fff"}
          />
        )),
      )}
    </>
  ),
  calendar: (
    <>
      {bg("d-t", "#ffffff", "#ececf1")}
      <text
        x="32"
        y="20"
        textAnchor="middle"
        fontSize="11"
        fontWeight="700"
        fill="#ff3b30"
      >
        {new Date().toLocaleString("en-GB", { weekday: "short" })}
      </text>
      <text x="32" y="50" textAnchor="middle" fontSize="30" fill="#1d1d1f">
        {new Date().getDate()}
      </text>
    </>
  ),
  about: (
    <>
      {bg("d-a", "#e9e9ee", "#a9a9b4")}
      <circle cx="32" cy="24" r="11" fill="#fff" />
      <path d="M12 54c2-25 38-25 40 0z" fill="#fff" />
    </>
  ),
  projects: (
    <>
      {bg("d-p", "#ffffff", "#dfe7f2")}
      <path d="M10 18q0-4 4-4h12l6 6h18q4 0 4 4v6H10z" fill="#3b9be8" />
      <rect x="10" y="25" width="44" height="27" rx="4" fill="#72c4fb" />
    </>
  ),
  code: (
    <>
      {bg("d-c", "#4a4a50", "#0d0d10")}
      <path
        d="M14 20l12 10-12 10M31 43h17"
        fill="none"
        stroke="#fff"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  stack: (
    <>
      {bg("d-s", "#c77dff", "#5b35d5")}
      <path d="M32 12l21 11-21 11-21-11z" fill="#fff" />
      <path
        d="M11 33l21 11 21-11M11 43l21 11 21-11"
        fill="none"
        stroke="#fff"
        strokeWidth="4"
        strokeLinejoin="round"
        opacity=".8"
      />
    </>
  ),
  mail: (
    <>
      {bg("d-m", "#5ed3ff", "#0a6cf0")}
      <rect x="10" y="18" width="44" height="30" rx="5" fill="#fff" />
      <path
        d="M13 22l19 15 19-15"
        fill="none"
        stroke="#2b8ef5"
        strokeWidth="3"
      />
    </>
  ),
  trash: (
    <>
      <path
        d="M13 15h38l-5 41q-1 5-6 5H24q-5 0-6-5z"
        fill="#f4f4f6"
        stroke="#9a9aa2"
      />
      <path
        d="M23 21l2 34M32 21v34M41 21l-2 34"
        stroke="#b8b8c0"
        strokeWidth="2"
      />
      <ellipse cx="32" cy="15" rx="20" ry="5" fill="#d9d9de" stroke="#8e8e96" />
    </>
  ),
};

function DockItem({ mouseX, label, icon, onClick, running }) {
  const [hop, setHop] = useState(false);
  const ref = useRef(null);
  const distance = useTransform(mouseX, (x) => {
    const r = ref.current?.getBoundingClientRect();
    return r ? x - r.left - r.width / 2 : Infinity;
  });
  const size = useSpring(useTransform(distance, [-120, 0, 120], [48, 76, 48]), {
    stiffness: 300,
    damping: 22,
  });
  return (
    <motion.button
      ref={ref}
      aria-label={label}
      onClick={() => {
        setHop(true);
        onClick();
      }}
      animate={{ y: hop ? [0, -26, 0, -12, 0] : 0 }}
      transition={{ duration: 0.8 }}
      onAnimationComplete={() => setHop(false)}
      style={{ width: size, height: size }}
      className="mac-app"
    >
      <svg viewBox="0 0 64 64" aria-hidden="true">
        {dockArt[icon]}
      </svg>
      <span className="mac-tip">{label}</span>
      {running && <i className="mac-run" />}
    </motion.button>
  );
}

export default function MacHero() {
  const area = useRef(null);
  const desktop = useDesktop();
  const navigate = useNavigate();
  const mouseX = useMotionValue(Infinity);
  const [open, setOpen] = useState([]);
  const [now, setNow] = useState(new Date());
  const [spot, setSpot] = useState(false);
  const [picker, setPicker] = useState(false);
  const [wall, setWall] = useState(() => {
    try {
      const saved = localStorage.getItem("mac-wall-2");
      return walls[saved] ? saved : "mist";
    } catch {
      return "mist";
    }
  });
  const chooseWall = (id) => {
    setWall(id);
    setPicker(false);
    try {
      localStorage.setItem("mac-wall-2", id);
    } catch {}
  };

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 15000);
    const esc = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSpot((v) => !v);
      } else if (e.key === "Escape") setOpen((o) => o.slice(0, -1));
    };
    window.addEventListener("keydown", esc);
    return () => {
      clearInterval(t);
      window.removeEventListener("keydown", esc);
    };
  }, []);

  const [apps, setApps] = useState(() =>
    window.matchMedia("(min-width: 1024px)").matches ? ["calc", "journal"] : [],
  );
  const launch = (id) => setApps((a) => [...a.filter((x) => x !== id), id]);
  const quit = (id) => setApps((a) => a.filter((x) => x !== id));
  const appProps = (id) => ({
    area,
    desktop,
    z: 31 + apps.indexOf(id),
    onFocus: () => launch(id),
    onClose: () => quit(id),
  });
  const show = (id) => setOpen((o) => [...o.filter((x) => x !== id), id]);
  const close = (id) => setOpen((o) => o.filter((x) => x !== id));

  const dock = [
    ["About me", "about", () => show("about")],
    ["Projects", "projects", () => navigate("/projects")],
    ["Experience", "code", () => show("work")],
    ["My stack", "stack", () => goTo("stack")],
    ["Contact me", "mail", () => goTo("contact")],
    ["Journal", "journal", () => launch("journal")],
    ["Calculator", "calc", () => launch("calc")],
    ["Today", "calendar", () => show("work")],
    [
      "Close all windows",
      "trash",
      () => {
        setOpen([]);
        setApps([]);
      },
    ],
  ];

  return (
    <section ref={area} className="mac">
      <style>{css + appCss}</style>
      <AnimatePresence initial={false}>
        <Wallpaper key={wall} id={wall} />
      </AnimatePresence>

      <div className="mac-menu">
        <strong>Chathura Jayashan</strong>
        <span aria-hidden="true">Portfolio</span>
        {[
          ["Stack", "stack"],
          ["About", "about"],
          ["Contact", "contact"],
        ].map(([label, id]) => (
          <button key={id} onClick={() => goTo(id)} className="mac-link">
            {label}
          </button>
        ))}
        <div className="mac-status">
          <FaWifi aria-hidden="true" />
          <FaBatteryThreeQuarters aria-hidden="true" />
          <button
            aria-label="Change wallpaper"
            aria-expanded={picker}
            onClick={() => setPicker((v) => !v)}
          >
            <FaImage />
          </button>
          <button aria-label="Search" onClick={() => setSpot((v) => !v)}>
            <FaSearch />
          </button>
          <time>
            {now.toLocaleString("en-GB", {
              weekday: "short",
              day: "numeric",
              month: "short",
              hour: "numeric",
              minute: "2-digit",
            })}
          </time>
        </div>
      </div>

      <AnimatePresence>
        {picker && (
          <motion.div
            className="mac-picker"
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
          >
            {Object.entries(walls).map(([id, w]) => (
              <button
                key={id}
                aria-pressed={wall === id}
                onClick={() => chooseWall(id)}
              >
                <span
                  style={{
                    background: `linear-gradient(160deg,${w.sky[1]},${w.colors[0]},${w.colors[1]},${w.colors[3]})`,
                  }}
                />
                {w.name}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mac-files">
        {files.map((f, i) => (
          <FileIcon
            key={f.id}
            file={f}
            i={i}
            area={area}
            desktop={desktop}
            onOpen={show}
          />
        ))}
      </div>

      <AnimatePresence>
        {apps.includes("journal") && (
          <Journal
            key="journal"
            {...appProps("journal")}
            onProjects={() => navigate("/projects")}
            onContact={() => goTo("contact")}
          />
        )}
        {apps.includes("calc") && (
          <Calculator key="calc" {...appProps("calc")} />
        )}
      </AnimatePresence>

      <div className="mac-head">
        <h1 className="mac-name">Chathura Jayashan</h1>
        <p className="mac-role">
          Software Engineering Intern @ SilverLine IT PVT Ltd
        </p>
      </div>

      <AnimatePresence>
        {spot && (
          <Spotlight
            onClose={() => setSpot(false)}
            onPick={(id) => {
              show(id);
              setSpot(false);
            }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open.map((id, i) => (
          <Window
            key={id}
            file={files.find((f) => f.id === id)}
            offset={
              desktop ? (files.findIndex((f) => f.id === id) % 5) * 24 : 0
            }
            desktop={desktop}
            area={area}
            onClose={() => close(id)}
            onFocus={() => open[i + 1] && show(id)}
          />
        ))}
      </AnimatePresence>

      <motion.div
        role="navigation"
        aria-label="Dock"
        initial={{ y: 100, x: "-50%" }}
        animate={{ y: 0, x: "-50%" }}
        transition={{ type: "spring", delay: 0.8, damping: 18 }}
        onPointerMove={(e) =>
          e.pointerType === "mouse" && mouseX.set(e.clientX)
        }
        onPointerLeave={() => mouseX.set(Infinity)}
        className="mac-dock"
      >
        {dock.map(([label, icon, onClick]) => (
          <DockItem
            key={label}
            mouseX={mouseX}
            label={label}
            icon={icon}
            onClick={onClick}
            running={
              apps.includes(icon) ||
              (icon === "about" && open.includes("about")) ||
              (icon === "code" && open.includes("work"))
            }
          />
        ))}
      </motion.div>
    </section>
  );
}
