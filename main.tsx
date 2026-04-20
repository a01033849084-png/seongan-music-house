import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play, Pause, Sparkles, Music2, Volume2, Eye, EyeOff } from "lucide-react";

const DEPLOY_INFO = {
  platform: "Vercel",
  domainPlaceholder: "seongan-music-house.vercel.app",
  musicFolder: "/public/music",
  imageFolder: "/public/images",
};

const songs = [
  {
    id: "crow-halo",
    title: "Crow Halo",
    subtitle: "검은 후광 아래, 까마귀의 잔향",
    mood: "다크 · 의식 · 몽환적 추락",
    audio: "/music/Crow Halo.wav",
    cover: "/images/crow-halo.jpg",
    theme: {
      glow: "rgba(180,160,255,0.25)",
      accent: "#9f7aea",
      accentSoft: "rgba(159,122,234,0.12)",
      bgA: "#030305",
      bgB: "#0a0714",
      bgC: "#140a1f",
    },
    lyrics: [
      "젖은 저녁 끝에",
      "검은 날개가 번지고",
      "타버린 하늘 아래",
      "우리 이름은 더 짙어져",
      "비에 젖은 머리칼",
      "식지 않는 눈빛들",
      "무너진 빛의 가장자리",
      "우린 서로를 불러내",
      "차갑게 식은 도시",
      "불 꺼진 심장 틈에",
      "검은 파도처럼 번져 오는",
      "말 못 한 사랑 하나",
      "흩어진 재 위로",
      "또 다른 별이 내려와",
      "잿빛 하늘 아래서도",
      "우린 아직 타오르니까",
      "Crow halo over us",
      "검은 후광이 번져 와",
      "사랑과 파멸 사이는",
      "이토록 아름다워",
      "젖은 날개의 후렴",
      "황혼 끝에 울려 퍼져",
      "무너져도 괜찮아",
      "우린 어둠 속에서",
      "더 찬란히 빛나니까",
      "숨을 삼킨 거리엔",
      "발자국도 잠겨 있고",
      "우릴 둘러싼 이 고요는",
      "폭풍보다 더 거칠어",
      "너의 이름 부르면",
      "검은 물결이 일고",
      "내 안의 오래된 폐허가",
      "다시 심장처럼 울어",
      "부서진 성가대",
      "하늘을 찢는 화음들",
      "돌아갈 수 없다면",
      "끝까지 아름답게 가",
      "상실과 구원 사이는",
      "이토록 가까워",
      "붉은 노을에 스며들어",
      "쓰러져도 괜찮아",
      "우린 슬픔 속에서",
      "더 선명히 피어나니까",
      "검은 새들이 원을 그려",
      "젖은 하늘을 덮을 때",
      "이 밤이 끝나도",
      "우린 사라지지 않아",
      "사랑은 칼날 같고",
      "아름다움은 비명 같아",
      "그래도 너와 함께라면",
      "추락마저 찬송가가 돼",
      "검은 후광이 피어 올라",
      "절망과 사랑 사이를",
      "우리 목소리가 가른다",
      "까마귀 떼와 함께 날아",
      "서로의 빛이 되니까",
      "타버린 저 하늘 아래",
      "우린 아직 젖어 있고",
      "검은 날개 끝에서",
      "천천히 다시 태어나",
    ],
  },
  {
    id: "crimson-star-ritual",
    title: "Crimson Star Ritual",
    subtitle: "붉은 별과 의식의 홀",
    mood: "의식 · 심장 · 붉은 파동",
    audio: "/music/song2.mp3",
    cover: "/images/cover2.jpg",
    theme: {
      glow: "rgba(255,59,107,0.34)",
      accent: "#ff3b6b",
      accentSoft: "rgba(255,59,107,0.14)",
      bgA: "#060507",
      bgB: "#16060d",
      bgC: "#2a0c18",
    },
    lyrics: [
      "붉은 신호가 켜지고",
      "심장 울림이 천천히 맞춰진다",
      "잠들던 감정이 금을 내며",
      "의식처럼 밤이 나를 부른다",
    ],
  },
  {
    id: "neon-rain-memory",
    title: "Neon Rain Memory",
    subtitle: "젖은 도시와 푸른 반사의 창",
    mood: "도시 · 반사 · 젖은 전율",
    audio: "/music/song3.mp3",
    cover: "/images/cover3.jpg",
    theme: {
      glow: "rgba(79,209,255,0.34)",
      accent: "#4fd1ff",
      accentSoft: "rgba(79,209,255,0.14)",
      bgA: "#04070a",
      bgB: "#07131d",
      bgC: "#0d2430",
    },
    lyrics: [
      "젖은 도시는 나를 비추고",
      "빛의 반사는 늦게 식는다",
      "기억은 빗물처럼 다시 흐르고",
      "네온은 밤의 피부에 남아 있다",
    ],
  },
];

