import {
  activations,
  divisions,
  members,
  projectIdentity,
  roadmap,
  services,
  sprints,
} from "./data";

export default function App() {
  return (
    <main className="agency-page">
      <header className="hero">
        <p className="eyebrow">SEONGAN MUSIC HOUSE · METAL AGENCY</p>
        <h1>{projectIdentity.groupName} · 가상 블랙메탈 5인 프로젝트</h1>
        <p className="subtitle">{projectIdentity.subTitle}</p>
        <p className="motto">"{projectIdentity.motto}"</p>
        <div className="hero-cta">
          <a className="btn primary" href="mailto:demo@seongan-metal.com">프로젝트 문의</a>
          <a className="btn ghost" href="#members">5인 포지션 보기</a>
        </div>
      </header>

      <section className="section poster-section" aria-label="Astraeon Poster">
        <img
          className="poster-image"
          src={projectIdentity.posterImage}
          alt="ASTRAEON 5인 멤버 포스터"
          loading="lazy"
        />
      </section>

      <section id="members" className="section">
        <h2>Virtual Black Metal 5</h2>
        <p className="section-copy">요청하신 새 이미지 기준 멤버명/포지션/캐릭터를 반영했습니다.</p>
        <div className="members-grid">
          {members.map((member) => (
            <article className="member-card" key={member.stageName} style={{ borderColor: member.color }}>
              <p className="tagline" style={{ color: member.color }}>{member.stageName}</p>
              <h3>{member.role}</h3>
              <p className="epithet">{member.epithet}</p>
              <p>{member.specialty}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>뭘 할 수 있지? (실행 플랜)</h2>
        <ul className="activation-list">
          {activations.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2>90일 런칭 스프린트</h2>
        <div className="sprint-table" role="table" aria-label="90일 런칭 계획">
          <div className="sprint-head" role="row">
            <strong>기간</strong>
            <strong>목표</strong>
            <strong>산출물</strong>
          </div>
          {sprints.map((sprint) => (
            <div className="sprint-row" role="row" key={sprint.period}>
              <span>{sprint.period}</span>
              <span>{sprint.goal}</span>
              <span>{sprint.deliverable}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="divisions" className="section">
        <h2>Genre Divisions</h2>
        <p className="section-copy">서브장르별 A&R 팀이 독립적으로 움직이며, 맞춤형 성장 로드맵을 제공합니다.</p>
        <div className="grid">
          {divisions.map((division) => (
            <article className="card" key={division.id}>
              <p className="tagline">{division.tagline}</p>
              <h3>{division.name}</h3>
              <p className="tone">{division.tone}</p>
              <p>{division.strategy}</p>
              <p className="producer">{division.producer}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Core Services</h2>
        <div className="services-grid">
          {services.map((service) => (
            <article className="service" key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Artist Roadmap</h2>
        <ol className="roadmap">
          {roadmap.map((item) => (
            <li key={item.step}>
              <p className="step">{item.step}</p>
              <div>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <footer className="contact">
        <h2>Contact</h2>
        <p>데모 접수: demo@seongan-metal.com</p>
        <p>비즈니스 제휴: biz@seongan-metal.com</p>
        <p className="note">이미지 파일은 public/images/astraeon-poster.jpg 로 넣어주세요.</p>
      </footer>
    </main>
  );
}
