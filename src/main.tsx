import { StrictMode, useState } from 'react';
import ReactDOM from 'react-dom/client';
import '../styles.css';

type Work = {
  id: string;
  category: '그림' | '음악' | '이야기';
  title: string;
  excerpt: string;
  mood: string;
};

const works: Work[] = [
  {
    id: 'woljeongan',
    category: '그림',
    title: '〈월정안 月井眼〉',
    excerpt:
      '달·우물·눈이 하나로 겹친 백사 누아 아트의 대표 상징. 형태는 같지만 작품마다 서로 다른 기억과 의미를 품는다.',
    mood: '달 · 우물 · 눈 · 작은 붉은 별',
  },
  {
    id: 'five-shadows-one-red-star',
    category: '음악',
    title: '〈다섯 그림자, 하나의 붉은 별〉',
    excerpt:
      'BLACK RED STAR 다섯 멤버의 악기 모티프가 하나의 붉은 별 선율로 합쳐지는 긴 연주곡. 비의 정적에서 시작해 78 BPM과 156 BPM의 파동을 건넌다.',
    mood: 'BLACK RED STAR · 비 · 78→156 BPM',
  },
  {
    id: 'ryu-muheun-seo-idam',
    category: '이야기',
    title: '류무흔 × 서이담',
    excerpt:
      '잊힌 이름을 지우러 온 망각 기록관의 관리자와, 잊힌 사람들을 끝까지 기록하는 사람. 삭제의 명령과 기억의 존엄이 조용히 맞선다.',
    mood: '망각 · 기록 · 잊힌 이름',
  },
];

function App() {
  const [activeId, setActiveId] = useState(works[0].id);
  const active = works.find((work) => work.id === activeId) ?? works[0];

  return (
    <div className="site-shell">
      <a className="skip-link" href="#works">작품 기록으로 바로가기</a>
      <div className="paper-grain" aria-hidden="true" />
      <div className="red-star" aria-hidden="true">★</div>

      <main className="container">
        <header className="hero">
          <p className="eyebrow">BAEKSARIN NOIRE · WHITE SERPENT NOIR ART</p>
          <h1>
            어둠에서 빛으로,
            <span>지워지지 않도록 기록하는 창작 저택</span>
          </h1>
          <p className="hero-copy">
            서몽아(Seo Monga)가 그림·음악·이야기를 오가며 만드는 세계입니다.
            비와 안개, 젖은 유리, 거울과 기억 사이에 작은 붉은 별 하나를 남깁니다.
          </p>
          <p className="symbol-note">
            <strong>대표 상징 · 〈월정안 月井眼〉</strong>
            달·우물·눈이 겹친 하나의 형태, 작품마다 달라지는 하나의 의미
          </p>
        </header>

        <section className="works-grid" id="works" aria-labelledby="works-title">
          <div className="panel work-list">
            <p className="section-kicker">SELECTED RECORDS</p>
            <h2 id="works-title">세 갈래의 창작 기록</h2>
            <div className="work-buttons">
              {works.map((work) => (
                <button
                  type="button"
                  key={work.id}
                  onClick={() => setActiveId(work.id)}
                  className={`work-button ${active.id === work.id ? 'active' : ''}`}
                  aria-pressed={active.id === work.id}
                  aria-controls="selected-work"
                >
                  <span>{work.category}</span>
                  <strong>{work.title}</strong>
                  <small>{work.mood}</small>
                </button>
              ))}
            </div>
          </div>

          <article className="panel selected-work" id="selected-work" aria-live="polite">
            <p className="category-label">{active.category}</p>
            <h2>{active.title}</h2>
            <p>{active.excerpt}</p>
            <div className="mood-line">{active.mood}</div>
          </article>
        </section>

        <footer className="panel credit-panel">
          <div>
            <p className="seal">HUMAN × AI · BAEKSARIN NOIRE 2026</p>
            <p>
              이미지 생성, 사운드 디자인, 문장 초안에 AI 도구를 사용했고,
              최종 큐레이션과 감정선 편집은 창작자인 내가 직접 진행합니다.
            </p>
          </div>
          <div className="credits">
            <strong>Concept &amp; Direction by Seo Monga.</strong>
            <span>Created with Ruben &amp; Seongan ★</span>
          </div>
        </footer>
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