function SerpentSpirit({ x, y, accent, isPlaying }: { x: number; y: number; accent: string; isPlaying: boolean }) {
  return (
    <motion.div
      className="pointer-events-none fixed z-40"
      animate={{
        left: `${x}%`,
        top: `${y}%`,
        rotate: isPlaying ? [0, 6, -4, 5, 0] : [0, 2, -2, 0],
        scale: isPlaying ? [1, 1.05, 1.02, 1.06, 1] : [1, 1.01, 1],
      }}
      transition={{
        left: { type: "spring", stiffness: 60, damping: 18 },
        top: { type: "spring", stiffness: 60, damping: 18 },
        rotate: { duration: isPlaying ? 3.8 : 6, repeat: Infinity, ease: "easeInOut" },
        scale: { duration: isPlaying ? 2.8 : 5.5, repeat: Infinity, ease: "easeInOut" },
      }}
      style={{ transform: "translate(-50%, -50%)" }}
    >
      <motion.svg width="120" height="92" viewBox="0 0 120 92" fill="none">
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <motion.path
          d="M89 18c-15-9-39-7-50 7-11 14-8 30 3 38 12 8 32 6 39-4 7-9 0-21-12-20-8 1-13 8-11 14 2 5 7 8 13 8"
          stroke="rgba(255,255,255,0.85)"
          strokeWidth="4"
          strokeLinecap="round"
          filter="url(#glow)"
          animate={{ pathLength: [0.85, 1, 0.9, 1], opacity: [0.72, 0.96, 0.76, 0.95] }}
          transition={{ duration: isPlaying ? 3 : 6, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.circle cx="82" cy="20" r="11" fill="rgba(255,255,255,0.12)" animate={{ scale: [1, 1.06, 1] }} transition={{ duration: 2.6, repeat: Infinity }} />
        <circle cx="79" cy="18" r="2.2" fill="white" />
        <circle cx="87" cy="18" r="2.2" fill="white" />
        <motion.path d="M79 25c2.2 2.5 6.8 2.5 9 0" stroke="white" strokeWidth="2" strokeLinecap="round" animate={{ y: [0, 1, 0] }} transition={{ duration: 2.2, repeat: Infinity }} />

        <motion.circle cx="98" cy="13" r="16" fill={accent} opacity="0.16" filter="url(#glow)" animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 3.2, repeat: Infinity }} />
      </motion.svg>
    </motion.div>
  );
}

