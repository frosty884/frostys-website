import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { Youtube, Instagram, CloudLightning, Radio, Gamepad2, ExternalLink, Activity, ChevronLeft, ChevronRight } from 'lucide-react';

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

  return (
    <section id={id} className={`mb-16 w-full max-w-5xl mx-auto px-4 ${className}`}>
      <div className="flex items-center gap-4 mb-6">
        <div className={`h-2 w-2 ${textColors[accentColor]} bg-current animate-pulse`}></div>
        <h2 className={`text-xl md:text-2xl font-bold uppercase tracking-widest ${textColors[accentColor]} font-['Syncopate']`}>
          {title}
        </h2>
        <div className={`h-[1px] flex-grow bg-gradient-to-r from-${accentColor}-500/50 to-transparent`}></div>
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
            greenline the radio show evolved into greenline the rave collective, bringing the same energy off air and into physical spaces. focused on hardcore, bass, and techno, greenline events have drawn hundreds of attendees and helped connect artists and crowds across chicago.
          </p>
        </div>
      </Section>

      <Section title="Project Unknown" accentColor="white">
        <p className="leading-relaxed text-gray-300 text-sm md:text-base max-w-prose mb-6">
          alongside this, i founded <span className="text-white border-b border-white">project unknown</span>, a weekly sunday night show that blends live fm radio with a shared vr experience. djs from around the world play live on local radio while a vrchat audience dances together, and i am able to see and interact with that crowd while mixing using my quest 3 and passthrough.
        </p>
        <div className="bg-white/5 border border-white/10 p-4 text-xs font-mono text-gray-400">
          // SYSTEM: VR/IRL BRIDGE ESTABLISHED<br/>
          // FREQUENCY: WIIT 88.9 FM<br/>
          // LOCATION: CHICAGO / VRC
        </div>
      </Section>

      <Section title="Trajectory" accentColor="cyan">
        <p className="leading-relaxed text-gray-300 text-sm md:text-base mb-4">
          i have played for and alongside several chicago collectives including <span className="text-cyan-200">sequence chicago</span>, <span className="text-cyan-200">crash revival</span>, and greenline, as well as regularly hosting and performing on wiit 88.9 fm through both greenline and project unknown. past venue appearances include zero degree karaoke bar in chinatown, midlane esports in logan square, and primary night club in river north.
        </p>
        <p className="leading-relaxed text-gray-300 text-sm md:text-base">
          in vr and convention spaces, i have dj’d with sunday service spinning society and bytecats, playing room parties and afters at events like furality, mff, fwa, fursquared, anthrocon, and furnal equinox.
        </p>
      </Section>

      <Section title="Engineering" accentColor="green">
        <p className="leading-relaxed text-gray-300 text-sm md:text-base max-w-prose border-l-4 border-green-500 pl-4 bg-green-900/10 py-2">
          outside of music, i am pursuing a mechanical engineering degree and have years of experience in robotics clubs and hands-on technical work. that background shapes how i think about systems, crowds, and environments, and how events are built from the ground up. my philosophy centers on integrity, intention, and respect for the people in the room. the future matters to me, but only if it is built carefully, honestly, and with community at the center of it.
        </p>
      </Section>
    </div>
  );
};

// --- EMBEDS COMPONENT ---

const VIDEO_IDS = [
  "5-xCNkFZ8Gk",
  "9PEHNprEM5s",
  "bkGKeDFizw0"
];

const YouTubeEmbed = ({ videoId }: { videoId: string }) => {
  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&enablejsapi=1`;

  return (
    <div className="relative w-full aspect-video border border-gray-800 bg-black overflow-hidden group">
      <div className="absolute top-0 left-0 w-full h-full bg-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10"></div>
      <iframe
        width="100%"
        height="100%"
        src={embedUrl}
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="grayscale group-hover:grayscale-0 transition-all duration-500"
      ></iframe>
    </div>
  );
};

const SoundCloudEmbed = ({ url }: { url: string }) => {
  return (
    <div className="w-full border border-gray-800 bg-black overflow-hidden group">
      <iframe
        width="100%"
        height="166"
        scrolling="no"
        frameBorder="no"
        allow="autoplay"
        src={`https://w.soundcloud.com/player/?url=${encodeURIComponent(url)}&color=%2306b6d4&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true`}
        className="grayscale group-hover:grayscale-0 transition-all duration-500"
      ></iframe>
    </div>
  );
};

