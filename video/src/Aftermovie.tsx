import { AbsoluteFill, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

export const FPS = 30;
const INTRO = 90;
const PHOTO = 45; // 1,5s per foto
const STATS = 120;
const SPONSOR = 150;
const OUTRO = 90;

export type Props = {
  // Bestandsnamen in video/public/ (jpg/png). Leeg = kleurvlak als placeholder.
  photos: string[];
  edition: string;
  nextDate: string;
  website: string;
};

export const defaultProps: Props = {
  photos: ['foto-01.jpg', 'foto-02.jpg', 'foto-03.jpg', 'foto-04.jpg', 'foto-05.jpg', 'foto-06.jpg', 'foto-07.jpg', 'foto-08.jpg', 'foto-09.jpg', 'foto-10.jpg', 'foto-11.jpg'],
  edition: '2026',
  nextDate: 'Za 26 juni 2027',
  website: 'foodtruck.jc-data-automation.com',
};

const PLACEHOLDER = ['#ff5a1f', '#ff2e83', '#7c5cff', '#ffc933', '#3ddc97', '#29b6f6'];
const SLIDES = 11;
export const TOTAL_FRAMES = INTRO + SLIDES * PHOTO + STATS + SPONSOR + OUTRO;

const bg = { background: '#14102b', color: '#fff8ec', fontFamily: 'system-ui, Segoe UI, sans-serif', justifyContent: 'center', alignItems: 'center', textAlign: 'center' as const, padding: 80 };

const Pop = ({ children, delay = 0, size = 120 }: { children: React.ReactNode; delay?: number; size?: number }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 12 } });
  return <div style={{ fontSize: size, fontWeight: 900, lineHeight: 1.05, textTransform: 'uppercase', transform: `scale(${s})`, opacity: s }}>{children}</div>;
};

const Intro = ({ edition }: { edition: string }) => (
  <AbsoluteFill style={{ ...bg, background: 'linear-gradient(135deg,#ff5a1f,#ff2e83)' }}>
    <Pop size={70}>Foodtruck Festival</Pop>
    <Pop delay={10} size={150}>Koewacht</Pop>
    <Pop delay={25} size={60}>Aftermovie {edition}</Pop>
  </AbsoluteFill>
);

const PhotoSlide = ({ src, color, i }: { src?: string; color: string; i: number }) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, PHOTO], [1, 1.15]);
  const fade = interpolate(frame, [0, 8, PHOTO - 8, PHOTO], [0, 1, 1, 0]);
  return (
    <AbsoluteFill style={{ opacity: fade, background: color, overflow: 'hidden' }}>
      {src && <Img src={staticFile(src)} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom}) rotate(${i % 2 ? 0.8 : -0.8}deg)` }} />}
    </AbsoluteFill>
  );
};

const Stats = () => (
  <AbsoluteFill style={bg}>
    <Pop size={170}>20+</Pop>
    <Pop delay={8} size={60}>foodtrucks</Pop>
    <div style={{ height: 60 }} />
    <Pop delay={30} size={170}>1</Pop>
    <Pop delay={38} size={60}>dorp vol sfeer</Pop>
  </AbsoluteFill>
);

const Sponsor = ({ nextDate, website }: { nextDate: string; website: string }) => (
  <AbsoluteFill style={{ ...bg, background: 'linear-gradient(160deg,#2a1f55,#14102b)' }}>
    <Pop size={80}>Volgende editie</Pop>
    <Pop delay={10} size={110}>{nextDate}</Pop>
    <div style={{ height: 50 }} />
    <Pop delay={40} size={64}>Kerkplein Koewacht</Pop>
    <Pop delay={50} size={56}>Gratis toegang</Pop>
    <div style={{ height: 30 }} />
    <Pop delay={65} size={44}>{website}</Pop>
  </AbsoluteFill>
);

const Outro = () => (
  <AbsoluteFill style={{ ...bg, background: 'linear-gradient(135deg,#ff2e83,#ff5a1f)' }}>
    <Pop size={100}>Tot volgend jaar!</Pop>
    <Pop delay={15} size={60}>Foodtruck Festival Koewacht</Pop>
  </AbsoluteFill>
);

export const Aftermovie = ({ photos, edition, nextDate, website }: Props) => {
  const n = SLIDES;
  const items = Array.from({ length: n }, (_, i) => ({ src: photos.length ? photos[i % photos.length] : undefined, color: PLACEHOLDER[i % PLACEHOLDER.length] }));
  const photoStart = INTRO;
  const statsStart = photoStart + n * PHOTO;
  const sponsorStart = statsStart + STATS;
  const outroStart = sponsorStart + SPONSOR;

  return (
    <AbsoluteFill>
      <Sequence durationInFrames={INTRO}><Intro edition={edition} /></Sequence>
      {items.map((it, i) => (
        <Sequence key={i} from={photoStart + i * PHOTO} durationInFrames={PHOTO}>
          <PhotoSlide src={it.src} color={it.color} i={i} />
        </Sequence>
      ))}
      <Sequence from={statsStart} durationInFrames={STATS}><Stats /></Sequence>
      <Sequence from={sponsorStart} durationInFrames={SPONSOR}><Sponsor nextDate={nextDate} website={website} /></Sequence>
      <Sequence from={outroStart} durationInFrames={OUTRO}><Outro /></Sequence>
    </AbsoluteFill>
  );
};
