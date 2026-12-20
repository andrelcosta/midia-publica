import React from 'react';
import {registerRoot, Composition, AbsoluteFill, Sequence, Audio, useCurrentFrame, staticFile, interpolate} from 'remotion';
import gsap from 'gsap';
import CHUNKS from '../chunks.json';

const E = {
  backOut: gsap.parseEase('back.out(1.7)'), expoOut: gsap.parseEase('expo.out'),
  expoInOut: gsap.parseEase('expo.inOut'), powerOut: gsap.parseEase('power3.out'),
  elastic: gsap.parseEase('elastic.out(1,0.5)'), sine: gsap.parseEase('sine.inOut'),
};
const FPS = 30, s = (t) => Math.round(t * FPS);
const P = (f, a, b, e = E.powerOut) => e(Math.min(1, Math.max(0, (f - a) / Math.max(1, b - a))));
const OR = '#F26A0D', BG = '#F4EFE6', INK = '#1a1a1e', MUT = '#6f6a60', CARD = '#ffffff', LINE = '#e2dacb', FONT = 'Inter, sans-serif', MONO = 'DejaVu Sans Mono, monospace';
const MAX = 54600;
const fmt = (n) => Math.round(n).toLocaleString('pt-BR');

const ITEMS = [
  {r: 6, t: 5.18, end: 8.87, name: 'Auto-Editor', repo: 'WyattBlue/auto-editor', stars: 6512, job: 'Corta os silêncios do vídeo'},
  {r: 5, t: 8.87, end: 13.11, name: 'MoviePy', repo: 'Zulko/moviepy', stars: 15357, job: 'Edita vídeo com código'},
  {r: 4, t: 13.11, end: 17.22, name: 'CosyVoice', repo: 'FunAudioLLM/CosyVoice', stars: 24792, job: 'Cria voz a partir de texto'},
  {r: 3, t: 17.22, end: 20.87, name: 'rembg', repo: 'danielgatis/rembg', stars: 26290, job: 'Tira o fundo da imagem'},
  {r: 2, t: 20.87, end: 24.37, name: 'WhisperX', repo: 'm-bain/whisperX', stars: 26966, job: 'Legenda palavra por palavra'},
];
const MID = 24.37, TEASE = 27.09, ONE = 30.45, CTA = 34.5, FOLLOW = 35.9, END = 39;

const Bg = () => {
  const f = useCurrentFrame();
  const dots = [];
  for (let i = 0; i < 40; i++) {
    const x = (i * 263) % 1080, y = ((i * 431) % 1920 + f * (0.6 + (i % 5) * 0.25)) % 1920;
    dots.push(<div key={i} style={{position: 'absolute', left: x, top: 1920 - y, width: 4 + (i % 3) * 2, height: 4 + (i % 3) * 2,
      borderRadius: 9, background: '#d8cdb8', opacity: 0.35 + (i % 4) * 0.1}} />);
  }
  return (<AbsoluteFill style={{background: `radial-gradient(circle at 50% 38%, #fffaf0 0%, ${BG} 66%)`}}>{dots}
    <div style={{position: 'absolute', top: 120, right: 70, fontFamily: FONT, fontWeight: 700, fontSize: 30, color: MUT, letterSpacing: 2}}>★ ESTRELAS NO GITHUB · 20/12</div>
  </AbsoluteFill>);
};

