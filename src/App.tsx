import { useEffect, useMemo, useState } from 'react';

type Cell = 'empty' | 'wall' | 'snack' | 'goal';

type GameState = 'intro' | 'playing' | 'clear' | 'gameover';

const COLS = 16;
const ROWS = 12;
const TOTAL_SNACKS = 8;
const START = { x: 1, y: 1 };
const GOAL = { x: 14, y: 10 };

const walls = new Set([
  '4,0','4,1','4,2','4,3','4,4','4,5','4,8','4,9','4,10','4,11',
  '8,1','8,2','8,3','8,4','8,7','8,8','8,9','8,10',
  '11,0','11,1','11,4','11,5','11,6','11,7','11,10','11,11',
  '1,6','2,6','3,6','5,6','6,6','7,6','9,6','10,6','12,6','13,6','14,6'
]);

const snackPositions = ['2,2','6,2','10,2','13,3','2,9','6,9','10,9','13,10'];

const keyOf = (x: number, y: number) => `${x},${y}`;

export default function App() {
  const [state, setState] = useState<GameState>('intro');
  const [player, setPlayer] = useState(START);
  const [collected, setCollected] = useState<Set<string>>(new Set());
  const [moves, setMoves] = useState(0);
  const [message, setMessage] = useState('숲속 라면 냄새를 찾아 떠날 준비를 하세요!');

  const reset = () => {
    setState('intro');
    setPlayer(START);
    setCollected(new Set());
    setMoves(0);
    setMessage('숲속 라면 냄새를 찾아 떠날 준비를 하세요!');
  };

  const start = () => {
    setState('playing');
    setMessage('방향키/WASD로 이동해서 스낵 8개를 모은 뒤 냄비로 가세요!');
  };

  useEffect(() => {
    if (state !== 'playing') return;
    const onKey = (e: KeyboardEvent) => {
      const dir =
        e.key === 'ArrowUp' || e.key.toLowerCase() === 'w' ? [0, -1] :
        e.key === 'ArrowDown' || e.key.toLowerCase() === 's' ? [0, 1] :
        e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a' ? [-1, 0] :
        e.key === 'ArrowRight' || e.key.toLowerCase() === 'd' ? [1, 0] : null;

      if (!dir) return;
      const [dx, dy] = dir;
      const nx = player.x + dx;
      const ny = player.y + dy;

      if (nx < 0 || ny < 0 || nx >= COLS || ny >= ROWS) {
        setState('gameover');
        setMessage('길을 잃었다! 숲 바깥으로 나가버렸어요. 다시 도전!');
        return;
      }
      if (walls.has(keyOf(nx, ny))) {
        setMessage('통나무 벽! 다른 길을 찾아보자.');
        return;
      }

      setMoves((m) => m + 1);
      setPlayer({ x: nx, y: ny });

      const k = keyOf(nx, ny);
      if (snackPositions.includes(k) && !collected.has(k)) {
        const next = new Set(collected);
        next.add(k);
        setCollected(next);
        setMessage(`오독오독 스낵 획득! (${next.size}/${TOTAL_SNACKS})`);
      }

      if (nx === GOAL.x && ny === GOAL.y) {
        if (collected.size === TOTAL_SNACKS) {
          setState('clear');
          setMessage('대성공! 2026 너구리 셰프 완성 🍜✨');
        } else {
          setMessage(`냄비는 찾았지만 재료가 부족해요. (${collected.size}/${TOTAL_SNACKS})`);
        }
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [state, player, collected]);

  const grid = useMemo(() => {
    const cells: Cell[][] = [];
    for (let y = 0; y < ROWS; y += 1) {
      const row: Cell[] = [];
      for (let x = 0; x < COLS; x += 1) {
        const k = keyOf(x, y);
        if (walls.has(k)) row.push('wall');
        else if (x === GOAL.x && y === GOAL.y) row.push('goal');
        else if (snackPositions.includes(k) && !collected.has(k)) row.push('snack');
        else row.push('empty');
      }
      cells.push(row);
    }
    return cells;
  }, [collected]);

  return (
    <main className="game-wrap">
      <h1>옛날 너구리 게임 2026</h1>
      <p className="sub">레트로 감성 + 네온 UI 리메이크</p>

      <section className="hud">
        <span>상태: {state}</span>
        <span>이동: {moves}</span>
        <span>스낵: {collected.size}/{TOTAL_SNACKS}</span>
      </section>

      <section className="board" style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)` }}>
        {grid.flatMap((row, y) => row.map((cell, x) => {
          const isPlayer = player.x === x && player.y === y;
          return (
            <div key={`${x}-${y}`} className={`cell ${cell} ${isPlayer ? 'player' : ''}`}>
              {isPlayer ? '🦝' : cell === 'wall' ? '🪵' : cell === 'snack' ? '🍘' : cell === 'goal' ? '🍜' : ''}
            </div>
          );
        }))}
      </section>

      <p className="msg">{message}</p>

      <section className="actions">
        {state === 'intro' && <button onClick={start}>게임 시작</button>}
        {(state === 'clear' || state === 'gameover') && <button onClick={reset}>처음부터 다시</button>}
        {state === 'playing' && <button onClick={() => setState('gameover')}>포기하기</button>}
      </section>
    </main>
  );
}