const Embeds: React.FC = () => {
  const soundcloudUrl = "https://soundcloud.com/frostycurator/iwanttodjafurryconvention-mix";

  return (
    <Section title="Transmissions" accentColor="cyan">
      <div className="space-y-8">
        
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-cyan-500 mb-1">
             <span>AUDIO_LOG::LATEST_MIX</span>
             <span>[SC_EMBED]</span>
          </div>
          <SoundCloudEmbed url={soundcloudUrl} />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-red-500 mb-1">
             <span>VISUAL_LOG::ARCHIVE</span>
             <span>[YT_EMBED_ARRAY]</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {VIDEO_IDS.map((id, index) => (
              <div key={id} className={index === 0 ? "md:col-span-2" : ""}>
                <YouTubeEmbed videoId={id} />
              </div>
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
}

const Flyer: React.FC<FlyerProps> = ({ filename, alt }) => {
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
    <div className="relative w-full aspect-[4/5] bg-gray-900 overflow-hidden">
      <img 
        src={hasError ? `https://placehold.co/1080x1350/111111/333333?text=${encodeURIComponent(alt)}` : imageUrl}
        alt={alt}
        onError={handleError}
        onLoad={handleLoad}
        className={`w-full h-full object-cover transition-opacity duration-500 ${isLoaded || hasError ? 'opacity-100' : 'opacity-0'}`}
        loading="lazy"
      />
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
           <div className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
      {hasError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <div className="bg-red-900/80 p-2 text-red-500 text-xs font-mono tracking-widest backdrop-blur-sm text-center">
                  ERR
              </div>
          </div>
      )}
    </div>
  );
};

const Flyers: React.FC = () => {
  const flyers = [
    { id: 1, filename: "pu_moon_dec28.webp", alt: "Project Unknown: Moon" },
    { id: 2, filename: "pu_piano_dec14.webp", alt: "Project Unknown: Piano" },
    { id: 3, filename: "dec6_catskull.webp", alt: "Greenline Dec 6" },
    { id: 4, filename: "collide_nov29.webp", alt: "Collide Nov 29" },
    { id: 5, filename: "halloween_oct31.webp", alt: "Halloween Oct 31" },
    { id: 6, filename: "drip_or_drown_oct18.webp", alt: "Drip or Drown" },
    { id: 7, filename: "whole_lotta_fuzz_aug01.webp", alt: "Whole Lotta Fuzz" },
    { id: 8, filename: "greenline_live_general.webp", alt: "Greenline Live" },
    { id: 9, filename: "pu_map_general.webp", alt: "Project Unknown Map" },
    { id: 10, filename: "cloud_connections_general.webp", alt: "Cloud Connections" },
  ];

  return (
    <div className="w-full">
      <div className="max-w-5xl mx-auto px-4 mb-8">
        <div className="flex items-center gap-4">
          <div className="h-2 w-2 text-white bg-current"></div>
          <h2 className="text-xl md:text-2xl font-bold uppercase tracking-widest text-white font-['Syncopate']">
            FLYERS
          </h2>
          <div className="h-[1px] flex-grow bg-gradient-to-r from-white/50 to-transparent"></div>
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 w-full">
        {flyers.map((flyer) => (
          <Flyer 
            key={flyer.id} 
            filename={flyer.filename} 
            alt={flyer.alt} 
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
        <div className="font-['Syncopate'] text-2xl font-bold tracking-widest text-gray-800 uppercase mb-4">
          Frosty
        </div>
        <div className="font-mono text-xs text-gray-600">
          <p className="mb-2">CHICAGO // UNDERGROUND // WIIT 88.9</p>
          <p>© {new Date().getFullYear()} ALL RIGHTS RESERVED.</p>
          <p className="mt-4 opacity-50">DESIGN: PROTOCOL_PUVR_PROP</p>
        </div>
      </div>
    </footer>
  );
};

// --- APP COMPONENT ---

function App() {
  const [mounted, setMounted] = useState(false);
  const [currentHeaderIndex, setCurrentHeaderIndex] = useState(0);

  const headerImages = [
    "images/header1.webp",
    "images/header2.webp",
    "images/header3.webp",
    "images/header4.webp"
  ];

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      nextSlide();
    }, 7000); 
    return () => clearInterval(interval);
  }, [currentHeaderIndex]);

  const nextSlide = () => {
    setCurrentHeaderIndex((prev) => (prev + 1) % headerImages.length);
  };

  const prevSlide = () => {
    setCurrentHeaderIndex((prev) => (prev - 1 + headerImages.length) % headerImages.length);
  };

  const getSlideStyles = (index: number) => {
    const len = headerImages.length;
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
    { label: 'GREENLINE', url: 'https://www.instagram.com/greenlinechicago', icon: <Radio className="w-5 h-5" />, color: 'hover:text-green-500', sub: 'The Collective' },
    { label: 'PROJECT UNKNOWN', url: 'https://linktr.ee/puvr', icon: <Gamepad2 className="w-5 h-5" />, color: 'hover:text-purple-500', sub: 'Linktree' },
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
        <div className="relative w-full overflow-hidden border-b border-cyan-900/40 group/header">
          <div className="absolute inset-0 z-0 bg-black">
            {headerImages.map((img, idx) => (
              <img 
                key={img}
                src={img}
                alt=""
                className={getSlideStyles(idx)}
              />
            ))}
            <div className="absolute inset-0 bg-black/40 pointer-events-none z-20"></div>

            <button 
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 text-white/50 hover:text-white bg-black/20 hover:bg-black/60 rounded-full transition-all duration-300 backdrop-blur-sm opacity-0 group-hover/header:opacity-100"
              aria-label="Previous Slide"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
            <button 
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 text-white/50 hover:text-white bg-black/20 hover:bg-black/60 rounded-full transition-all duration-300 backdrop-blur-sm opacity-0 group-hover/header:opacity-100"
              aria-label="Next Slide"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          </div>

          <div className="relative z-30 max-w-5xl mx-auto px-4 py-12 md:py-16">
            <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-12">
              <div className="space-y-4 flex flex-col items-center md:items-start w-full md:w-auto">
                <div className="flex items-center gap-2 text-xs font-mono text-cyan-500 tracking-widest mb-2 drop-shadow-md">
                  <Activity className="w-4 h-4 animate-pulse" />
                  <span>SYSTEM ONLINE</span>
                  <span className="animate-pulse">_</span>
                </div>
                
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
                    <p>{'>'} CURRENT_STATUS: ACTIVE</p>
                    <p>{'>'} LOCATION: CHICAGO, IL</p>
                    <p>{'>'} AFFILIATIONS: GREENLINE, WIIT 88.9, PUVR</p>
                    <p className="animate-pulse mt-2">{'>'} X2SEA CODE {'->'} FROSTY22</p>
                  </div>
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
                        <span className="text-[10px] font-mono text-gray-500 group-hover:text-gray-400 uppercase">{link.sub}</span>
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
          <div className="animate-marquee whitespace-nowrap font-mono text-sm text-cyan-500/50 flex-shrink-0">
             {marqueeString.repeat(4)}
          </div>
          <div className="animate-marquee whitespace-nowrap font-mono text-sm text-cyan-500/50 flex-shrink-0">
             {marqueeString.repeat(4)}
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
          <div className="lg:col-span-12 space-y-12">
            <Bio />
            <Embeds />
          </div>
        </div>

        <Flyers />
      </main>

      <Footer />

      <style>{`
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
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