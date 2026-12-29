import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, MotionConfig } from "framer-motion";

/* boot → lock → typing → leaving */
const DURATION = { boot: 2200, typing: 1000, leaving: 700 };
const ease = [0.16, 1, 0.3, 1];

const css = `
.ls{position:fixed;inset:0;z-index:9998;overflow:hidden;background:#000;color:#fff;text-align:center;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display",Inter,sans-serif}
.ls *{box-sizing:border-box;margin:0;padding:0}
.ls-full{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center}
.ls-boot{justify-content:center;gap:56px}
.ls-bar{width:200px;height:5px;overflow:hidden;border-radius:9px;background:#333}
.ls-bar div{height:100%;background:#fff}
.ls-wall{position:absolute;inset:-80px;background:linear-gradient(#7d929e,#56634a)}
.ls-wall i{position:absolute;border-radius:50%;filter:blur(50px);animation:ls-drift 14s ease-in-out infinite alternate}
@keyframes ls-drift{to{transform:translate(60px,-40px) scale(1.15)}}
.ls-status{position:absolute;top:12px;right:20px;display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600}
.ls-batt{width:24px;height:12px;padding:1.5px;border:1px solid rgba(255,255,255,.7);border-radius:4px}
.ls-batt b{display:block;width:80%;height:100%;border-radius:2px;background:#fff}
.ls-date{margin-top:9vh;font-size:clamp(18px,2.4vw,26px);font-weight:600;opacity:.9}
.ls h1{font-size:clamp(96px,17vw,190px);font-weight:700;line-height:1;letter-spacing:-.04em;color:rgba(255,255,255,.78);text-shadow:0 8px 40px rgba(0,0,0,.18)}
.ls-user{margin-top:auto;margin-bottom:7vh;display:flex;flex-direction:column;align-items:center;gap:10px}
.ls-user strong{font-size:16px;text-shadow:0 1px 6px rgba(0,0,0,.4)}
.ls .ls-field{display:flex;align-items:center;justify-content:center;gap:5px;width:230px;height:36px;border:1px solid rgba(255,255,255,.4);border-radius:99px;background:rgba(255,255,255,.2);backdrop-filter:blur(30px) saturate(1.6);color:#fff;font-family:inherit;font-size:13px;font-weight:500;cursor:pointer}
.ls .ls-field:focus-visible{outline:3px solid #0a84ff;outline-offset:2px}
.ls-field i{width:8px;height:8px;border-radius:50%;background:#fff}
.ls-hint{font-size:12px;opacity:.8}
@media(max-height:600px){.ls-date{margin-top:40px}.ls h1{font-size:80px}.ls-user{margin-bottom:20px}}
@media(prefers-reduced-motion:reduce){.ls-wall i{animation:none}}
`;

const blobs = [
  ["#c9d6dc", "5%", "8%", "38vmax"],
  ["#8fa184", "55%", "45%", "46vmax"],
  ["#eef3f4", "68%", "6%", "24vmax"],
  ["#3f4c36", "-5%", "62%", "42vmax"],
  ["#d9a7b8", "38%", "30%", "14vmax"],
];

function Logo({ size }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true">
      <defs>
        <linearGradient
          id="ls-ink"
          gradientUnits="userSpaceOnUse"
          x1="18"
          y1="12"
          x2="32"
          y2="30"
        >
          <stop stopColor="#64d2ff" />
          <stop offset=".5" stopColor="#bf5af2" />
          <stop offset="1" stopColor="#ff375f" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="20" fill="#000" />
      <g fill="none" strokeWidth="3.4" strokeLinecap="round">
        <path d="M22 14.5a8 8 0 1 0 0 11" stroke="#fff" />
        <path d="M31 12v12a6 6 0 0 1-10.5 4" stroke="url(#ls-ink)" />
      </g>
    </svg>
  );
}

export default function EntranceSplash({ onEnter }) {
  const navigate = useNavigate();
  const [phase, setPhase] = useState("boot");
  const [now, setNow] = useState(new Date());
  const unlock = () => setPhase((p) => (p === "lock" ? "typing" : p));

  useEffect(() => {
    if (phase === "lock") return;
    const t = setTimeout(() => {
      if (phase === "boot") setPhase("lock");
      else if (phase === "typing") setPhase("leaving");
      else {
        onEnter?.();
        navigate("/home");
      }
    }, DURATION[phase]);
    return () => clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    const key = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        unlock();
      }
    };
    window.addEventListener("keydown", key);
    return () => {
      clearInterval(t);
      window.removeEventListener("keydown", key);
    };
  }, []);

  const time = now
    .toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
    .replace(/\s?[AP]M/, "");
  const date = now.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <MotionConfig reducedMotion="user">
      <div className="ls" onClick={unlock}>
        <style>{css}</style>
        {phase === "boot" ? (
          <div className="ls-full ls-boot">
            <Logo size={96} />
            <div className="ls-bar" role="progressbar" aria-label="Starting up">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
            </div>
          </div>
        ) : (
          <motion.div
            className="ls-full"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={
              phase === "leaving"
                ? { opacity: 0, scale: 1.12, filter: "blur(18px)" }
                : { opacity: 1, scale: 1, filter: "blur(0px)" }
            }
            transition={{ duration: 0.7, ease }}
          >
            <div className="ls-wall" aria-hidden="true">
              {blobs.map(([color, left, top, size], i) => (
                <i
                  key={color}
                  style={{
                    left,
                    top,
                    width: size,
                    height: size,
                    background: color,
                    animationDelay: `-${i * 3}s`,
                  }}
                />
              ))}
            </div>
            <div className="ls-status">
              <span>Portfolio</span>
              <span className="ls-batt" aria-hidden="true">
                <b />
              </span>
            </div>

            <motion.div
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.9, ease }}
              style={{ position: "relative" }}
            >
              <p className="ls-date">{date}</p>
              <h1>{time}</h1>
            </motion.div>

            <motion.div
              className="ls-user"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.9, ease }}
              style={{ position: "relative" }}
            >
              <Logo size={72} />
              <strong>Chathura Jayashan</strong>
              <motion.button
                type="button"
                className="ls-field"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                aria-label="Unlock portfolio"
              >
                {phase === "lock"
                  ? "Unlock portfolio"
                  : Array.from({ length: 8 }, (_, i) => (
                      <motion.i
                        key={i}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: i * 0.08 }}
                      />
                    ))}
              </motion.button>
              <span className="ls-hint">Click anywhere or press Return</span>
            </motion.div>
          </motion.div>
        )}
      </div>
    </MotionConfig>
  );
}