const Captions = () => {
  const f = useCurrentFrame(), t = f / FPS;
  let ci = -1;
  CHUNKS.forEach((c, i) => { if (t >= c[0][1] - 0.05) ci = i; });
  if (ci < 0) return null;
  const c = CHUNKS[ci];
  const KEY = /^(3|EXTRAS|GitHub|primeiro|grátis|dobro|editor|IA|Upscayl)/i;
  return (<div style={{position: 'absolute', left: 70, right: 70, top: 1420, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0 22px'}}>
    {c.map(([w, wt], i) => {
      const a = s(wt), p = P(f, a, a + 6, E.backOut), on = t >= wt - 0.03;
      return <span key={i} style={{fontFamily: FONT, fontWeight: 900, fontSize: 84, letterSpacing: -2, textTransform: 'uppercase', lineHeight: 1.1,
        color: KEY.test(w) && on ? OR : INK, opacity: on ? 1 : 0, display: 'inline-block',
        transform: `translateY(${(1 - p) * 36}px) scale(${0.75 + 0.25 * p})`,
        textShadow: 'none', WebkitTextStroke: '10px #F4EFE6', paintOrder: 'stroke fill'}}>{w}</span>;
    })}</div>);
};

const Hook = () => {
  const f = useCurrentFrame();
  const rows = [6, 5, 4, 3, 2, 1];
  const hi = s(5.18);
  return (<AbsoluteFill>
    <div style={{position: 'absolute', top: 230, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 64, color: INK,
      opacity: P(f, 0, 8), transform: `translateY(${(1 - P(f, 0, 12, E.backOut)) * -60}px)`}}>PARTE 3 <span style={{color: OR}}>★</span> TOP 6</div>
    {rows.map((r, i) => {
      const a = 4 + i * 2, p = P(f, a, a + 10, E.backOut);
      const lit = r === 6 && f >= hi;
      const pulse = lit ? 1 + 0.04 * Math.sin((f - hi) / 3) : 1;
      return <div key={r} style={{position: 'absolute', left: 120, right: 120, top: 340 + i * 108, height: 90, borderRadius: 24,
        background: lit ? '#fff1e3' : CARD, border: `3px solid ${lit ? OR : LINE}`, display: 'flex', alignItems: 'center', gap: 30, padding: '0 34px',
        opacity: p, transform: `translateX(${(1 - p) * (i % 2 ? 300 : -300)}px) scale(${pulse})`}}>
        <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 56, color: lit ? OR : '#b0a898', width: 70}}>{r}º</div>
        <div style={{flex: 1, height: 26, borderRadius: 13, background: '#e8e0d0', filter: 'blur(1px)'}} />
        <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 52, color: '#b0a898'}}>?</div>
      </div>;
    })}
  </AbsoluteFill>);
};

const Card = ({it}) => {
  const f = useCurrentFrame();
  const enter = P(f, 0, 14, E.expoOut);
  const cnt = P(f, 6, 34, E.powerOut);
  const bar = P(f, 8, 36, E.expoOut);
  const job = P(f, 20, 32, E.backOut);
  const out = P(f, s(it.end - it.t) - 8, s(it.end - it.t), E.expoInOut);
  const numPop = E.elastic(Math.min(1, f / 26));
  return (<AbsoluteFill style={{transform: `translateX(${-out * 1100}px) rotate(${-out * 4}deg)`}}>
    <div style={{position: 'absolute', top: 250, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 300, lineHeight: 1,
      color: OR, transform: `scale(${0.4 + 0.6 * numPop})`, textShadow: '0 20px 60px rgba(255,122,26,.25)'}}>{it.r}º</div>
    <div style={{position: 'absolute', left: 80, right: 80, top: 610, borderRadius: 40, background: CARD, border: '3px solid #303036',
      padding: '46px 50px', boxShadow: '0 30px 70px rgba(80,60,20,.18)', transform: `translateY(${(1 - enter) * 700}px)`}}>
      <div style={{fontFamily: FONT, fontWeight: 900, fontSize: it.name.length > 14 ? 76 : 96, color: INK, letterSpacing: -2}}>{it.name}</div>
      <div style={{fontFamily: MONO, fontSize: 32, color: MUT, marginTop: 10}}>github.com/{it.repo}</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 40}}>
        <div style={{fontSize: 70, color: '#f5a623'}}>★</div>
        <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 88, color: INK}}>{fmt(it.stars * cnt)}</div>
      </div>
      <div style={{height: 22, borderRadius: 11, background: '#ece5d6', marginTop: 24, overflow: 'hidden'}}>
        <div style={{height: '100%', width: `${(it.stars / MAX) * 100 * bar}%`, minWidth: 14 * bar, background: INK, borderRadius: 11}} />
      </div>
      <div style={{marginTop: 34, fontFamily: FONT, fontWeight: 700, fontSize: 42, color: INK, opacity: job,
        transform: `translateY(${(1 - job) * 20}px)`}}>→ {it.job}</div>
    </div>
  </AbsoluteFill>);
};

