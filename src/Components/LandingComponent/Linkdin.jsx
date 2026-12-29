import React, { useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useDragControls,
} from "framer-motion";
import { useNavigate } from "react-router-dom";
import link from "../../assets/linnk.jpeg";

function Linkdin() {
  const profileUrl = "https://www.linkedin.com/in/chathura-jayashan-1443a8396";
  const navigate = useNavigate();
  const drag = useDragControls();
  const [isOpen, setIsOpen] = useState(true);
  const [zoomed, setZoomed] = useState(false);

  const lights = [
    ["Close", "bg-[#FF5F57]", "×", () => setIsOpen(false)],
    ["Minimize", "bg-[#FEBC2E]", "−", () => setIsOpen(false)],
    ["Zoom", "bg-[#28C840]", "+", () => setZoomed(!zoomed)],
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="w-full min-h-[460px] flex items-center justify-center p-4 md:p-8 overflow-hidden bg-[#e8e8ed] text-[#1d1d1f]"
        style={{
          fontFamily: "-apple-system, BlinkMacSystemFont, 'Inter', sans-serif",
        }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.section
              key="window"
              drag
              dragControls={drag}
              dragListener={false}
              dragMomentum={false}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.2, opacity: 0, y: 200 }}
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
              className={`w-full ${zoomed ? "max-w-5xl" : "max-w-3xl"} overflow-hidden rounded-xl border border-black/10 bg-white shadow-2xl`}
            >
              {/* Safari toolbar: drag to move */}
              <header
                onPointerDown={(e) => drag.start(e)}
                className="flex items-center gap-3 h-12 px-3 bg-[#f5f5f7] border-b border-black/10 select-none touch-none"
              >
                <div className="group relative z-10 flex gap-2">
                  {lights.map(([label, color, mark, action]) => (
                    <button
                      key={label}
                      type="button"
                      aria-label={label}
                      onClick={action}
                      onPointerDown={(e) => e.stopPropagation()}
                      className={`w-3 h-3 rounded-full text-[10px] leading-3 text-black/60 ${color}`}
                    >
                      <span className="opacity-0 group-hover:opacity-100">
                        {mark}
                      </span>
                    </button>
                  ))}
                </div>
                <div
                  aria-hidden
                  className="hidden sm:flex gap-4 px-2 text-xl text-black/25"
                >
                  <span>‹</span>
                  <span>›</span>
                </div>
                <a
                  href={profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onPointerDown={(e) => e.stopPropagation()}
                  className="flex-1 min-w-0 truncate text-center text-sm py-1.5 px-3 rounded-lg bg-black/5 hover:bg-black/10 text-black/70"
                >
                  linkedin.com/in/chathura-jayashan-1443a8396
                </a>
                <span
                  aria-hidden
                  className="hidden sm:block text-xl text-black/50"
                >
                  +
                </span>
              </header>

              {/* Web page */}
              <div className="text-left">
                <div className="h-32 md:h-40 bg-[#d2d2d7]" />
                <div className="px-6 md:px-8 pb-8">
                  <img
                    src={link}
                    alt="Chathura Jayashan"
                    className="relative -mt-16 mb-4 w-32 h-32 rounded-full object-cover border-4 border-white"
                  />
                  <h1 className="text-3xl font-semibold tracking-tight">
                    Chathura Jayashan
                  </h1>
                  <h2 className="mt-1 text-lg text-black/70">
                    Full-Stack Developer & DevOps Enthusiast
                  </h2>
                  <p className="mt-3 max-w-md text-black/50">
                    Systemizing businesses through high-performance web
                    architecture.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2 rounded-full bg-[#0071E3] text-white font-medium hover:brightness-110"
                    >
                      View LinkedIn profile
                    </a>
                    <button
                      type="button"
                      onClick={() => navigate("/game")}
                      className="px-5 py-2 rounded-full border border-black/15 font-medium hover:bg-black/5"
                    >
                      Play a game
                    </button>
                  </div>
                </div>
              </div>
            </motion.section>
          ) : (
            <motion.button
              key="icon"
              type="button"
              onClick={() => setIsOpen(true)}
              initial={{ scale: 0, y: 80 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0 }}
              whileHover={{ scale: 1.15 }}
              whileTap={{ y: -14 }}
              className="flex flex-col items-center gap-2 text-sm"
            >
              <span className="flex items-center justify-center w-16 h-16 rounded-[22%] text-3xl bg-gradient-to-b from-zinc-300 to-zinc-500 shadow-lg"></span>
              Safari
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default Linkdin;
