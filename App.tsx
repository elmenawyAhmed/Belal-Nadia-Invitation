import { useEffect, useRef, useState } from 'react';

type Lang = 'en' | 'ar';
const mapUrl = 'https://maps.app.goo.gl/EUQozFQjotw54o1ZA';
const illustration = `${import.meta.env.BASE_URL}images/wedding-watercolor.png`;
const copy = {
  en: {
    invitation: 'A LITTLE BOOK OF OUR FOREVER', open: 'Open Our Story', hint: 'Some stories are meant to be shared.',
    chapters: ['Our story', 'The celebration', 'Find your way'], chapter: 'CHAPTER',
    story: 'Every love story is beautiful,', favorite: 'but ours is our favorite.',
    welcome: 'With hearts full of love, we invite you to turn the pages of our next beautiful chapter.',
    together: 'TWO HEARTS. ONE BEAUTIFUL BEGINNING.', turn: 'Turn the page', back: 'Previous page',
    title: 'A beautiful ending.\nA new beginning.', subtitle: 'Because the most beautiful way to end the year is to begin a new chapter together.',
    occasion: 'ENGAGEMENT CELEBRATION', date: 'December', time: 'Thursday · 6:00 PM', cairo: 'Cairo time',
    countdown: 'COUNTING THE MOMENTS UNTIL FOREVER', units: ['Days', 'Hours', 'Minutes', 'Seconds'],
    final: 'Our story is sweeter\nwith you in it.', invite: "We can’t wait to celebrate this special moment with you!",
    message: "Your presence is the most beautiful gift. Our celebration wouldn’t be complete without you. We look forward to seeing you!",
    directions: 'Get Directions', location: 'A PLACE TO MAKE MEMORIES', love: 'With love,', music: 'A melody for this chapter',
    play: 'Play music', pause: 'Pause music', volume: 'Music volume', footer: 'Made of little moments. Written with love.',
    close: 'Back to the cover', loading: 'Painting our little world…',
  },
  ar: {
    invitation: 'كتاب صغير لحكايتنا الأبدية', open: 'افتح حكايتنا', hint: 'بعض الحكايات تستحق أن نشاركها.',
    chapters: ['حكايتنا', 'حفل الخطوبة', 'المكان'], chapter: 'الفصل',
    story: 'كل حكاية حب جميلة،', favorite: 'لكن حكايتنا لها مكانة مختلفة في قلوبنا.',
    welcome: 'بقلوب مليئة بالحب، ندعوكم لتقلبوا معنا صفحات فصل جديد من حكايتنا الجميلة.',
    together: 'قلبان وبداية جميلة واحدة', turn: 'الصفحة التالية', back: 'الصفحة السابقة',
    title: 'ختامها مسك', subtitle: 'ولأن أجمل ما نختم به السنة هو بداية حكاية جديدة...',
    occasion: 'حفل الخطوبة', date: 'ديسمبر', time: 'الخميس · الساعة ٦ مساءً', cairo: 'بتوقيت القاهرة',
    countdown: 'نعد اللحظات حتى بداية حكايتنا', units: ['يوم', 'ساعة', 'دقيقة', 'ثانية'],
    final: 'في انتظاركم لنكمل\nحكايتنا معاً', invite: 'مستنيين نحتفل معاكم بأجمل لحظة في حكايتنا!',
    message: 'وجودكم هو أجمل هدية، وفرحتنا لا تكتمل إلا بوجودكم معانا. مستنيينكم بكل حب!',
    directions: 'افتح الموقع على الخريطة', location: 'مكان نصنع فيه أجمل الذكريات', love: 'بكل حب،',
    music: 'لحن لهذا الفصل', play: 'تشغيل الموسيقى', pause: 'إيقاف الموسيقى', volume: 'مستوى الصوت',
    footer: 'لحظات صغيرة، وحكاية مكتوبة بالحب.', close: 'العودة إلى الغلاف', loading: 'نرسم عالمنا الصغير…',
  },
};

