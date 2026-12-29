import React, { useRef } from "react";
import {
  motion,
  MotionConfig,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { FaReact, FaNodeJs, FaDocker, FaAws } from "react-icons/fa";
import {
  SiTypescript,
  SiSpringboot,
  SiKubernetes,
  SiPostgresql,
} from "react-icons/si";

import MacHero from "./MacHero";
import Land2 from "./Land2";
import Linkdin from "./Linkdin";
import ActivityGraph from "./Contribution";
import AppleLanguageStats from "./Matrics";

/* SF Pro on Apple devices, Inter everywhere else */
const font =
  '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", "Segoe UI", sans-serif';
const rainbow =
  "linear-gradient(100deg,#64D2FF,#0A84FF 25%,#BF5AF2 55%,#FF375F 80%,#FF9F0A)";

/* Ordered the way a request travels: screen to server */
const layers = [
  {
    name: "Interface",
    color: "#0A84FF",
    note: "What people see and touch.",
    tools: [
      [FaReact, "React"],
      [SiTypescript, "TypeScript"],
    ],
  },
  {
    name: "Services",
    color: "#BF5AF2",
    note: "APIs and business logic.",
    tools: [
      [FaNodeJs, "Node.js"],
      [SiSpringboot, "Spring Boot"],
    ],
  },
  {
    name: "Data",
    color: "#FF375F",
    note: "Where information lives.",
    tools: [[SiPostgresql, "PostgreSQL"]],
  },
  {
    name: "Infrastructure",
    color: "#FF9F0A",
    note: "How it ships and stays running.",
    tools: [
      [FaDocker, "Docker"],
      [SiKubernetes, "Kubernetes"],
      [FaAws, "AWS"],
    ],
  },
];

function StackRows() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 70, damping: 22 });
  const left = useTransform(smooth, [0, 1], ["0%", "-35%"]);
  const right = useTransform(smooth, [0, 1], ["-35%", "0%"]);
  const tools = layers.flatMap((l) =>
    l.tools.map(([Icon, label]) => [Icon, label, l.color]),
  );
  return (
    <div ref={ref} className="mt-16 space-y-4 overflow-hidden py-2">
      {[
        [tools.slice(0, 4), left],
        [tools.slice(4), right],
      ].map(([row, x], r) => (
        <motion.ul key={r} style={{ x }} className="flex w-max gap-4">
          {[...row, ...row, ...row].map(([Icon, label, color], i) => (
            <motion.li
              key={i}
              aria-hidden={i >= row.length}
              whileHover={{ y: -6, scale: 1.03 }}
              className="flex items-center gap-4 rounded-[2rem] bg-white px-8 py-5 text-3xl font-semibold tracking-tight md:text-5xl"
            >
              <Icon aria-hidden="true" style={{ color }} />
              {label}
            </motion.li>
          ))}
        </motion.ul>
      ))}
    </div>
  );
}

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

function About() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.6"],
  });
  const words =
    "Engineering excellence through minimal, scalable design.".split(" ");
  return (
    <section
      id="about"
      ref={ref}
      className="mx-auto max-w-5xl px-6 py-32 text-center md:py-48"
    >
      <h2 className="text-[clamp(2.5rem,7vw,5.5rem)] font-semibold leading-[1.06] tracking-[-0.035em]">
        {words.map((w, i) => (
          <Word
            key={i}
            progress={scrollYProgress}
            range={[i / words.length, (i + 1) / words.length]}
          >
            {w}
          </Word>
        ))}
      </h2>
      <p className="mx-auto mt-8 max-w-xl text-xl leading-relaxed text-[#6E6E73]">
        I build systems that bridge the gap between complexity and clarity, from
        frontend interfaces to cloud infrastructure.
      </p>
    </section>
  );
}

export default function Landing1() {
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="overflow-x-clip bg-[#F5F5F7] text-[#1D1D1F] antialiased"
        style={{ fontFamily: font }}
      >
        <style>{`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');`}</style>
        <motion.div
          style={{ scaleX: bar, background: rainbow }}
          className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left"
        />

        <MacHero />

        <Land2 />
        <ActivityGraph />
        <AppleLanguageStats />

        <section id="stack" className="py-28">
          <h2 className="mx-auto max-w-6xl px-6 text-center text-[clamp(2.25rem,5vw,4rem)] font-semibold tracking-[-0.03em]">
            Built with a modern stack.
          </h2>
          <StackRows />
        </section>

        <About />

        <div id="contact">
          <Linkdin />
        </div>
      </div>
    </MotionConfig>
  );
}
