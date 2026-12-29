import { useEffect, useRef, useState } from "react";

const W = 800;
const H = 500;

const HAZARDS = [
  { kind: "cow", say: "MOOOO! Rude!", sound: "moo", speed: 1 },
  { kind: "duck", say: "QUACK ATTACK!", sound: "quack", speed: 1.3 },
  { kind: "pothole", say: "My suspension!", sound: "splat", speed: 1 },
  { kind: "truck", say: "The truck wins!", sound: "crash", speed: 0.8 },
  {
    kind: "police",
    say: "License and bananas, please!",
    sound: "crash",
    speed: 1.5,
  },
  { kind: "banana", say: "WHEEE! Slippery!", sound: "slip", speed: 1 },
];

// Drawing helpers: every object is shaded vector art, seen from above.
function oval(c, x, y, rx, ry, color) {
  c.fillStyle = color;
  c.beginPath();
  c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  c.fill();
}

function box(c, x, y, w, h, r, color) {
  c.fillStyle = color;
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill();
}

function paint(c, w, dark, light) {
  const g = c.createLinearGradient(-w / 2, 0, w / 2, 0);
  g.addColorStop(0, dark);
  g.addColorStop(0.4, light);
  g.addColorStop(1, dark);
  return g;
}

function car(c, dark, light) {
  oval(c, 6, 6, 29, 46, "rgba(0,0,0,.35)");
  [-30, 14].forEach((y) => {
    box(c, -27, y, 9, 20, 3, "#111");
    box(c, 18, y, 9, 20, 3, "#111");
  });
  box(c, -23, -43, 46, 86, 14, paint(c, 46, dark, light));
  box(c, -18, -18, 36, 17, 6, paint(c, 36, "#14222e", "#6f93ad"));
  box(c, -17, -1, 34, 24, 4, paint(c, 34, dark, light));
  box(c, -17, 23, 34, 10, 4, "#1b2d3b");
  oval(c, -13, -39, 6, 3, "#fff6b0");
  oval(c, 13, -39, 6, 3, "#fff6b0");
  box(c, -19, 38, 10, 4, 2, "#ff2a2a");
  box(c, 9, 38, 10, 4, 2, "#ff2a2a");
}

