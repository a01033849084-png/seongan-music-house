import { useState } from 'react';
import React from 'react';
import ReactDOM from 'react-dom/client';
import '../styles.css';

type Post = {
  id: string;
  category: 'AI 그림' | 'AI 음악' | 'AI 소설';
  title: string;
  excerpt: string;
  mood: string;
};

const posts: Post[] = [
  {
    id: 'moon-garden-portrait',
    category: 'AI 그림',
    title: '달빛 정원의 유리 초상',
    excerpt: '젖은 별가루와 유리 꽃잎이 겹쳐지는 장면을 이미지 시리즈로 남긴 작업 노트.',
    mood: '몽환 · 푸른 발광 · 정적',
  },
  {
    id: 'midnight-choir',
    category: 'AI 음악',
    title: 'Midnight Choir in Mist',
    excerpt: '새벽 안개에서 올라오는 코러스와 저음 신스를 엮은 트랙 메모와 샘플 클립.',
    mood: '신비 · 성가대 잔향 · 심해 저음',
  },
  {
    id: 'mirror-castle',
    category: 'AI 소설',
    title: '거울 성의 마지막 사서',
    excerpt: '기억을 책으로 봉인하는 사서의 독백 형식으로 쓴 챕터 초안.',
    mood: '고딕 · 환상 · 미스터리',
  },
];

function App() {
  const [active, setActive] = useState(posts[0]);

  return (
    <div className="site-bg">
      <div className="aurora" />
      <main className="container">
        <header className="hero">
          <p className="eyebrow">MYSTIC CREATION LOG</p>
          <h1>몽환과 신비를 입은 나만의 창작 블로그</h1>
          <p>
            AI 그림, 음악, 소설을 한 공간에 모아 기록하는 개인 아틀리에.
            <br />
            이곳의 작품은 모두 <strong>AI 협업으로 제작</strong>되었음을 숨기지 않고 명확히 남깁니다.
          </p>
        </header>

        <section className="grid">
          <aside className="panel">
            <h2>창작 카테고리</h2>
            {posts.map((post) => (
              <button
                key={post.id}
                onClick={() => setActive(post)}
                className={`post-btn ${active.id === post.id ? 'active' : ''}`}
              >
                <span>{post.category}</span>
                <strong>{post.title}</strong>
                <small>{post.mood}</small>
              </button>
            ))}
          </aside>

          <article className="panel spotlight">
            <p className="badge">{active.category}</p>
            <h2>{active.title}</h2>
            <p>{active.excerpt}</p>
            <div className="meta">분위기: {active.mood}</div>
          </article>
        </section>

        <footer className="panel footer-note">
          <strong>AI 사용 고지</strong>
          <p>
            이미지 생성, 사운드 디자인, 문장 초안에 AI 도구를 사용했고,
            최종 큐레이션과 감정선 편집은 창작자인 내가 직접 진행합니다.
          </p>
        </footer>
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
