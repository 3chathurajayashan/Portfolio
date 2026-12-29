import React, { useState } from "react";
import { motion, useDragControls } from "framer-motion";

export function Frame({
  title,
  className,
  area,
  desktop,
  z,
  onFocus,
  onClose,
  style,
  children,
}) {
  const drag = useDragControls();
  return (
    <motion.div
      role="dialog"
      aria-label={title}
      className={`mac-frame ${className}`}
      style={{ ...style, zIndex: z }}
      drag={desktop}
      dragControls={drag}
      dragListener={false}
      dragConstraints={area}
      dragMomentum={false}
      initial={{ opacity: 0, scale: 0.85, y: 40 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.2, y: 400 }}
      transition={{ type: "spring", stiffness: 220, damping: 24 }}
      onPointerDown={onFocus}
    >
      <div className="mac-lights" onPointerDown={(e) => drag.start(e)}>
        {["#ff5f57", "#febc2e"].map((c, i) => (
          <button
            key={c}
            aria-label={i ? "Minimize" : "Close"}
            style={{ background: c }}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={onClose}
          />
        ))}
      </div>
      {children}
    </motion.div>
  );
}

const notes = [
  {
    id: "about",
    title: "Hello, I’m Chathura",
    art: ["#8ec5fc", "#e0c3fc"],
    tags: ["Frontend", "Infrastructure"],
    body: "I build systems that bridge the gap between complexity and clarity, from frontend interfaces to cloud infrastructure.",
  },
  {
    id: "work",
    title: "SilverLine IT",
    art: ["#43524a", "#a8b89a"],
    tags: ["Software Engineering Intern"],
    body: "I’m a Software Engineering Intern at SilverLine IT PVT Ltd.",
  },
  {
    id: "edu",
    title: "Studying at SLIIT",
    art: ["#f6d365", "#fda085"],
    tags: ["BSc (Hons)", "Software Engineering"],
    body: "BSc (Hons) in Information Technology, specializing in Software Engineering.",
  },
  {
    id: "stack",
    title: "My stack",
    art: ["#667eea", "#764ba2"],
    tags: [
      "React",
      "TypeScript",
      "Node.js",
      "Spring Boot",
      "PostgreSQL",
      "Docker",
      "Kubernetes",
      "AWS",
    ],
    body: "Engineering excellence through minimal, scalable design. These are the tools I build with.",
  },
];