const ART = {
  cow(c) {
    oval(c, 5, 6, 24, 34, "rgba(0,0,0,.3)");
    oval(c, 0, -4, 22, 31, paint(c, 44, "#bdb8ae", "#fff"));
    oval(c, -9, -12, 9, 12, "#222");
    oval(c, 10, 6, 8, 11, "#222");
    oval(c, -17, 24, 8, 4, "#222");
    oval(c, 17, 24, 8, 4, "#222");
    oval(c, 0, 29, 12, 13, "#eee9df");
    oval(c, 0, 38, 9, 6, "#e8a0a0");
    oval(c, -3, 38, 1.5, 2, "#5a2d2d");
    oval(c, 3, 38, 1.5, 2, "#5a2d2d");
    oval(c, -6, 27, 2, 2, "#000");
    oval(c, 6, 27, 2, 2, "#000");
    box(c, -1, -44, 2, 12, 1, "#333");
  },
  duck(c) {
    oval(c, 4, 5, 16, 21, "rgba(0,0,0,.3)");
    oval(c, 0, -3, 15, 21, paint(c, 30, "#c99a12", "#ffe45c"));
    oval(c, -9, -5, 5, 13, "#d9a918");
    oval(c, 9, -5, 5, 13, "#d9a918");
    oval(c, 0, 16, 10, 10, "#ffda33");
    oval(c, 0, 27, 6, 6, "#f77f00");
    oval(c, -4, 17, 2, 2, "#000");
    oval(c, 4, 17, 2, 2, "#000");
  },
  pothole(c) {
    oval(c, 0, 0, 32, 23, "#777b86");
    oval(c, 2, 2, 27, 18, "#282a31");
    oval(c, 5, 5, 17, 11, "#101115");
  },
  truck(c) {
    box(c, -24, -50, 56, 108, 6, "rgba(0,0,0,.35)");
    box(c, -28, -54, 56, 74, 4, paint(c, 56, "#8b929b", "#eef1f4"));
    for (let y = -42; y < 14; y += 14) box(c, -26, y, 52, 2, 1, "#8b929b");
    box(c, -25, 23, 50, 31, 9, paint(c, 50, "#0b3d91", "#3a86ff"));
    box(c, -20, 34, 40, 11, 4, "#1b2d3b");
  },
  police(c) {
    c.save();
    c.rotate(Math.PI);
    car(c, "#0c0d12", "#4a4e5a");
    box(c, -17, -1, 34, 24, 4, "#f4f4f4");
    const flash = Date.now() % 400 < 200;
    box(c, -16, 4, 15, 8, 2, flash ? "#ff1f1f" : "#701010");
    box(c, 1, 4, 15, 8, 2, flash ? "#123a80" : "#2f86ff");
    c.restore();
  },
  banana(c) {
    c.lineCap = "round";
    [
      [-24, 8],
      [22, 14],
      [3, -25],
    ].forEach(([x, y]) => {
      c.strokeStyle = "#b88a00";
      c.lineWidth = 12;
      c.beginPath();
      c.moveTo(0, 0);
      c.quadraticCurveTo(x, 0, x, y);
      c.stroke();
      c.strokeStyle = "#ffe14a";
      c.lineWidth = 8;
      c.stroke();
    });
    oval(c, 0, 0, 6, 6, "#6b4f00");
  },
  pizza(c) {
    oval(c, 4, 5, 25, 25, "rgba(0,0,0,.3)");
    oval(c, 0, 0, 25, 25, "#b9691f");
    oval(c, 0, 0, 20, 20, "#ffc94a");
    [
      [-9, -7],
      [8, -9],
      [10, 8],
      [-7, 10],
      [0, 0],
    ].forEach(([x, y]) => oval(c, x, y, 4.5, 4.5, "#b52a1c"));
  },
  tree(c) {
    oval(c, 10, 12, 34, 32, "rgba(0,0,0,.3)");
    oval(c, 0, 0, 34, 32, "#1f5c2c");
    oval(c, -8, -6, 24, 22, "#2f7d3a");
    oval(c, -12, -12, 12, 11, "#4a9c4c");
  },
  house(c) {
    box(c, -26, -24, 64, 62, 2, "rgba(0,0,0,.3)");
    box(c, -32, -30, 32, 60, 1, "#a8432f");
    box(c, 0, -30, 32, 60, 1, "#7d2f21");
    box(c, -1, -30, 2, 60, 1, "#d88a70");
    box(c, 10, -20, 9, 12, 1, "#555");
  },
};

const readBest = () => {
  try {
    return Number(localStorage.getItem("goofyBest")) || 0;
  } catch {
    return 0;
  }
};

