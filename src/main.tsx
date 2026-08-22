import { useEffect, useMemo, useRef, useState } from "react";
import ReactDOM from "react-dom/client";
import "./styles.css";

type Dir = -1 | 1;

type Enemy = {
  id: number;
  x: number;
  y: number;
  dir: Dir;
  trappedUntil: number;
  alive: boolean;
};

type Bubble = {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  bornAt: number;
};

const W = 960;
const H = 540;
const FLOOR_Y = H - 56;
const PLATFORMS = [
  { x: 90, y: 430, w: 260 },
  { x: 420, y: 370, w: 300 },
  { x: 160, y: 300, w: 220 },
  { x: 560, y: 250, w: 280 },
];

function onPlatform(x: number, y: number) {
  if (y >= FLOOR_Y) return FLOOR_Y;
  for (const p of PLATFORMS) {
    if (x >= p.x && x <= p.x + p.w && Math.abs(y - p.y) < 8) return p.y;
  }
  return null;
}

function App() {
  const [tick, setTick] = useState(0);
  const keys = useRef<Record<string, boolean>>({});
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [player, setPlayer] = useState({ x: 120, y: FLOOR_Y, vy: 0, facing: 1 as Dir });
  const [enemies, setEnemies] = useState<Enemy[]>([
    { id: 1, x: 680, y: FLOOR_Y, dir: -1, trappedUntil: 0, alive: true },
    { id: 2, x: 220, y: 300, dir: 1, trappedUntil: 0, alive: true },
    { id: 3, x: 730, y: 250, dir: -1, trappedUntil: 0, alive: true },
  ]);
  const [bubbles, setBubbles] = useState<Bubble[]>([]);

  useEffect(() => {
    const gameKeys = new Set(["arrowleft", "arrowright", "arrowup", "a", "d", "w", " "]);
    const updateKey = (e: KeyboardEvent, pressed: boolean) => {
      const key = e.key.toLowerCase();
      if (!gameKeys.has(key)) return;
      e.preventDefault();
      keys.current[key] = pressed;
    };
    const down = (e: KeyboardEvent) => updateKey(e, true);
    const up = (e: KeyboardEvent) => updateKey(e, false);
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => setTick((n) => n + 1), 16);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const pressed = keys.current;

    if (pressed[" "]) {
      setBubbles((b) => {
        const latest = b[b.length - 1];
        if (latest && Date.now() - latest.bornAt < 160) return b;
        return [...b, { id: Date.now(), x: player.x, y: player.y - 18, vx: player.facing * 5, vy: -1.3, bornAt: Date.now() }];
      });
    }

    setPlayer((p) => {
      let nx = p.x;
      let ny = p.y;
      let vy = p.vy + 0.45;
      let facing = p.facing;

      if (pressed["arrowleft"] || pressed["a"]) {
        nx -= 4;
        facing = -1;
      }
      if (pressed["arrowright"] || pressed["d"]) {
        nx += 4;
        facing = 1;
      }

      const standY = onPlatform(nx, ny + 1);
      const canJump = standY !== null && ny >= standY - 2;
      if ((pressed["arrowup"] || pressed["w"]) && canJump) vy = -10;

      ny += vy;
      const floorHit = onPlatform(nx, ny);
      if (floorHit !== null && ny > floorHit) {
        ny = floorHit;
        vy = 0;
      }
      nx = Math.max(20, Math.min(W - 20, nx));
      ny = Math.max(20, Math.min(H - 20, ny));
      return { x: nx, y: ny, vy, facing };
    });

    setBubbles((bs) =>
      bs
        .map((b) => ({ ...b, x: b.x + b.vx, y: b.y + b.vy, vy: b.vy - 0.03 }))
        .filter((b) => Date.now() - b.bornAt < 2000 && b.x > -20 && b.x < W + 20 && b.y > -20)
    );

    setEnemies((es) =>
      es.map((e) => {
        if (!e.alive) return e;
        const trapped = Date.now() < e.trappedUntil;
        if (trapped) return { ...e, y: e.y - 0.8 };
        const nx = e.x + e.dir * 1.8;
        const edge = nx < 20 || nx > W - 20;
        const stand = onPlatform(nx, e.y + 2);
        return {
          ...e,
          x: edge ? e.x : nx,
          y: stand ?? e.y + 1.6,
          dir: edge || stand === null ? (e.dir * -1) as Dir : e.dir,
        };
      })
    );

    setEnemies((es) => {
      const updated = es.map((e) => {
        if (!e.alive) return e;
        const hit = bubbles.some((b) => Math.hypot(b.x - e.x, b.y - e.y) < 26);
        if (hit && Date.now() >= e.trappedUntil) return { ...e, trappedUntil: Date.now() + 2200 };
        const stomp = Date.now() < e.trappedUntil && Math.hypot(player.x - e.x, player.y - e.y) < 24;
        if (stomp) {
          setScore((s) => s + 100);
          return { ...e, alive: false };
        }
        const playerHit = Date.now() >= e.trappedUntil && Math.hypot(player.x - e.x, player.y - e.y) < 20;
        if (playerHit) {
          setLives((l) => Math.max(0, l - 1));
          setPlayer((p) => ({ ...p, x: 120, y: FLOOR_Y, vy: 0 }));
        }
        return e;
      });
      if (updated.every((e) => !e.alive)) {
        setScore((s) => s + 500);
        return updated.map((e, i) => ({ ...e, alive: true, trappedUntil: 0, x: 180 + i * 240, y: FLOOR_Y - i * 60 }));
      }
      return updated;
    });
  }, [tick]);

  const hearts = useMemo(() => "❤".repeat(lives), [lives]);

  return (
    <main className="game-wrap">
      <h1>🫧 레트로 보글보글 미니게임</h1>
      <p>이동: ← → / A D · 점프: ↑ / W · 버블: Space</p>
      <div className="hud">점수: {score} · 목숨: {hearts || "0"}</div>
      <div className="stage" style={{ width: W, height: H }}>
        {PLATFORMS.map((p) => (
          <div key={`${p.x}-${p.y}`} className="platform" style={{ left: p.x, top: p.y, width: p.w }} />
        ))}
        <div className="player" style={{ left: player.x - 14, top: player.y - 24, transform: `scaleX(${player.facing})` }}>🐲</div>
        {enemies.filter((e) => e.alive).map((e) => (
          <div key={e.id} className={`enemy ${Date.now() < e.trappedUntil ? "trapped" : ""}`} style={{ left: e.x - 12, top: e.y - 20 }}>
            👾
          </div>
        ))}
        {bubbles.map((b) => (
          <div key={b.id} className="bubble" style={{ left: b.x - 10, top: b.y - 10 }}>🫧</div>
        ))}
      </div>
      {lives === 0 && <p className="game-over">GAME OVER - 새로고침해서 다시 시작!</p>}
    </main>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(<App />);