export function Journal({ onProjects, onContact, ...frame }) {
  const [n, setN] = useState(0);
  const [large, setLarge] = useState(false);
  const note = notes[n];
  return (
    <Frame {...frame} title="My journal" className="mac-journal">
      <aside>
        {notes.map((x, i) => (
          <button key={x.id} aria-pressed={i === n} onClick={() => setN(i)}>
            <span
              style={{
                background: `linear-gradient(150deg,${x.art[0]},${x.art[1]})`,
              }}
            />
            <b>{x.title}</b>
            <small>{x.body}</small>
          </button>
        ))}
      </aside>
      <section>
        <header>
          <button
            aria-label="Next note"
            onClick={() => setN((n + 1) % notes.length)}
          >
            ›
          </button>
          <button
            aria-label="Change text size"
            onClick={() => setLarge(!large)}
          >
            Aa
          </button>
          <button onClick={onProjects}>Projects</button>
          <button onClick={onContact}>Contact</button>
        </header>
        <motion.article
          key={note.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2>{note.title}</h2>
          <p style={{ fontSize: large ? 19 : 15 }}>{note.body}</p>
          <div
            className="mac-cover"
            style={{
              background: `linear-gradient(150deg,${note.art[0]},${note.art[1]})`,
            }}
          >
            {note.tags.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </motion.article>
      </section>
    </Frame>
  );
}

const run = (t) => {
  const s = [Number(t[0])];
  for (let i = 1; i + 1 < t.length; i += 2) {
    const v = Number(t[i + 1]);
    if (t[i] === "×") s[s.length - 1] *= v;
    else if (t[i] === "÷") s[s.length - 1] /= v;
    else s.push(t[i] === "−" ? -v : v);
  }
  return String(Math.round(s.reduce((a, b) => a + b, 0) * 1e8) / 1e8);
};
const keys = [
  "⌫",
  "AC",
  "%",
  "÷",
  "7",
  "8",
  "9",
  "×",
  "4",
  "5",
  "6",
  "−",
  "1",
  "2",
  "3",
  "+",
  "+/−",
  "0",
  ".",
  "=",
];

export function Calculator(frame) {
  const [{ t, done, history }, set] = useState({
    t: ["0"],
    done: false,
    history: "",
  });
  const press = (k) => {
    let next = [...t];
    const last = next[next.length - 1];
    const isOp = "÷×−+".includes(last);
    const edit = (v) => (next[next.length - 1] = v);
    if (k === "AC") next = ["0"];
    else if (k === "=")
      return set({ t: [run(next)], done: true, history: next.join("") });
    else if ("÷×−+".includes(k)) isOp ? edit(k) : next.push(k);
    else if (k === "⌫")
      last.length > 1 && !isOp
        ? edit(last.slice(0, -1))
        : next.length > 1
          ? next.pop()
          : edit("0");
    else if (k === "%") !isOp && edit(String(Number(last) / 100));
    else if (k === "+/−") !isOp && edit(String(-Number(last)));
    else if (isOp) next.push(k === "." ? "0." : k);
    else if (done) next = [k === "." ? "0." : k];
    else if (k !== "." || !last.includes("."))
      edit(last === "0" && k !== "." ? k : last + k);
    set({ t: next, done: false, history: "" });
  };
  return (
    <Frame {...frame} title="Calculator" className="mac-calc">
      <output>
        <small>{history}</small>
        {t.join("")}
      </output>
      <div className="mac-keys">
        {keys.map((k) => (
          <motion.button
            key={k}
            whileTap={{ scale: 0.88 }}
            onClick={() => press(k)}
            className={"÷×−+=".includes(k) ? "op" : ""}
          >
            {k}
          </motion.button>
        ))}
      </div>
    </Frame>
  );
}

export const appCss = `
.mac .mac-win{z-index:35}
.mac-frame{position:absolute;border-radius:28px;text-align:left;box-shadow:inset 0 1px 1px rgba(255,255,255,.8),0 30px 80px rgba(0,0,0,.35);backdrop-filter:blur(40px) saturate(1.6)}
.mac-lights{display:flex;gap:9px;padding:16px 18px 10px;cursor:grab;touch-action:none}
.mac .mac-lights button{width:14px;height:14px;border-radius:50%}
.mac-journal{top:96px;left:max(16px,calc(50% - 480px));width:min(820px,calc(100% - 32px));display:grid;grid-template-columns:270px 1fr;grid-template-rows:auto 440px;background:rgba(244,245,246,.85);color:#1d1d1f}
.mac-journal>.mac-lights{grid-column:1/-1}
.mac-journal aside{display:grid;grid-template-columns:1fr 1fr;align-content:start;gap:10px;margin:0 0 10px 10px;padding:10px;overflow:auto;border-radius:20px;background:rgba(255,255,255,.7)}
.mac .mac-journal aside button{display:flex;flex-direction:column;gap:6px;padding:8px;border-radius:14px;text-align:left;background:#fff;box-shadow:0 4px 14px rgba(0,0,0,.08)}
.mac .mac-journal aside button[aria-pressed="true"]{box-shadow:0 0 0 2px #0a84ff}
.mac-journal aside span{height:58px;border-radius:9px}
.mac-journal aside b{font:600 15px/1.15 "Iowan Old Style",Georgia,serif}
.mac-journal aside small{font-size:10px;color:#777;height:40px;overflow:hidden}
.mac-journal section{padding:0 22px;overflow:auto}
.mac-journal header{display:flex;justify-content:flex-end;gap:8px}
.mac .mac-journal header button{padding:7px 14px;border-radius:99px;background:#fff;box-shadow:0 2px 10px rgba(0,0,0,.1);font-size:13px}
.mac .mac-journal h2{margin:18px 0 10px;font:600 32px/1.15 "Iowan Old Style",Georgia,serif;color:#1d1d1f;text-align:left}
.mac .mac-journal p{line-height:1.6}
.mac-cover{display:flex;flex-wrap:wrap;align-content:flex-end;gap:8px;min-height:180px;margin:20px 0;padding:14px;border-radius:22px}
.mac-cover span{padding:5px 12px;border-radius:99px;font-size:12px;font-weight:600;background:rgba(255,255,255,.8)}
.mac-calc{top:250px;left:min(calc(100% - 256px),calc(50% + 230px));width:240px;background:rgba(32,32,34,.88);color:#fff}
.mac-calc output{display:block;margin:0 12px;padding:8px 14px;min-height:82px;border-radius:16px;background:#151517;text-align:right;font-size:34px;font-weight:300;overflow:hidden;white-space:nowrap;direction:rtl}
.mac-calc output small{display:block;height:18px;font-size:13px;color:#999}
.mac-keys{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:12px}
.mac .mac-keys button{aspect-ratio:1;border-radius:50%;background:#4a4a4e;font-size:18px}
.mac .mac-keys button.op{background:#ff8d1a}
@media(max-width:1023px){.mac .mac-journal{left:16px;grid-template-columns:1fr;grid-template-rows:auto 150px 380px}.mac .mac-journal aside{grid-auto-flow:column;grid-template-columns:none;grid-auto-columns:130px;margin-right:10px}.mac .mac-calc{left:calc(50% - 120px)}}
`;
