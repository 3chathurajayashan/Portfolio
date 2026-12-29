import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";

const navItems = [
  { label: "About", path: "/about" },
  { label: "Projects", path: "/projects" },
  { label: "Ongoing", path: "/on-projects" },
  { label: "Experience", path: "/experience" },
  { label: "Contact", path: "/contact" },
];
const spring = { type: "spring", stiffness: 380, damping: 32 };

const css = `
.hd{position:fixed;left:0;right:0;z-index:100;display:flex;justify-content:center;padding:0 12px;pointer-events:none;transition:top .5s cubic-bezier(.16,1,.3,1);font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text",Inter,sans-serif}
.hd *{box-sizing:border-box}
.hd-bar{position:relative;pointer-events:auto;display:flex;align-items:center;gap:8px;padding:6px;border-radius:99px;background:rgba(250,250,252,.72);backdrop-filter:blur(28px) saturate(1.8);-webkit-backdrop-filter:blur(28px) saturate(1.8);box-shadow:inset 0 1px 0 #fff,0 0 0 1px rgba(0,0,0,.06),0 14px 40px rgba(0,0,0,.18)}
.hd-shine{position:absolute;inset:0;overflow:hidden;border-radius:inherit;pointer-events:none}
.hd-shine::after{content:"";position:absolute;top:0;bottom:0;width:90px;left:-120px;background:linear-gradient(100deg,transparent,rgba(100,180,255,.35),rgba(191,90,242,.25),transparent);animation:hd-shine 8s ease-in-out infinite}
@keyframes hd-shine{0%,70%{left:-120px}95%,100%{left:110%}}
.hd a,.hd button{position:relative;border:0;margin:0;background:none;font:inherit;text-decoration:none;cursor:pointer;white-space:nowrap}
.hd a:focus-visible,.hd button:focus-visible{outline:2px solid #0a84ff;outline-offset:2px}
.hd .hd-logo{display:flex;padding:0;border-radius:12px}
.hd-links{display:flex}
.hd .hd-link{padding:9px 15px;border-radius:99px;font-size:13px;font-weight:500;color:#424245}
.hd .hd-link[aria-current="page"]{color:#000;font-weight:600}
.hd-pill{position:absolute;inset:0;border-radius:99px;background:#fff;box-shadow:0 2px 10px rgba(0,0,0,.1)}
.hd-link span{position:relative}
.hd .hd-cta{padding:9px 20px;border-radius:99px;background:#0071e3;color:#fff;font-size:13px;font-weight:600}
.hd .hd-menu{display:none;width:36px;height:36px;border-radius:50%;color:#1d1d1f}
.hd-menu i{position:absolute;left:10px;width:16px;height:1.5px;background:currentColor}
.hd-drop{position:absolute;top:calc(100% + 8px);left:0;right:0;display:flex;flex-direction:column;padding:10px;border-radius:24px;background:rgba(250,250,252,.97);box-shadow:0 24px 60px rgba(0,0,0,.25);transform-origin:top}
.hd .hd-drop a{padding:13px 16px;border-radius:14px;font-size:17px;font-weight:600;color:#1d1d1f}
.hd .hd-drop a[aria-current="page"]{background:#0071e3;color:#fff}
@media(max-width:767px){.hd-bar{width:100%;justify-content:space-between}.hd-links{display:none}.hd .hd-menu{display:block}.hd .hd-cta{margin-left:auto}}
@media(prefers-reduced-motion:reduce){.hd-shine::after{animation:none}}
`;

function Header() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [hover, setHover] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const current = hover ?? pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onKey = (e) => e.key === "Escape" && setIsOpen(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => setIsOpen(false), [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <header className="hd" style={{ top: scrolled ? 10 : 46 }}>
        <style>{css}</style>
        <motion.div
          className="hd-bar"
          initial={{ y: -90, opacity: 0 }}
          animate={{ y: 0, opacity: 1, scale: scrolled ? 0.96 : 1 }}
          transition={{ type: "spring", stiffness: 160, damping: 20 }}
        >
          <div className="hd-shine" aria-hidden="true" />
          <Link to="/" className="hd-logo" aria-label="CJ, home">
            <motion.svg
              viewBox="0 0 40 40"
              width="36"
              height="36"
              aria-hidden="true"
              whileHover={{ rotate: -8, scale: 1.1 }}
              whileTap={{ scale: 0.92 }}
              transition={spring}
            >
              <defs>
                <linearGradient
                  id="cj-ink"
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
              <rect width="40" height="40" rx="12" fill="#000" />
              {[
                ["M22 14.5a8 8 0 1 0 0 11", "#fff"],
                ["M31 12v12a6 6 0 0 1-10.5 4", "url(#cj-ink)"],
              ].map(([d, color], i) => (
                <motion.path
                  key={d}
                  d={d}
                  fill="none"
                  stroke={color}
                  strokeWidth="3.6"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{
                    delay: 0.3 + i * 0.35,
                    duration: 0.7,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </motion.svg>
          </Link>

          <div
            className="hd-links"
            role="navigation"
            onMouseLeave={() => setHover(null)}
          >
            {navItems.map(({ label, path }) => (
              <Link
                key={path}
                to={path}
                className="hd-link"
                aria-current={pathname === path ? "page" : undefined}
                onMouseEnter={() => setHover(path)}
              >
                {current === path && (
                  <motion.div
                    layoutId="hd-pill"
                    className="hd-pill"
                    transition={spring}
                  />
                )}
                <span>{label}</span>
              </Link>
            ))}
          </div>

          <motion.button
            className="hd-cta"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/contact")}
          >
            Hire me
          </motion.button>

          <button
            className="hd-menu"
            aria-label="Menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
          >
            <motion.i
              animate={{ top: isOpen ? 17 : 13, rotate: isOpen ? 45 : 0 }}
            />
            <motion.i
              animate={{ top: isOpen ? 17 : 21, rotate: isOpen ? -45 : 0 }}
            />
          </button>

          <AnimatePresence>
            {isOpen && (
              <motion.div
                className="hd-drop"
                role="navigation"
                initial={{ opacity: 0, scaleY: 0.85, y: -10 }}
                animate={{ opacity: 1, scaleY: 1, y: 0 }}
                exit={{ opacity: 0, scaleY: 0.9, y: -8 }}
                transition={spring}
              >
                {navItems.map(({ label, path }, i) => (
                  <motion.div
                    key={path}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                    style={{ display: "grid" }}
                  >
                    <Link
                      to={path}
                      onClick={() => setIsOpen(false)}
                      aria-current={pathname === path ? "page" : undefined}
                    >
                      {label}
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </header>
    </MotionConfig>
  );
}

export default Header;