export default function SeonganAIMusicSite() {
  const [mouse, setMouse] = useState({ x: 0.45, y: 0.42 });
  const [selectedSong, setSelectedSong] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [lyricIndex, setLyricIndex] = useState(0);
  const [exhibitionMode, setExhibitionMode] = useState(false);
  const [showPlaylist, setShowPlaylist] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const featuredSong = songs[selectedSong];

  useEffect(() => {
    setLyricIndex(0);
  }, [selectedSong]);

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setLyricIndex((prev) => (prev + 1) % featuredSong.lyrics.length);
    }, exhibitionMode ? 2600 : 2200);
    return () => window.clearInterval(id);
  }, [isPlaying, exhibitionMode, featuredSong.lyrics.length]);

  const serpentPosition = useMemo(
    () => ({
      x: 8 + mouse.x * 84,
      y: 12 + mouse.y * 72,
    }),
    [mouse]
  );

  const cinematicBg = useMemo(
    () => ({
      background: `
        radial-gradient(circle at ${20 + mouse.x * 40}% ${16 + mouse.y * 26}%, ${featuredSong.theme.glow}, transparent 24%),
        radial-gradient(circle at ${82 - mouse.x * 24}% ${18 + mouse.y * 18}%, rgba(255,255,255,0.08), transparent 18%),
        radial-gradient(circle at 50% 82%, ${featuredSong.theme.accentSoft}, transparent 30%),
        linear-gradient(180deg, ${featuredSong.theme.bgA} 0%, ${featuredSong.theme.bgB} 45%, ${featuredSong.theme.bgC} 100%)
      `,
    }),
    [mouse, featuredSong]
  );

  const handleSongChange = (index: number) => {
    setSelectedSong(index);
    setIsPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.load();
    }
  };

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setMouse({
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        });
      }}
      className="min-h-screen overflow-hidden text-white transition-all duration-1000"
      style={cinematicBg}
    >
      <div className="pointer-events-none fixed inset-0 opacity-50">
        <motion.div
          className="absolute inset-0"
          animate={{ opacity: isPlaying ? [0.45, 0.62, 0.48] : [0.35, 0.4, 0.35] }}
          transition={{ duration: isPlaying ? 3.4 : 6.4, repeat: Infinity, ease: "easeInOut" }}
          style={{
            background:
              "radial-gradient(circle at 50% 14%, rgba(255,255,255,0.08), transparent 16%), radial-gradient(circle at 16% 54%, rgba(180,190,255,0.06), transparent 18%), radial-gradient(circle at 82% 62%, rgba(255,180,220,0.06), transparent 22%)",
          }}
        />
        <motion.div
          className="absolute inset-0"
          animate={{ y: [0, -10, 0], opacity: [0.12, 0.2, 0.12] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.03) 50%, transparent 100%)",
          }}
        />
      </div>

      <SerpentSpirit x={serpentPosition.x} y={serpentPosition.y} accent={featuredSong.theme.accent} isPlaying={isPlaying} />

      <div className="fixed right-4 top-4 z-50 flex gap-2">
        <button
          onClick={() => setShowPlaylist((v) => !v)}
          className="rounded-full border border-white/15 bg-black/30 px-4 py-2 text-xs backdrop-blur hover:bg-white/10"
        >
          {showPlaylist ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
        <button
          onClick={() => setExhibitionMode((v) => !v)}
          className="rounded-full border border-white/15 bg-black/30 px-4 py-2 text-xs backdrop-blur hover:bg-white/10"
        >
          {exhibitionMode ? "전시 해제" : "전시 모드"}
        </button>
      </div>

      <main className="relative mx-auto flex min-h-screen w-full max-w-7xl items-center px-4 py-6 sm:px-6 sm:py-10 md:px-10">
        <div className={`grid w-full gap-5 sm:gap-8 ${showPlaylist && !exhibitionMode ? "lg:grid-cols-[0.72fr_1.28fr]" : "grid-cols-1"}`}>
          <AnimatePresence>
            {showPlaylist && !exhibitionMode && (
              <motion.aside
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                className="rounded-[1.6rem] sm:rounded-[2rem] border border-white/10 bg-black/25 p-4 sm:p-5 backdrop-blur-xl"
              >
                <div className="mb-5 flex items-center gap-2 text-sm text-zinc-300">
                  <Music2 className="h-4 w-4" />
                  성안의 전시 플레이리스트
                </div>
                <div className="space-y-3">
                  {songs.map((song, index) => (
                    <motion.button
                      key={song.id}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.985 }}
                      onClick={() => handleSongChange(index)}
                      className={`w-full rounded-[1.4rem] border p-4 text-left transition ${
                        selectedSong === index
                          ? "border-white/25 bg-white/12 shadow-[0_0_32px_rgba(255,255,255,0.06)]"
                          : "border-white/8 bg-white/5 hover:bg-white/10"
                      }`}
                    >
                      <div className="text-base font-semibold">{song.title}</div>
                      <div className="mt-1 text-sm text-zinc-400">{song.subtitle}</div>
                      <div className="mt-3 inline-flex rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-300">
                        {song.mood}
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          <section className="relative overflow-hidden rounded-[1.8rem] sm:rounded-[2.4rem] border border-white/10 bg-black/28 p-4 sm:p-6 shadow-2xl backdrop-blur-2xl md:p-10">
            <motion.div
              key={featuredSong.id}
              initial={{ opacity: 0, scale: 0.98, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.85, ease: "easeOut" }}
            >
              <div className={`grid gap-8 ${exhibitionMode ? "grid-cols-1" : "xl:grid-cols-[1.05fr_0.95fr] xl:items-center"}`}>
                <div className={exhibitionMode ? "text-center" : ""}>
                  <div className="mb-4 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs tracking-[0.24em] text-zinc-300">
                    WHITE SERPENT ATELIER
                  </div>
                  <h1 className={`font-semibold tracking-tight ${exhibitionMode ? "text-4xl sm:text-5xl md:text-7xl" : "text-3xl sm:text-4xl md:text-6xl"}`}>
                    성안의 음악 저택
                  </h1>
                  <p className={`mt-4 text-zinc-300 ${exhibitionMode ? "text-base sm:text-lg md:text-2xl" : "text-sm sm:text-base md:text-lg"}`}>
                    {featuredSong.title}
                  </p>
                  <p className={`mt-2 text-zinc-400 ${exhibitionMode ? "text-sm sm:text-base md:text-lg" : "text-xs sm:text-sm md:text-base"}`}>
                    {featuredSong.subtitle}
                  </p>

                  <div className={`mt-8 ${exhibitionMode ? "mx-auto max-w-3xl" : "max-w-2xl"}`}>
                    <audio
                      ref={audioRef}
                      controls
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                      onEnded={() => {
                        setIsPlaying(false);
                        setLyricIndex(0);
                      }}
                      className="w-full"
                    >
                      <source src={featuredSong.audio} />
                    </audio>
                  </div>

                  <div className={`mt-6 flex flex-wrap gap-3 ${exhibitionMode ? "justify-center" : ""}`}>
                    <button
                      onClick={() => {
                        const el = audioRef.current;
                        if (!el) return;
                        if (el.paused) {
                          void el.play();
                        } else {
                          el.pause();
                        }
                      }}
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm backdrop-blur hover:bg-white/15"
                    >
                      {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                      {isPlaying ? "잠시 멈춤" : "재생"}
                    </button>
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-5 py-3 text-sm text-zinc-300">
                      <Sparkles className="h-4 w-4" />
                      {featuredSong.mood}
                    </div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 sm:px-5 py-3 text-xs sm:text-sm text-zinc-300">
                      <Volume2 className="h-4 w-4" />
                      공개용 전시 버전
                    </div>
                  </div>
                </div>

                {!exhibitionMode && (
                  <div
                    className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] border border-white/10 mb-6 xl:mb-0"
                    style={{
                      background: `
                        radial-gradient(circle at 28% 18%, rgba(255,255,255,0.18), transparent 18%),
                        radial-gradient(circle at 76% 26%, ${featuredSong.theme.glow}, transparent 22%),
                        radial-gradient(circle at 50% 80%, rgba(255,255,255,0.05), transparent 18%),
                        linear-gradient(145deg, ${featuredSong.theme.bgA}, ${featuredSong.theme.bgB}, ${featuredSong.theme.bgC})
                      `,
                    }}
                  >
                    <img src={featuredSong.cover} alt={featuredSong.title} className="h-full w-full object-cover opacity-70" />
                    <motion.div
                      className="absolute inset-x-[16%] bottom-[14%] h-[18%] rounded-[999px] border border-white/10"
                      animate={{ opacity: [0.32, 0.55, 0.34], scaleX: [1, 1.03, 1] }}
                      transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                      style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.08), rgba(0,0,0,0.12))", filter: "blur(6px)" }}
                    />
                  </div>
                )}
              </div>
            </motion.div>

            <AnimatePresence mode="wait">
              {exhibitionMode && (
                <motion.div
                  key={`${featuredSong.id}-${lyricIndex}`}
                  initial={{ opacity: 0, y: 18, filter: "blur(10px)" }}
                  animate={{ opacity: 0.92, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -14, filter: "blur(10px)" }}
                  transition={{ duration: 0.85, ease: "easeOut" }}
                  className="pointer-events-none mt-14 text-center"
                >
                  <div className="mx-auto max-w-4xl rounded-[2rem] border border-white/10 bg-black/26 px-6 py-8 backdrop-blur-xl">
                    <div className="text-sm uppercase tracking-[0.28em] text-zinc-500">cinematic lyric line</div>
                    <p className="mt-5 text-2xl font-medium leading-relaxed text-zinc-100 md:text-4xl">
                      {featuredSong.lyrics[lyricIndex]}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        </div>
      </main>

      <section className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-8 sm:px-6 md:px-10">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-[1.4rem] border border-white/10 bg-black/25 p-4 backdrop-blur-xl">
            <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">모바일 최적화</div>
            <p className="mt-3 text-sm leading-7 text-zinc-300">작은 화면에서도 버튼, 플레이어, 자막이 무너지지 않게 여백과 글자 크기를 다시 잡았어.</p>
          </div>
          <div className="rounded-[1.4rem] border border-white/10 bg-black/25 p-4 backdrop-blur-xl">
            <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">내 곡 교체 방법</div>
            <p className="mt-3 text-sm leading-7 text-zinc-300">songs 배열의 title, subtitle, lyrics, audio, cover만 바꾸면 바로 성안 실사용 버전으로 바뀌어.</p>
          </div>
          <div className="rounded-[1.4rem] border border-white/10 bg-black/25 p-4 backdrop-blur-xl">
            <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">배포 준비</div>
            <p className="mt-3 text-sm leading-7 text-zinc-300">{DEPLOY_INFO.platform}에 올릴 기준으로 정리했어. 음원은 {DEPLOY_INFO.musicFolder}, 자켓은 {DEPLOY_INFO.imageFolder}에 넣으면 돼.</p>
          </div>
        </div>
      </section>

      <footer className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 md:px-10">
        <div className="rounded-[1.6rem] border border-white/10 bg-black/25 px-5 py-4 text-sm text-zinc-400 backdrop-blur-xl">
          <div className="text-zinc-200">White Serpent Signature · Seongan</div>
          <div className="mt-2">기본 배포 주소 예시: {DEPLOY_INFO.domainPlaceholder}</div>
        </div>
      </footer>
    </div>
  );
}