const Tease = () => {
  const f = useCurrentFrame();
  const a = P(f, 4, 24, E.expoOut);
  const b = P(f, s(1.6), s(2.8), E.expoOut);
  const shake = f > s(2.4) ? Math.sin(f * 2.2) * 4 : 0;
  return (<AbsoluteFill>
    <div style={{position: 'absolute', top: 300, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 300, color: OR, lineHeight: 1,
      transform: `scale(${0.6 + 0.4 * E.backOut(Math.min(1, f / 14))}) translateX(${shake}px)`}}>1º</div>
    <div style={{position: 'absolute', left: 80, right: 80, top: 720}}>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 38, color: MUT}}>2º WhisperX</div>
      <div style={{height: 70, width: `${(26966 / MAX) * 100 * a}%`, background: INK, borderRadius: 18, marginTop: 12}} />
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 38, color: MUT, marginTop: 50}}>1º ???</div>
      <div style={{height: 70, width: `${100 * b}%`, background: OR, borderRadius: 18, marginTop: 12}} />
      <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 64, color: INK, marginTop: 30, opacity: P(f, s(2.0), s(2.4)), textAlign: 'right'}}>o DOBRO de estrelas ★</div>
    </div>
  </AbsoluteFill>);
};

const One = () => {
  const f = useCurrentFrame();
  const flash = 1 - P(f, 0, 10);
  const enter = P(f, 2, 18, E.backOut);
  const cnt = P(f, s(1.0), s(2.0), E.powerOut);
  const burst = [];
  for (let i = 0; i < 18; i++) {
    const ang = (i / 18) * Math.PI * 2, d = 120 + 520 * P(f, 0, 30, E.expoOut);
    burst.push(<div key={i} style={{position: 'absolute', left: 540 + Math.cos(ang) * d - 25, top: 430 + Math.sin(ang) * d - 25,
      fontSize: 50, color: i % 3 ? '#f5a623' : OR, opacity: 1 - P(f, 18, 40)}}>★</div>);
  }
  const out = P(f, s(CTA - ONE) - 8, s(CTA - ONE), E.expoInOut);
  return (<AbsoluteFill style={{opacity: 1 - out}}>
    <AbsoluteFill style={{background: OR, opacity: flash * 0.35}} />
    {burst}
    <div style={{position: 'absolute', top: 260, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 300, color: OR, lineHeight: 1,
      transform: `scale(${0.3 + 0.7 * E.elastic(Math.min(1, f / 30))})`}}>1º</div>
    <div style={{position: 'absolute', left: 80, right: 80, top: 620, borderRadius: 40, background: '#fff1e3', border: `4px solid ${OR}`,
      padding: '46px 50px', transform: `translateY(${(1 - enter) * 700}px)`, boxShadow: '0 0 120px rgba(255,122,26,.25)'}}>
      <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 100, color: INK, letterSpacing: -2, lineHeight: 1.05}}>Upscayl</div>
      <div style={{fontFamily: MONO, fontSize: 32, color: MUT, marginTop: 14}}>github.com/upscayl/upscayl</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 34}}>
        <div style={{fontSize: 76, color: '#f5a623'}}>★</div>
        <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 100, color: INK}}>{fmt(MAX * Math.max(cnt, P(f, 10, 40) * 0.6))}</div>
      </div>
      <div style={{height: 22, borderRadius: 11, background: '#f1dcc6', marginTop: 20}}>
        <div style={{height: '100%', width: `${100 * P(f, 10, 50, E.expoOut)}%`, background: OR, borderRadius: 11}} />
      </div>
    </div>
  </AbsoluteFill>);
};

const Cta = () => {
  const f = useCurrentFrame();
  const all = [['1º', 'Upscayl', 54600], ...ITEMS.map((x) => [x.r + 'º', x.name, x.stars]).reverse()].sort((a, b) => b[2] - a[2]);
  return (<AbsoluteFill>
    <div style={{position: 'absolute', top: 230, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 60, color: INK}}>
      Qual você testaria <span style={{color: OR}}>primeiro?</span></div>
    {all.map(([r, n, st], i) => {
      const p = P(f, i * 2, i * 2 + 10, E.backOut);
      return <div key={i} style={{position: 'absolute', left: 100, right: 100, top: 340 + i * 112, height: 92, borderRadius: 22,
        background: i === 0 ? '#fff1e3' : CARD, border: `3px solid ${i === 0 ? OR : LINE}`, display: 'flex', alignItems: 'center', padding: '0 30px', gap: 24,
        opacity: p, transform: `translateX(${(1 - p) * 200}px)`}}>
        <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 46, color: i === 0 ? OR : MUT, width: 64}}>{r}</div>
        <div style={{flex: 1, fontFamily: FONT, fontWeight: 800, fontSize: 44, color: INK}}>{n}</div>
        <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 36, color: '#f5a623'}}>★ {(st / 1000).toLocaleString("pt-BR", {minimumFractionDigits: 1, maximumFractionDigits: 1})} mil</div>
      </div>;
    })}
  </AbsoluteFill>);
};

