import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { Youtube, Instagram, CloudLightning, Radio, Gamepad2, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import './index.css';

// --- SHARED COMPONENTS ---

interface SectionProps {
  title: string;
  children: React.ReactNode;
  id?: string;
  className?: string;
  accentColor?: 'cyan' | 'green' | 'white';
}

const Section: React.FC<SectionProps> = ({ title, children, id, className = "", accentColor = 'cyan' }) => {
  const borderColors = {
    cyan: 'border-cyan-500/30 hover:border-cyan-500/60',
    green: 'border-green-500/30 hover:border-green-500/60',
    white: 'border-white/20 hover:border-white/40'
  };

  const textColors = {
    cyan: 'text-cyan-400',
    green: 'text-green-400',
    white: 'text-white'
  };

  const lineColors = {
    cyan: 'from-cyan-500/50',
    green: 'from-green-500/50',
    white: 'from-white/50'
  };

  return (
    <section id={id} className={`mb-16 w-full max-w-5xl mx-auto px-4 ${className}`}>
      <div className="flex items-center gap-4 mb-6">
        <h2 className={`text-xl md:text-2xl font-bold uppercase tracking-widest ${textColors[accentColor]} font-['Syncopate']`}>
          <span aria-hidden="true" className="opacity-60">/ </span>{title}
        </h2>
        <div className={`h-[1px] flex-grow bg-gradient-to-r ${lineColors[accentColor]} to-transparent`}></div>
      </div>
      
      <div className={`border-l-2 ${borderColors[accentColor]} pl-4 md:pl-8 transition-colors duration-300`}>
        {children}
      </div>
    </section>
  );
};

// --- BIO COMPONENT ---

const Bio: React.FC = () => {
  return (
    <div className="space-y-12">
      <Section title="Philosophy & Sound" accentColor="cyan">
        <p className="leading-relaxed text-gray-300 text-sm md:text-base max-w-prose">
          <span className="text-white font-bold">frosty</span> is a chicago based dj who cares about <span className="text-cyan-400">momentum</span>, curiosity, and how music feels in a room when it is pushed just a little too far. performing behind a <span className="italic text-gray-400">kigurumi kitty mask</span>, frosty leans into high-energy selections that pull from the chaos and joy of the 2000s and 2010s, blending dariacore flips, techno, hardcore, gabber, and breakcore into sets that feel playful, intense, and unpredictable. the goal is not perfection, but movement, surprise, and shared energy.
        </p>
      </Section>

      <Section title="Origin: Greenline" accentColor="green">
        <div className="grid md:grid-cols-2 gap-8">
          <p className="leading-relaxed text-gray-300 text-sm md:text-base">
            i started learning how to dj in the lead-up to mff 2024, and soon after founded <span className="text-green-400 font-bold">greenline</span> as a late-night radio show on illinois tech’s student-run station, wiit 88.9 fm chicago. over 17 shows, greenline hosted 44 guest djs from the chicago underground and delivered 69 hours of live music. thursday nights regularly brought 30 to 40 people into the studio from midnight to early morning, with a growing twitch stream and instagram audience following along online. greenline quickly became more than just a radio show.
          </p>
          <p className="leading-relaxed text-gray-300 text-sm md:text-base">
            greenline the radio show evolved into greenline the rave collective, bringing the same energy off air and into physical spaces. focused on hardcore, bass, and techno, greenline events drew hundreds of attendees and helped connect artists and crowds across chicago. greenline is now on indefinite hiatus.
          </p>
        </div>
      </Section>

      <Section title="Project Unknown" accentColor="white">
        <p className="leading-relaxed text-gray-300 text-sm md:text-base max-w-prose mb-6">
          alongside this, i founded <span className="text-white border-b border-white">project unknown</span>, a sunday night show that blended live fm radio with a shared vr experience. djs from around the world played live on local radio while a vrchat audience danced together, and i was able to see and interact with that crowd while mixing using my quest 3 and passthrough. the radio show is on hiatus after two seasons, but the vr raves, popups, and con parties keep going.
        </p>
        <div className="bg-white/5 border border-white/10 p-4 text-xs font-mono text-gray-400">
          / frequency: wiit 88.9 fm<br/>
          / location: chicago + vrchat<br/>
          / season 1: 09.07.25 to 11.16.25<br/>
          / season 2: 11.30.25 to 03.29.26
        </div>
      </Section>

      <Section title="Trajectory" accentColor="cyan">
        <p className="leading-relaxed text-gray-300 text-sm md:text-base mb-4">
          i have played for and alongside several chicago collectives including <span className="text-cyan-200">surround chicago</span>, <span className="text-cyan-200">crash revival</span>, <span className="text-cyan-200">megapulse</span>, and greenline, and regularly hosted and performed on wiit 88.9 fm through both greenline and project unknown. past venue appearances include zero degree karaoke bar in chinatown, midlane esports in logan square, and primary night club in river north.
        </p>
        <p className="leading-relaxed text-gray-300 text-sm md:text-base">
          in vr and convention spaces, i have dj’d with sunday service spinning society and bytecats, playing room parties and afters at events like furality, mff, fwa, fursquared, anthrocon, and furnal equinox.
        </p>
      </Section>

      <Section title="Engineering" accentColor="cyan">
        <p className="leading-relaxed text-gray-300 text-sm md:text-base max-w-prose">
          outside of music, i am pursuing a mechanical engineering degree and have years of experience in robotics clubs and hands-on technical work. that background shapes how i think about systems, crowds, and environments, and how events are built from the ground up. my philosophy centers on integrity, intention, and respect for the people in the room. the future matters to me, but only if it is built carefully, honestly, and with community at the center of it.
        </p>
      </Section>
    </div>
  );
};

// --- RECENT COMPONENT ---

const RECENT: { date: string; name: string; where: string; note: string; by: string; link?: { href: string; text: string } }[] = [
  { date: '12.05.26', name: 'midwest mosh prom', where: 'rosemont, il, during mff', note: 'room party, hosted with dipper and leanie', by: 'frosty' },
  { date: '10.09-11.26', name: 'pawsessed lagoon', where: 'wisconsin dells, during aquatifur', note: 'vortex fox’s party, on the lineup with ming-yan and bunitsi', by: 'frosty' },
  { date: '10.02.26', name: 'michigan anthro weekend', where: 'grand rapids, mi', note: 'friday night dance', by: 'frosty' },
  { date: '09.19.26', name: 'bite the curb', where: 'logan blvd skate park, chicago', note: 'furry skate park rave, part 2', by: 'greenline' },
  { date: '07.25.26', name: 'this is not a dog park', where: 'logan blvd skate park, chicago', note: 'furry skate park rave, part 1', by: 'greenline' },
  { date: '07.17-19.26', name: 'noctfurnal', where: 'carsonville, mi', note: 'my first festival set', by: 'frosty' },
  { date: '06.19.26', name: 'unity / world', where: 'claddagh ring pub, chicago', note: 'world cup rave, juneteenth weekend', by: 'greenline x hystereo' },
  { date: '06.05.26', name: 'furry pop-up night', where: 'ms egg roll, chicago', note: 'free all-ages popup, finished the night at montrose beach', by: 'greenline' },
  { date: '05.10.26', name: 'fwa pool toy party', where: 'courtland grand ballroom, atlanta', note: 'official fwa dj set in the vibe lounge', link: { href: 'https://soundcloud.com/frostycurator/sets/pooltoy', text: 'pooltoy crate' }, by: 'frosty' },
  { date: '05.09.26', name: 'freakend', where: 'atlanta, during fwa', note: 'room party, hosted with ming-yan and bunitsi', by: 'project unknown x greenline' },
  { date: '03.29.26', name: 'season 2 finale', where: 'wiit 88.9 fm + vrchat', note: 'frosty ft. rhubarb on electric violin', by: 'project unknown' },
  { date: '02.2026', name: 'fursquared', where: 'milwaukee, wi', note: '2010s mashup and dariacore at midnight', by: 'frosty' },
];

const Recent: React.FC = () => (
  <Section title="Recent" id="recent" accentColor="cyan">
    <ul className="divide-y divide-white/10">
      {RECENT.map((r) => (
        <li key={r.name} className="grid gap-x-6 gap-y-1 py-4 first:pt-0 last:pb-0 md:grid-cols-[11rem_minmax(0,1fr)_minmax(0,1fr)]">
          <span className="font-['Doto'] font-black text-xl leading-6 text-cyan-300">{r.date}</span>
          <div className="text-sm md:text-base">
            <h3 className="text-white font-bold">{r.name}</h3>
            <p className="text-gray-400">{r.where}</p>
          </div>
          <div className="text-sm md:text-base">
            <p className="text-gray-300">{r.note}{r.link && <>, <a href={r.link.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 decoration-cyan-500 hover:text-cyan-300">{r.link.text}</a></>}</p>
            <p className="text-gray-400">/ {r.by}</p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
);

// --- EMBEDS COMPONENT ---

const VIDEOS = [
  { id: "5-xCNkFZ8Gk", title: "underground dariacore set", meta: "surround, 02.28.25" },
  { id: "9PEHNprEM5s", title: "soft launch. hard style. heart wide open.", meta: "project unknown, 05.24.25" },
  { id: "bkGKeDFizw0", title: "frosty b2b ch4wni", meta: "greenline ep1, wiit 88.9 fm" }
];

const MIXES = [
  { url: "https://soundcloud.com/frostycurator/mawtastic", title: "mawtastic" },
  { url: "https://soundcloud.com/frostycurator/cat-strikes-midnight", title: "cat strikes midnight @ fursquared 2026" },
  { url: "https://soundcloud.com/frostycurator/iwanttodjafurryconvention-mix", title: "iwanttodjafurryconvention . mix" }
];

const YouTubeEmbed = ({ videoId, title }: { videoId: string; title: string }) => {
  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&enablejsapi=1`;

  return (
    <div className="relative w-full aspect-video border border-gray-800 bg-black overflow-hidden group">
      <div className="absolute top-0 left-0 w-full h-full bg-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10"></div>
      <iframe
        width="100%"
        height="100%"
        src={embedUrl}
        title={title}
        loading="lazy"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="[@media(hover:hover)]:grayscale group-hover:grayscale-0 transition-[filter] duration-500"
      ></iframe>
    </div>
  );
};

const SoundCloudEmbed = ({ url, title }: { url: string; title: string }) => {
  return (
    <div className="w-full border border-gray-800 bg-black overflow-hidden group">
      <iframe
        width="100%"
        height="166"
        title={title}
        loading="lazy"
        scrolling="no"
        frameBorder="no"
        allow="autoplay"
        src={`https://w.soundcloud.com/player/?url=${encodeURIComponent(url)}&color=%2306b6d4&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true`}
        className="[@media(hover:hover)]:grayscale group-hover:grayscale-0 transition-[filter] duration-500"
      ></iframe>
    </div>
  );
};

const Embeds: React.FC = () => {
  return (
    <Section title="Transmissions" accentColor="cyan">
      <div className="space-y-8">

        <div className="space-y-2">
          <p className="text-xs font-mono text-cyan-500">/ latest mix</p>
          <SoundCloudEmbed url={MIXES[0].url} title={MIXES[0].title} />
          <div className="grid md:grid-cols-2 gap-4 pt-2">
            {MIXES.slice(1).map((mix) => <SoundCloudEmbed key={mix.url} url={mix.url} title={mix.title} />)}
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-mono text-cyan-500">/ video archive</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {VIDEOS.map((video, index) => (
              <figure key={video.id} className={index === 0 ? "md:col-span-2" : ""}>
                <YouTubeEmbed videoId={video.id} title={video.title} />
                <figcaption className="pt-2 text-xs text-gray-400">
                  <span className="text-gray-200">{video.title}</span><br/>{video.meta}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

      </div>
    </Section>
  );
};

// --- FLYERS COMPONENT ---

interface FlyerProps {
  filename: string;
  alt: string;
  label: string;
  by: string;
  fit?: 'object-contain';
}

const Flyer: React.FC<FlyerProps> = ({ filename, alt, label, by, fit }) => {
  const imageUrl = `images/${filename}`;

  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const handleError = () => {
    setHasError(true);
  };

  const handleLoad = () => {
    setIsLoaded(true);
  };

  return (
    <figure>
    <div className="relative w-full aspect-[4/5] bg-black overflow-hidden">
      <img 
        src={imageUrl}
        alt={alt}
        onError={handleError}
        onLoad={handleLoad}
        className={`w-full h-full ${fit ?? 'object-cover'} transition-opacity duration-500 ${isLoaded || hasError ? 'opacity-100' : 'opacity-0'}`}
        loading="lazy"
      />
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
           <div className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
      {hasError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <p className="p-4 text-gray-300 text-xs text-center">{alt}</p>
          </div>
      )}
    </div>
    <figcaption className="px-3 pt-2 pb-5 text-xs text-gray-400">
      <span className="text-gray-200">{label}</span><br/>{by}
    </figcaption>
    </figure>
  );
};

const Flyers: React.FC = () => {
  const flyers = [
    { filename: "bite_the_curb_sep19.webp", alt: "bite the curb flyer, a purple cat character holding a skateboard", label: "bite the curb, 09.19.26", by: "greenline, art by bunitsi" },
    { filename: "not_a_dog_park_jul25.webp", alt: "this is not a dog park flyer, a skate park at night with a white cat in front", label: "this is not a dog park, 07.25.26", by: "greenline, photo by lunagrxce" },
    { filename: "unity_world_jun19.webp", alt: "unity / world flyer, a clear suitcase covered in dj crest stickers", label: "unity / world, 06.19.26", by: "greenline x hystereo, flyer by frosty, stickers by shmammy and ming-yan" },
    { filename: "furry_popup_jun05.webp", alt: "furry pop-up night flyer, handwritten over a green photo", label: "furry pop-up night, 06.05.26", by: "greenline" },
    { filename: "pu_s2_finale_mar29.webp", alt: "project unknown season 2 finale flyer, pink, with a cat playing electric violin", label: "03.29.26", by: "project unknown, art by bunitsi" },
    { filename: "fursquared_feb2026.webp", alt: "frosty live at fursquared 2026 flyer, frosty sitting outside a castle wall", label: "fursquared 2026", by: "frosty", fit: "object-contain" as const },
    { filename: "pu_moon_dec28.webp", alt: "project unknown flyer, green moon crater", label: "12.28.25", by: "project unknown" },
    { filename: "pu_piano_dec14.webp", alt: "project unknown flyer, pink, a cat avatar at a grand piano", label: "12.14.25", by: "project unknown" },
    { filename: "dec6_catskull.webp", alt: "greenline furfest after party flyer, a cat skull and chrome lettering", label: "12.06.25", by: "greenline" },
    { filename: "collide_nov29.webp", alt: "collide flyer, melted acid lettering", label: "collide, 11.29.25", by: "surround chicago" },
    { filename: "halloween_oct31.webp", alt: "hallowoeen flyer, a group of costumed furry characters", label: "hallowoeen, 10.31.25", by: "greenline, art by shmammy" },
    { filename: "drip_or_drown_oct18.webp", alt: "drip or drown flyer, two characters at the beach", label: "drip or drown, 10.18.25", by: "greenline, art by shmammy" },
    { filename: "whole_lotta_fuzz_aug01.webp", alt: "whole lotta fuzz flyer, two white cats tinted green", label: "whole lotta fuzz, 08.01.25", by: "greenline" },
    { filename: "greenline_live_general.webp", alt: "greenline radio show flyer over a cta green line map", label: "greenline radio", by: "wiit 88.9 fm" },
    { filename: "pu_map_general.webp", alt: "project unknown flyer over a chicago train map", label: "project unknown radio", by: "wiit 88.9 fm" },
    { filename: "cloud_connections_general.webp", alt: "cloud connections flyer, frosty presents on an old imac", label: "cloud connections", by: "frosty, wiit 88.9 fm" },
  ];

  return (
    <div className="w-full">
      <div className="max-w-5xl mx-auto px-4 mb-8">
        <div className="flex items-center gap-4">
          <h2 className="text-xl md:text-2xl font-bold uppercase tracking-widest text-white font-['Syncopate']">
            <span aria-hidden="true" className="opacity-60">/ </span>FLYERS
          </h2>
          <div className="h-[1px] flex-grow bg-gradient-to-r from-white/50 to-transparent"></div>
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 w-full">
        {flyers.map((flyer) => (
          <Flyer 
            key={flyer.filename}
            {...flyer}
          />
        ))}
      </div>
    </div>
  );
};

// --- FOOTER COMPONENT ---

const Footer: React.FC = () => {
  return (
    <footer className="w-full py-12 border-t border-gray-900 mt-20">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <div className="font-['Syncopate'] text-2xl font-bold tracking-widest text-gray-500 uppercase mb-4">
          Frosty
        </div>
        <div className="font-mono text-xs text-gray-400">
          <p className="mb-2">chicago / underground / wiit 88.9</p>
          <p>© {new Date().getFullYear()} all rights reserved.</p>
          <p className="mt-4">chapel photo: <a className="underline hover:text-white" href="https://www.instagram.com/bunitsi" target="_blank" rel="noopener noreferrer">@bunitsi</a></p>
        </div>
      </div>
    </footer>
  );
};

// --- APP COMPONENT ---

const HEADER_PHOTOS = [
  { src: "images/header1.webp", position: "object-center" },
  { src: "images/header2.webp", position: "object-[50%_78%]" }
];
// repeated so there is always a slide peeking in on both sides
const HEADER_IMAGES = [...HEADER_PHOTOS, ...HEADER_PHOTOS];

function App() {
  const [mounted, setMounted] = useState(false);
  const [currentHeaderIndex, setCurrentHeaderIndex] = useState(0);

  useEffect(() => {
    setMounted(true);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setTimeout(nextSlide, 7000);
    return () => clearTimeout(timer);
  }, [currentHeaderIndex]);

  const nextSlide = () => {
    setCurrentHeaderIndex((prev) => (prev + 1) % HEADER_IMAGES.length);
  };

  const prevSlide = () => {
    setCurrentHeaderIndex((prev) => (prev - 1 + HEADER_IMAGES.length) % HEADER_IMAGES.length);
  };

  const getSlideStyles = (index: number) => {
    const len = HEADER_IMAGES.length;
    let position = 'hidden';
    if (index === currentHeaderIndex) {
      position = 'active';
    } else if (index === (currentHeaderIndex + 1) % len) {
      position = 'next';
    } else if (index === (currentHeaderIndex - 1 + len) % len) {
      position = 'prev';
    }

    const baseStyles = "absolute top-0 w-[85%] h-full object-cover transition-all duration-1000 ease-in-out";
    
    switch (position) {
      case 'active':
        return `${baseStyles} left-1/2 -translate-x-1/2 z-20 opacity-100 blur-0 brightness-100 shadow-[0_0_50px_rgba(0,0,0,0.5)]`;
      case 'prev':
        return `${baseStyles} left-0 -translate-x-[85%] z-10 opacity-60 blur-sm brightness-50`;
      case 'next':
        return `${baseStyles} right-0 translate-x-[85%] z-10 opacity-60 blur-sm brightness-50`;
      default:
        return `${baseStyles} left-1/2 -translate-x-1/2 z-0 opacity-0 pointer-events-none`;
    }
  };

  const links = [
    { label: 'YOUTUBE', url: 'https://www.youtube.com/@frostysnowballz', icon: <Youtube className="w-5 h-5" />, color: 'hover:text-red-500', sub: '@frostysnowballz' },
    { label: 'INSTAGRAM', url: 'https://www.instagram.com/frostyxlr8', icon: <Instagram className="w-5 h-5" />, color: 'hover:text-pink-500', sub: '@frostyxlr8' },
    { label: 'SOUNDCLOUD', url: 'https://soundcloud.com/frostycurator', icon: <CloudLightning className="w-5 h-5" />, color: 'hover:text-orange-500', sub: '@frostycurator' },
    { label: 'GREENLINE', url: 'https://www.instagram.com/greenlinechicago', icon: <Radio className="w-5 h-5" />, color: 'hover:text-green-500', sub: 'on indefinite hiatus' },
    { label: 'PROJECT UNKNOWN', url: 'https://linktr.ee/puvr', icon: <Gamepad2 className="w-5 h-5" />, color: 'hover:text-purple-500', sub: 'linktr.ee/puvr' },
  ];

  const marqueeString = "MOMENTUM // CURIOSITY // CHAOS // JOY // DARIACORE // TECHNO // HARDCORE // GABBER // BREAKCORE // MOVEMENT // SURPRISE // ENERGY // ";

  return (
    <div className={`min-h-screen bg-[#050505] text-gray-200 selection:bg-cyan-500 selection:text-black overflow-x-hidden transition-opacity duration-1000 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
      
      <div className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none" 
           style={{ 
             backgroundImage: 'linear-gradient(#22d3ee 1px, transparent 1px), linear-gradient(90deg, #22d3ee 1px, transparent 1px)', 
             backgroundSize: '50px 50px' 
           }}>
      </div>

      <main className="relative z-10 pb-12">
        <div className="relative w-full overflow-hidden border-b border-cyan-900/40">
          <div className="absolute inset-0 z-0 bg-black">
            {HEADER_IMAGES.map((img, idx) => (
              <img
                key={idx}
                src={img.src}
                alt=""
                className={`${getSlideStyles(idx)} ${img.position}`}
              />
            ))}
            <div className="absolute inset-0 bg-black/40 pointer-events-none z-20"></div>
          </div>

          <div className="relative z-30 max-w-5xl mx-auto px-4 py-12 md:py-16">
            <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-12">
              <div className="relative space-y-4 flex flex-col items-center md:items-start w-full md:w-auto">
                <div className="relative group w-80 h-80 md:w-[30rem] md:h-[30rem] -ml-4 -my-12 md:-my-24">
                   <div className="absolute inset-0 bg-cyan-500/20 blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-500 rounded-full"></div>
                   <img 
                     src="images/logoshiny.png" 
                     alt="FROSTY" 
                     className="relative z-10 w-full h-full object-contain drop-shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-transform duration-500 group-hover:scale-105"
                   />
                </div>

                <div className="text-xl md:text-2xl font-mono text-gray-200 tracking-tight drop-shadow-lg text-center md:text-left">
                  CHICAGO <span className="text-cyan-500 mx-2">//</span> DJ <span className="text-cyan-500 mx-2">//</span> ENGINEER
                </div>
                <div className="pt-4 max-w-lg w-full">
                  <div className="p-4 border border-cyan-900/30 bg-black/40 backdrop-blur-md text-xs font-mono text-cyan-300 shadow-xl">
                    <p>/ project unknown: vr raves, popups, con parties</p>
                    <p>/ greenline: on indefinite hiatus</p>
                    <p>/ wiit 88.9 fm: radio show on hiatus</p>
                  </div>
                </div>
                {/* kept in the content layer, in the empty space under the box, so nothing covers the arrows */}
                <div className="absolute top-full left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0 md:-ml-3 flex">
                  <button onClick={prevSlide} aria-label="Previous Slide" className="p-3 text-white/40 hover:text-white focus-visible:text-white transition-colors duration-300">
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button onClick={nextSlide} aria-label="Next Slide" className="p-3 text-white/40 hover:text-white focus-visible:text-white transition-colors duration-300">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <nav className="w-full md:w-auto flex flex-col gap-2 min-w-[280px] mt-8 md:mt-24">
                {links.map((link, idx) => (
                  <a 
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex items-center justify-between p-4 border border-white/10 bg-black/40 backdrop-blur-md hover:bg-black/60 transition-all duration-300 hover:border-gray-500 ${link.color}`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-gray-400 group-hover:text-current transition-colors">
                        {link.icon}
                      </span>
                      <div className="flex flex-col">
                        <span className="font-bold font-['Syncopate'] text-sm tracking-wide text-gray-200">{link.label}</span>
                        <span className="text-xs font-mono text-gray-300">{link.sub}</span>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </div>

        <div className="w-full bg-cyan-900/20 border-b border-cyan-900/40 overflow-hidden py-2 mb-20 flex relative">
          <div className="animate-marquee whitespace-nowrap font-mono text-sm text-cyan-500/80 flex-shrink-0" aria-hidden="true">
             {marqueeString.repeat(4)}
          </div>
          <div className="animate-marquee whitespace-nowrap font-mono text-sm text-cyan-500/80 flex-shrink-0" aria-hidden="true">
             {marqueeString.repeat(4)}
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
          <div className="lg:col-span-12 space-y-12">
            <Bio />
            <Recent />
            <Embeds />
          </div>
        </div>

        <Flyers />
      </main>

      <Footer />
    </div>
  );
}

// --- MOUNTING ---

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);