export default function GoofyHighway() {
  const canvasRef = useRef(null);
  const audioRef = useRef(null);
  const mutedRef = useRef(false);
  const keys = useRef({});
  const game = useRef(null);

  const [status, setStatus] = useState("menu");
  const [muted, setMuted] = useState(false);
  const [final, setFinal] = useState(0);
  const [best, setBest] = useState(readBest);

  // All sounds are made in code, so no audio files are needed.
  function tone(from, to, time, type = "square", vol = 0.12, delay = 0) {
    const ac = audioRef.current;
    if (!ac || mutedRef.current) return;
    const t = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, t);
    osc.frequency.exponentialRampToValueAtTime(to, t + time);
    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + time);
    osc.connect(gain).connect(ac.destination);
    osc.start(t);
    osc.stop(t + time);
  }

  function play(name) {
    if (name === "pizza") {
      tone(600, 900, 0.08);
      tone(900, 1400, 0.1, "square", 0.1, 0.08);
    } else if (name === "honk") {
      [0, 0.22].forEach((d) => {
        tone(392, 390, 0.17, "sawtooth", 0.12, d);
        tone(494, 492, 0.17, "sawtooth", 0.12, d);
      });
    } else if (name === "moo") tone(180, 90, 0.8, "sawtooth", 0.25);
    else if (name === "quack") {
      tone(700, 300, 0.12, "sawtooth", 0.2);
      tone(650, 250, 0.15, "sawtooth", 0.2, 0.14);
    } else if (name === "slip") tone(200, 1500, 0.5, "sine", 0.25);
    else if (name === "splat") tone(250, 40, 0.3, "triangle", 0.4);
    else if (name === "crash") tone(140, 30, 0.5, "sawtooth", 0.3);
    else if (name === "lose") {
      [392, 370, 349, 262].forEach((f, i) =>
        tone(
          f,
          f * 0.95,
          i === 3 ? 0.8 : 0.3,
          "triangle",
          0.25,
          0.4 + i * 0.32,
        ),
      );
    }
  }

  function start() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC && !audioRef.current) audioRef.current = new AC();
    audioRef.current?.resume();
    keys.current = {};
    game.current = {
      x: W / 2,
      items: [],
      score: 0,
      lives: 3,
      frame: 0,
      spin: 0,
      safe: 0,
      msg: "Vroom vroom! Press SPACE to honk",
      msgTime: 150,
    };
    play("honk");
    setStatus("playing");
  }

  function honk() {
    const g = game.current;
    if (!g || status !== "playing") return;
    play("honk");
    g.msg = "BEEP BEEP! Move it!";
    g.msgTime = 50;
    // Honking scares nearby animals out of the way.
    g.items.forEach((o) => {
      if ((o.kind === "cow" || o.kind === "duck") && o.y > 180) {
        o.vx = o.x < g.x ? -7 : 7;
      }
    });
  }

  function toggleMute() {
    mutedRef.current = !mutedRef.current;
    setMuted(mutedRef.current);
  }

  useEffect(() => {
    const down = (e) => {
      const k = e.key.toLowerCase();
      if (
        status === "playing" &&
        [" ", "arrowleft", "arrowright", "arrowup", "arrowdown"].includes(k)
      ) {
        e.preventDefault();
      }
      keys.current[k] = true;
      if (k === " " && !e.repeat) honk();
    };
    const up = (e) => (keys.current[e.key.toLowerCase()] = false);
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, [status]);

  useEffect(() => {
    const ctx = canvasRef.current.getContext("2d");
    let id;
    let last = 0;

    const draw = (kind, x, y) => {
      ctx.save();
      ctx.translate(x, y);
      ART[kind](ctx);
      ctx.restore();
    };

    function drawRoad(frame) {
      const scroll = frame * 6;
      ctx.fillStyle = "#4f8a3c";
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#9b8c6c";
      ctx.fillRect(135, 0, 530, H);
      ctx.fillStyle = paint2;
      ctx.fillRect(150, 0, 500, H);
      for (let i = 0; i < 90; i++) {
        oval(
          ctx,
          155 + ((i * 137) % 490),
          (i * 83 + scroll) % H,
          1.5,
          1.5,
          "#777b83",
        );
      }
      ctx.fillStyle = "#eee";
      ctx.fillRect(160, 0, 6, H);
      ctx.fillRect(634, 0, 6, H);
      for (let y = -80; y < H; y += 80) {
        ctx.fillRect(312, y + (scroll % 80), 6, 40);
        ctx.fillRect(482, y + (scroll % 80), 6, 40);
      }
      for (let i = 0; i < 6; i++) {
        const y = ((i * 110 + scroll) % 660) - 60;
        draw(i % 2 ? "tree" : "house", 68, y);
        draw(i % 2 ? "house" : "tree", 732, y);
      }
    }

    const paint2 = ctx.createLinearGradient(150, 0, 650, 0);
    paint2.addColorStop(0, "#383b42");
    paint2.addColorStop(0.5, "#53565e");
    paint2.addColorStop(1, "#383b42");

    function drawCar(x, angle) {
      ctx.save();
      ctx.translate(x, 420);
      ctx.rotate(angle);
      car(ctx, "#7a0019", "#ff3355");
      ctx.restore();
    }

    function update(g) {
      g.frame++;
      g.msgTime--;
      g.safe--;
      const k = keys.current;
      const dir = (k.arrowright || k.d ? 1 : 0) - (k.arrowleft || k.a ? 1 : 0);
      if (g.spin > 0) {
        g.spin--;
        g.x += Math.sin(g.frame / 5) * 7;
      } else g.x += dir * 7;
      g.x = Math.max(175, Math.min(625, g.x));

      const level = Math.min(2, 1 + g.frame / 3600);
      if (g.frame % Math.floor(48 / level) === 0) {
        const treat = Math.random() < 0.3;
        const h = HAZARDS[Math.floor(Math.random() * HAZARDS.length)];
        g.items.push({
          ...(treat ? { kind: "pizza", speed: 1, treat } : h),
          x: 185 + Math.random() * 430,
          y: -30,
          vx: 0,
        });
      }
      if (g.frame % 80 === 0) tone(70, 100, 0.5, "sawtooth", 0.04); // engine

      g.items.forEach((o) => {
        o.y += 4.5 * o.speed * level;
        o.x += o.vx;
        if (Math.abs(o.x - g.x) > 42 || Math.abs(o.y - 420) > 52) return;
        if (o.treat) {
          o.gone = true;
          g.score += 10;
          g.msg = "PIZZA! +10";
          g.msgTime = 50;
          play("pizza");
        } else if (g.safe <= 0) {
          o.gone = true;
          g.msg = o.say;
          g.msgTime = 90;
          g.safe = 70;
          play(o.sound);
          if (o.kind === "banana") g.spin = 60;
          else g.lives--;
        }
      });
      g.items = g.items.filter((o) => !o.gone && o.y < H + 40);
      if (g.frame % 30 === 0) g.score++;

      if (g.lives <= 0) {
        play("lose");
        setFinal(g.score);
        setBest((b) => {
          const top = Math.max(b, g.score);
          try {
            localStorage.setItem("goofyBest", String(top));
          } catch {}
          return top;
        });
        setStatus("over");
      }
    }

    function loop(now) {
      id = requestAnimationFrame(loop);
      // Cap at about 60 updates a second so fast screens don't speed up the game.
      if (now - last < 15) return;
      last = now;
      const g = game.current;
      if (status === "playing") update(g);

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      drawRoad(g?.frame ?? 0);
      g?.items.forEach((o) => draw(o.kind, o.x, o.y));
      const spin = g?.spin ? (g.spin / 60) * Math.PI * 4 : 0;
      if (!g || g.safe <= 0 || g.frame % 10 < 6) drawCar(g?.x ?? W / 2, spin);

      if (g) {
        ctx.font = "bold 24px sans-serif";
        ctx.fillStyle = "#fff";
        ctx.fillText(`Score ${g.score}`, 75, 30);
        ctx.fillText(`Lives ${Math.max(0, g.lives)}`, 725, 30);
        if (g.msgTime > 0) {
          ctx.lineWidth = 6;
          ctx.strokeStyle = "#000";
          ctx.strokeText(g.msg, W / 2, 80);
          ctx.fillText(g.msg, W / 2, 80);
        }
      }
    }

    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, [status]);

  const button = {
    background: "#ffd60a",
    color: "#1d1d2b",
    border: "3px solid #1d1d2b",
    borderRadius: 30,
    padding: "12px 24px",
    margin: 5,
    fontSize: 18,
    fontWeight: "bold",
    cursor: "pointer",
    userSelect: "none",
    touchAction: "none",
  };

  const hold = (key) => ({
    onPointerDown: () => (keys.current[key] = true),
    onPointerUp: () => (keys.current[key] = false),
    onPointerLeave: () => (keys.current[key] = false),
    onPointerCancel: () => (keys.current[key] = false),
  });

  return (
    <div
      style={{
        maxWidth: 850,
        margin: "20px auto",
        padding: 16,
        borderRadius: 20,
        textAlign: "center",
        background: "#1c1f26",
        color: "#fff",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <h2 style={{ margin: "4px 0 12px", fontSize: 32 }}>Goofy Highway</h2>

      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        style={{ width: "100%", display: "block", borderRadius: 12 }}
      />

      {status !== "playing" && (
        <div>
          <h3>
            {status === "menu"
              ? "Your driver got his license from a cereal box"
              : `KABOOM! You scored ${final}. Your car has filed a complaint.`}
          </h3>
          <p>Eat pizza. Dodge cows. Honk at animals. Bananas make you spin!</p>
          <button style={button} onClick={start}>
            {status === "menu" ? "Start driving" : "Drive again"}
          </button>
        </div>
      )}

      <div style={{ marginTop: 10 }}>
        <button style={button} {...hold("arrowleft")}>
          Left
        </button>
        <button style={button} onClick={honk}>
          Honk
        </button>
        <button style={button} {...hold("arrowright")}>
          Right
        </button>
      </div>

      <p>Arrow keys or A/D to steer, SPACE to honk. Best score: {best}</p>
      <button style={{ ...button, fontSize: 14 }} onClick={toggleMute}>
        {muted ? "Sound off" : "Sound on"}
      </button>
    </div>
  );
}