const Follow = () => {
  const f = useCurrentFrame();
  const p = E.backOut(Math.min(1, f / 14));
  const pulse = 1 + 0.03 * Math.sin(f / 3);
  return (<div style={{position: 'absolute', left: 150, right: 150, top: 1150, height: 110, borderRadius: 50, background: OR,
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, fontFamily: FONT, fontWeight: 900, fontSize: 46, color: '#fff',
    transform: `scale(${p * pulse})`, boxShadow: '0 20px 60px rgba(255,122,26,.45)'}}>
    COMENTA  EXTRAS</div>);
};

const Mid = () => {
  const f = useCurrentFrame();
  const p = E.backOut(Math.min(1, f / 14));
  const pulse = 1 + 0.03 * Math.sin(f / 3);
  return (<AbsoluteFill>
    <div style={{position: 'absolute', top: 330, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 120,
      color: INK, lineHeight: 1.05, transform: `scale(${0.7 + 0.3 * p})`, opacity: p}}>ANTES DO <span style={{color: OR}}>1º</span>...</div>
    <div style={{position: 'absolute', left: 110, right: 110, top: 760, height: 130, borderRadius: 65, background: OR,
      display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 50, color: '#fff',
      transform: `scale(${p * pulse})`, boxShadow: '0 20px 60px rgba(255,122,26,.45)'}}>＋ ME SEGUE @andre_costa.ia</div>
    <div style={{position: 'absolute', top: 960, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 44, color: MUT,
      opacity: P(f, 12, 24)}}>para mais ferramentas</div>
  </AbsoluteFill>);
};

const Sfx = () => (<>
  <Audio src={staticFile('voz4.mp3')} />
  <Audio src={staticFile('ambiente.mp3')} volume={0.08} loop />
  {ITEMS.map((it) => <Sequence key={it.r} from={s(it.t) - 4}><Audio src={staticFile('whoosh.mp3')} volume={0.35} /></Sequence>)}
  {ITEMS.map((it) => <Sequence key={'p' + it.r} from={s(it.t) + 6}><Audio src={staticFile('pop.mp3')} volume={0.4} /></Sequence>)}
  <Sequence from={s(TEASE) - 4}><Audio src={staticFile('whoosh.mp3')} volume={0.35} /></Sequence>
  <Sequence from={s(ONE)}><Audio src={staticFile('pop.mp3')} volume={0.6} /></Sequence>
  <Sequence from={s(CTA) - 4}><Audio src={staticFile('whoosh.mp3')} volume={0.35} /></Sequence>
  {[0, 2, 4, 6, 8, 10, 12, 14].map((d) => <Sequence key={'c' + d} from={4 + d}><Audio src={staticFile('clique.mp3')} volume={0.25} /></Sequence>)}
</>);

const Reel = () => (<AbsoluteFill style={{background: BG}}>
  <Bg />
  <Sequence durationInFrames={s(ITEMS[0].t)}><Hook /></Sequence>
  {ITEMS.map((it) => <Sequence key={it.r} from={s(it.t)} durationInFrames={s(it.end) - s(it.t)}><Card it={it} /></Sequence>)}
  <Sequence from={s(MID)} durationInFrames={s(TEASE) - s(MID)}><Mid /></Sequence>
  <Sequence from={s(MID)}><Audio src={staticFile('pop.mp3')} volume={0.6} /></Sequence>
  <Sequence from={s(TEASE)} durationInFrames={s(ONE) - s(TEASE)}><Tease /></Sequence>
  <Sequence from={s(ONE)} durationInFrames={s(CTA) - s(ONE)}><One /></Sequence>
  <Sequence from={s(CTA)}><Cta /></Sequence>
  <Sequence from={s(FOLLOW)}><Follow /></Sequence>
  <Sequence from={s(FOLLOW)}><Audio src={staticFile('pop.mp3')} volume={0.6} /></Sequence>
  <Captions />
  <Sfx />
</AbsoluteFill>);

registerRoot(() => <Composition id="reel" component={Reel} durationInFrames={s(END)} fps={FPS} width={1080} height={1920} />);