function Icon({ name, className = '' }: { name: string; className?: string }) {
  const paths: Record<string, React.ReactNode> = {
    arrow: <path d="m9 5 7 7-7 7M4 12h12" />,
    sound: <><path d="M11 4 5 9H2v6h3l6 5V4ZM15 8a6 6 0 0 1 0 8m3-19a10 10 0 0 1 0 22" /></>,
    pin: <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    heart: <path d="M12 20 3.5 12a5 5 0 0 1 7-7L12 6.5 13.5 5a5 5 0 0 1 7 7Z" />,
    play: <path d="m9 5 10 7-10 7Z" />,
    pause: <><path d="M8 5v14M16 5v14" /></>,
  };
  return <svg className={`h-5 w-5 shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || paths.heart}</svg>;
}

function Botanical({ className = '' }: { className?: string }) {
  return <svg className={`pointer-events-none h-64 w-44 ${className}`} viewBox="0 0 150 240" fill="none" aria-hidden="true">
    <path d="M75 240Q95 145 40 25M80 178Q28 144 17 94M77 136Q117 104 120 56" stroke="#8f9a79" strokeWidth="1.3" />
    {[ [58, 67, -30], [78, 110, 20], [86, 157, 30], [35, 127, -48], [109, 89, 40], [53, 175, -50], [90, 206, 30] ].map(([x,y,r],i) => <ellipse key={i} cx={x} cy={y} rx="9" ry="24" fill={i % 2 ? '#a8b091' : '#b7bea5'} fillOpacity=".55" transform={`rotate(${r} ${x} ${y})`} />)}
    {[[40,35],[25,90],[115,55]].map(([x,y],i) => <g key={i} transform={`translate(${x} ${y})`}>{[0,60,120,180,240,300].map(a => <ellipse key={a} cy="-9" rx="8" ry="13" fill={i === 1 ? '#ead3c9' : '#e7d9bd'} transform={`rotate(${a})`} />)}<circle r="5" fill="#bda36e" /></g>)}
  </svg>;
}

function Butterfly({ className = '', style = {} }: { className?: string; style?: React.CSSProperties }) {
  return <svg viewBox="0 0 50 40" className={`pointer-events-none absolute h-9 w-12 text-[#bda579] motion-safe:animate-[drift_7s_ease-in-out_infinite] ${className}`} style={style} fill="currentColor" aria-hidden="true"><path d="M24 21C-8-14 0 34 22 26 0 48 25 42 25 27 25 43 48 46 29 26 51 31 57-13 26 21L23 9l2 15 3-15Z" fillOpacity=".65" /></svg>;
}

function Artwork({ loadingText }: { loadingText: string }) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  return <div className="relative h-full min-h-72 w-full overflow-hidden bg-[#f7f2e7]">
    {!loaded && !error && <div role="status" className="absolute inset-0 grid place-items-center px-6 text-center text-sm text-[#77684f]">{loadingText}</div>}
    {error ? <div className="grid h-full place-items-center"><Botanical /><span className="absolute font-[Cormorant_Garamond] text-4xl">B & N</span></div> :
      <img src={illustration} alt="Watercolor illustration of Belal and Nadia beneath a floral wedding arch" onLoad={() => setLoaded(true)} onError={() => setError(true)} className="h-full w-full object-cover mix-blend-multiply" />}
  </div>;
}

function useMusic(playing: boolean, volume: number, chapter: number) {
  const ctx = useRef<AudioContext | null>(null);
  const gain = useRef<GainNode | null>(null);
  useEffect(() => {
    if (!playing) { if (ctx.current && gain.current) gain.current.gain.setTargetAtTime(0, ctx.current.currentTime, .25); return; }
    const audio = ctx.current || new AudioContext();
    ctx.current = audio;
    void audio.resume();
    const master = audio.createGain();
    master.gain.value = 0;
    master.connect(audio.destination);
    gain.current = master;
    master.gain.setTargetAtTime(volume * .19, audio.currentTime, .5);
    const melody = chapter === 1 ? [392, 493.88, 587.33, 659.25, 587.33, 493.88, 440, 392] : [261.63, 329.63, 392, 523.25, 440, 392, 329.63, 293.66];
    let n = 0;
    const note = () => {
      const now = audio.currentTime;
      const osc = audio.createOscillator(), envelope = audio.createGain();
      osc.type = 'sine'; osc.frequency.value = melody[n++ % melody.length];
      envelope.gain.setValueAtTime(0, now);
      envelope.gain.linearRampToValueAtTime(.65, now + .035);
      envelope.gain.exponentialRampToValueAtTime(.001, now + 2.7);
      osc.connect(envelope); envelope.connect(master); osc.start(now); osc.stop(now + 2.8);
    };
    note();
    const timer = window.setInterval(note, chapter === 1 ? 560 : 760);
    return () => { window.clearInterval(timer); master.gain.setTargetAtTime(0, audio.currentTime, .15); window.setTimeout(() => master.disconnect(), 1500); };
  }, [playing, chapter]);
  useEffect(() => { if (ctx.current && gain.current) gain.current.gain.setTargetAtTime(playing ? volume * .19 : 0, ctx.current.currentTime, .1); }, [volume, playing]);
}

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [opened, setOpened] = useState(false);
  const [chapter, setChapter] = useState(0);
  const [turn, setTurn] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(.45);
  const [now, setNow] = useState(Date.now());
  const t = copy[lang], ar = lang === 'ar';
  useMusic(playing && opened, volume, chapter);
  useEffect(() => { const timer = window.setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(timer); }, []);
  const remaining = Math.max(0, Math.floor((Date.parse('2026-12-17T18:00:00+02:00') - now) / 1000));
  const countdown = [Math.floor(remaining / 86400), Math.floor(remaining / 3600) % 24, Math.floor(remaining / 60) % 60, remaining % 60];
  const navigate = (page: number) => { if (page < 0 || page > 2 || page === chapter) return; setChapter(page); setTurn(v => v + 1); };
  const button = 'min-h-11 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9d8050] focus-visible:ring-offset-4';

  function Record() {
    return <div className="mx-auto mt-6 flex max-w-72 items-center gap-4 rounded-sm border border-[#c4af83]/40 bg-[#eae0cb]/35 px-4 py-3 text-start">
      <button onClick={() => setPlaying(!playing)} aria-label={playing ? t.pause : t.play} aria-pressed={playing} className={`${button} relative grid h-[76px] w-[76px] shrink-0 place-items-center rounded-full bg-[repeating-radial-gradient(circle,#302e29_0px,#302e29_2px,#444039_3px,#282721_4px)] shadow-md`}>
        <span className={`grid h-8 w-8 place-items-center rounded-full bg-[#bfa36f] text-[#302b23] ${playing ? 'motion-safe:animate-[spin_7s_linear_infinite]' : ''}`}><Icon name={playing ? 'pause' : 'play'} className="h-3.5 w-3.5" /></span>
      </button>
      <div className="min-w-0 flex-1"><p className="text-sm italic text-[#6c604e]">{t.music}</p><button className={`${button} flex items-center gap-2 text-xs tracking-[.12em] text-[#79613d]`} onClick={() => setPlaying(!playing)}><Icon name={playing ? 'pause' : 'play'} className="h-3 w-3" />{playing ? t.pause : t.play}</button>
        <input aria-label={t.volume} type="range" min="0" max="1" step=".01" value={volume} onChange={e => setVolume(Number(e.target.value))} className="h-6 w-full cursor-pointer accent-[#a88b58]" />
      </div>
    </div>;
  }

  return <div dir={ar ? 'rtl' : 'ltr'} lang={lang} className={`relative min-h-screen overflow-x-hidden bg-[#f5f1e9] text-[#504b3e] selection:bg-[#e4d3b3] ${ar ? 'font-[Amiri]' : 'font-[Lato]'}`}>
    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,#fffdf6_0%,transparent_65%)]" />
    <header className="relative z-10 mx-auto flex h-24 max-w-[1400px] items-center justify-between px-6 md:px-14">
      <button aria-label={t.close} onClick={() => { setOpened(false); setPlaying(false); }} className={`${button} flex items-center gap-3 text-[#8e7955]`}><span className="font-[Cormorant_Garamond] text-3xl italic">b<span className="px-1 text-lg">&</span>n</span><span className="hidden h-5 border-s border-[#c8b894] sm:block" /><span className="hidden text-xs tracking-[.2em] sm:block">17 . 12 . 2026</span></button>
      <div className="flex items-center gap-3 text-sm"><button aria-pressed={ar} onClick={() => setLang('ar')} className={`${button} min-w-11 ${ar ? 'text-[#5f4930]' : 'text-[#786f60]'}`}>عربي</button><span className="h-3 border-s border-[#c6bda9]" /><button aria-pressed={!ar} onClick={() => setLang('en')} className={`${button} min-w-11 ${!ar ? 'text-[#5f4930] underline decoration-[#ae9160] underline-offset-8' : 'text-[#786f60]'}`}>EN</button></div>
    </header>

    <main className="relative mx-auto max-w-[1400px] px-5 pb-10 pt-3 md:px-12 md:pt-5">
      <div className="mb-8 text-center"><p className="text-xs tracking-[.32em] text-[#88734f]">{t.invitation}</p><div className="mt-3 flex items-center justify-center gap-3 text-[#aa9163]"><span className="h-px w-12 bg-[#c9b993]" /><Icon name="heart" className="h-3.5 w-3.5" /><span className="h-px w-12 bg-[#c9b993]" /></div></div>
      <Botanical className="absolute -left-14 top-36 hidden rotate-12 md:block md:h-96 md:w-64" />
      <Botanical className="absolute -right-16 bottom-12 hidden rotate-[185deg] md:block md:h-96 md:w-64" />
      <Butterfly className="left-[12%] top-[20%] -rotate-12" /><Butterfly className="right-[13%] top-[35%] rotate-12" style={{ animationDelay: '-3s' }} />
      {Array.from({ length: 9 }, (_, i) => <span key={i} aria-hidden="true" style={{ left: `${8 + i * 10}%`, top: `${20 + (i * 17) % 65}%`, animationDelay: `${-i * 1.3}s` }} className="pointer-events-none absolute h-1 w-1 rounded-full bg-[#c7aa6c] shadow-[0_0_8px_#c7aa6c] motion-safe:animate-[drift_6s_ease-in-out_infinite]" />)}

      {!opened ? <section className="relative mx-auto max-w-[440px] [perspective:1600px]">
        <div className="relative h-[510px] overflow-hidden rounded-r-xl border-[5px] border-[#b9a47d] bg-[#f7f2e7] shadow-[12px_17px_0_-7px_#ded4bf,15px_20px_0_-7px_#b3a183,0_30px_65px_-20px_#78674880] md:h-[540px]">
          <div className="absolute inset-0"><Artwork loadingText={t.loading} /></div>
          <div className="absolute inset-3 border border-[#ae925d]/70" />
          <div className="absolute inset-x-0 top-5 bg-[linear-gradient(#f9f5e9_65%,transparent)] pb-12 pt-2 text-center"><p className="text-xs tracking-[.25em] text-[#80683e]">{ar ? 'حكاية حب' : 'THE WEDDING STORY OF'}</p><h1 className="mt-2 font-[Cormorant_Garamond] text-5xl text-[#62543b]">{ar ? 'بلال ونادية' : 'Belal & Nadia'}</h1></div>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#f7f2e7] from-40% to-transparent px-8 pb-7 pt-14 text-center"><button onClick={() => { setOpened(true); setTurn(v => v + 1); }} className={`${button} inline-flex items-center gap-5 rounded-sm bg-[#81704e] px-7 py-3.5 text-sm tracking-wide text-white shadow-lg transition hover:bg-[#685735]`}>{t.open}<Icon name="arrow" className={ar ? 'rotate-180' : ''} /></button></div>
          <div className="absolute inset-y-0 start-0 w-3 bg-gradient-to-r from-[#796444]/40 to-transparent" />
        </div><p className="mt-8 text-center font-[Cormorant_Garamond] text-xl italic text-[#82745d]">{t.hint}</p>
      </section> : <>
        <section key={turn} aria-label={t.chapters[chapter]} className="relative mx-auto grid max-w-[1000px] rounded-md border border-[#cbbd9e] bg-[#faf7ee] shadow-[0_5px_0_#e4ddcd,0_7px_0_#b9ab8d,0_11px_0_#e4ddcd,0_13px_0_#b9ab8d,0_28px_65px_-15px_#7f705650] motion-safe:animate-[pageReveal_.85s_ease-out_both] md:min-h-[530px] md:grid-cols-2 [perspective:1800px]">
          <div className="pointer-events-none absolute inset-y-0 left-1/2 z-10 hidden w-9 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#9c8d70]/15 to-transparent md:block" />
          <div className={`relative min-w-0 overflow-hidden rounded-s-md ${chapter === 0 ? 'h-[340px] md:h-[550px]' : 'flex min-h-[360px] flex-col items-center justify-center px-8 py-10 text-center md:min-h-[550px]'}`}>
            {chapter === 0 ? <><Artwork loadingText={t.loading} /><p className="absolute inset-x-0 bottom-6 text-center text-xs tracking-[.18em] text-[#77623f]">{t.together}</p></> : chapter === 1 ? <>
              <p className="text-xs tracking-[.2em] text-[#867048]">{t.occasion}</p><div className="my-7 w-full max-w-64 border-y border-[#cbb78e] py-5"><p className="font-[Cormorant_Garamond] text-2xl italic">{t.date}</p><p className="font-[Cormorant_Garamond] text-[100px] leading-none text-[#8e7548]">17</p><p className="my-2 text-sm tracking-[.35em]">2026</p><p className="mt-4 text-sm">{t.time}</p><p className="mt-1 text-xs text-[#796f5e]">{t.cairo}</p></div><Record />
            </> : <>
              <p className="text-xs tracking-[.2em] text-[#867048]">{t.location}</p>
              <div className="relative my-8 flex h-52 w-full max-w-72 items-center justify-center overflow-hidden rounded-t-full border border-[#c8bb9a] bg-[#eaeadd]" role="img" aria-label={ar ? 'رسم توضيحي للمكان' : 'Decorative illustrated garden location'}>
                <div className="absolute h-80 w-14 rotate-45 bg-[#fcf9ee]" /><div className="absolute h-10 w-96 -rotate-12 bg-[#fcf9ee]" /><Botanical className="absolute -left-6 -top-5 h-52 w-36" /><Botanical className="absolute -right-8 top-12 h-52 w-36 rotate-180" /><span className="relative grid h-16 w-16 place-items-center rounded-full border border-[#ad9160] bg-[#f8f2e4] text-[#8c7142] shadow-lg"><Icon name="pin" className="h-8 w-8" /></span>
              </div>
              <a href={mapUrl} target="_blank" rel="noopener noreferrer" className={`${button} inline-flex items-center justify-center gap-3 bg-[#82714e] px-6 py-3 text-sm text-white transition hover:bg-[#695937]`}><Icon name="pin" />{t.directions}<Icon name="arrow" className={ar ? 'rotate-180' : ''} /></a>
            </>}
          </div>
          <div className="relative flex min-w-0 flex-col items-center justify-center px-7 py-10 text-center md:px-12">
            <p className="mb-6 text-xs tracking-[.25em] text-[#8e7955]">{t.chapter} {['I', 'II', 'III'][chapter]}</p>
            {chapter === 0 ? <><p className="font-[Pinyon_Script] text-3xl text-[#a48a5d]">{ar ? 'بداية حكايتنا' : 'Once upon a forever'}</p><h2 className="mt-3 font-[Cormorant_Garamond] text-5xl leading-tight text-[#64583f] lg:text-[62px]">{ar ? 'بلال ونادية' : <>Belal <span className="font-[Pinyon_Script] text-[#b19a70]">&</span><br />Nadia</>}</h2><p className="mt-3 font-[Amiri] text-2xl text-[#8a7858]">{ar ? 'Belal & Nadia' : 'بلال ونادية'}</p><div className="my-5 h-px w-16 bg-[#c7b48e]" /><p className="font-[Cormorant_Garamond] text-[23px] italic leading-snug">{t.story}<br />{t.favorite}</p><p className="mt-4 max-w-72 text-sm leading-relaxed text-[#796f5d]">{t.welcome}</p><Record /></> :
              chapter === 1 ? <><span className="mb-3 text-3xl text-[#af9665]">✧</span><h2 className="whitespace-pre-line font-[Cormorant_Garamond] text-4xl leading-tight text-[#705c39] lg:text-5xl">{t.title}</h2><p className="mt-6 max-w-72 text-base leading-relaxed text-[#796f5d]">{t.subtitle}</p><p className="mb-5 mt-10 text-xs tracking-[.14em] text-[#8e7955]">{t.countdown}</p><div className="grid w-full grid-cols-4 gap-2" aria-live="off">{countdown.map((value, i) => <div key={i} className="border-y border-[#cfbf9f] py-3"><p className="font-[Cormorant_Garamond] text-4xl tabular-nums text-[#8e7548]">{String(value).padStart(2, '0')}</p><p className="mt-2 text-xs text-[#796f5d]">{t.units[i]}</p></div>)}</div></> :
              <><Icon name="heart" className="mb-5 h-7 w-7 text-[#a98e5f]" /><h2 className="whitespace-pre-line font-[Cormorant_Garamond] text-4xl leading-tight text-[#705c39]">{t.final}</h2><p className="mt-5 text-base italic leading-relaxed">{t.invite}</p><p className="mt-5 text-sm leading-7 text-[#796f5d]">{t.message}</p><p className="mb-2 mt-8 text-sm text-[#8e7955]">{t.love}</p><p className="font-[Pinyon_Script] text-4xl text-[#8c754b]">{ar ? 'بلال ونادية' : 'Belal & Nadia'}</p><Butterfly className="right-3 top-16" /><Butterfly className="bottom-12 left-5" style={{ animationDelay: '-3s' }} /></>}
            <span className="absolute bottom-3 text-xs text-[#8a7d66]">{String(chapter * 2 + 2).padStart(2, '0')}</span>
          </div>
        </section>
        <div className="mx-auto mt-8 flex max-w-[1000px] items-center justify-between gap-2">
          <button disabled={chapter === 0} onClick={() => navigate(chapter - 1)} className={`${button} flex items-center gap-2 text-sm text-[#756243] disabled:invisible`}><Icon name="arrow" className={ar ? '' : 'rotate-180'} /><span className="hidden sm:inline">{t.back}</span></button>
          <nav className="flex gap-1 md:gap-5" aria-label={ar ? 'فصول الحكاية' : 'Story chapters'}>{t.chapters.map((label, i) => <button key={label} aria-current={chapter === i ? 'page' : undefined} onClick={() => navigate(i)} className={`${button} flex items-center gap-2 px-2 text-xs md:text-sm ${chapter === i ? 'text-[#6c542f]' : 'text-[#827765]'}`}><span className={`h-1.5 w-1.5 rounded-full ${chapter === i ? 'bg-[#a68b58]' : 'bg-[#ccc1aa]'}`} /><span className="hidden sm:inline">{label}</span><span className="sm:hidden">{['I', 'II', 'III'][i]}</span></button>)}</nav>
          <button disabled={chapter === 2} onClick={() => navigate(chapter + 1)} className={`${button} flex items-center gap-2 text-sm text-[#756243] disabled:invisible`}><span className="hidden sm:inline">{t.turn}</span><Icon name="arrow" className={ar ? 'rotate-180' : ''} /></button>
        </div>
      </>}
    </main>
    <footer className="relative flex flex-col items-center gap-3 px-5 pb-7 pt-2 text-center"><Icon name="heart" className="h-3 w-3 text-[#9a835b]" /><p className="text-xs tracking-[.08em] text-[#8c806c]">{t.footer}</p><p className="text-xs tracking-[.2em] text-[#8c806c]">BELAL & NADIA · 2026</p></footer>
  </div>;
}
