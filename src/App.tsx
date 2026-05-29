import {Menu, X} from "lucide-react";
import {useEffect, useRef, useState} from "react";
import {siteConfig} from "./siteConfig";

const SENSITIVITY = 0.8;

function Logo() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 256 256"
      fill="#111111"
      xmlns="http://www.w3.org/2000/svg"
      aria-label={siteConfig.siteName}
    >
      <path d="M 256 64 L 256 128 L 192.5 128 L 160 95 L 128 64 L 96 95 L 63.5 128 L 64 128 L 128 192 L 128 256 L 64.5 256 L 32 223 L 0 192 L 0 64 L 64 0 L 192 0 Z M 256 192 L 256 256 L 192.5 256 L 160 223 L 128 192 L 128 128 L 192 128 Z" />
    </svg>
  );
}

function FallbackBackground() {
  const stars = Array.from({length: 46}, (_, index) => ({
    id: index,
    left: `${(index * 37) % 100}%`,
    top: `${(index * 61) % 100}%`,
    delay: `${(index % 9) * 0.24}s`,
    size: `${2 + (index % 3)}px`,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden bg-background">
      <div className="absolute inset-[-8%] animate-[orbital-drift_12s_ease-in-out_infinite] bg-[radial-gradient(circle_at_68%_24%,rgba(111,255,0,0.24),transparent_26%),radial-gradient(circle_at_42%_58%,rgba(239,244,255,0.16),transparent_30%),linear-gradient(125deg,#010828_0%,#071044_48%,#020515_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_36%,rgba(255,255,255,0.2),transparent_13%),linear-gradient(90deg,rgba(1,8,40,0.2),rgba(1,8,40,0.72))]" />
      {stars.map((star) => (
        <span
          key={star.id}
          className="absolute animate-[star-pulse_2.8s_ease-in-out_infinite] rounded-full bg-cream"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            animationDelay: star.delay,
          }}
        />
      ))}
    </div>
  );
}

function App() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const targetTimeRef = useRef(0);
  const isSeekingRef = useRef(false);
  const prevXRef = useRef<number | null>(null);
  const hasDurationRef = useRef(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [videoAvailable, setVideoAvailable] = useState(true);

  useEffect(() => {
    document.title = siteConfig.siteName;
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const clamp = (value: number, min: number, max: number) =>
      Math.min(Math.max(value, min), max);

    const seekToTarget = () => {
      if (!video || !hasDurationRef.current) return;
      if (Math.abs(video.currentTime - targetTimeRef.current) < 0.01) {
        isSeekingRef.current = false;
        return;
      }

      isSeekingRef.current = true;
      video.currentTime = targetTimeRef.current;
    };

    const onLoadedMetadata = () => {
      video.pause();
      video.currentTime = 0;
      targetTimeRef.current = 0;
      hasDurationRef.current = Number.isFinite(video.duration) && video.duration > 0;
    };

    const onSeeked = () => {
      if (Math.abs(video.currentTime - targetTimeRef.current) >= 0.01) {
        seekToTarget();
      } else {
        isSeekingRef.current = false;
      }
    };

    const onMouseMove = (event: MouseEvent) => {
      if (!hasDurationRef.current || !video.duration) return;

      const normalizedX = clamp(event.clientX / window.innerWidth, 0, 1);
      if (prevXRef.current === null) {
        prevXRef.current = normalizedX;
        return;
      }

      const delta = normalizedX - prevXRef.current;
      prevXRef.current = normalizedX;
      targetTimeRef.current = clamp(
        targetTimeRef.current + delta * SENSITIVITY * video.duration,
        0,
        video.duration,
      );

      if (!isSeekingRef.current) {
        seekToTarget();
      }
    };

    const onMouseLeave = () => {
      prevXRef.current = null;
    };

    const onError = () => {
      setVideoAvailable(false);
      hasDurationRef.current = false;
    };

    video.addEventListener("loadedmetadata", onLoadedMetadata);
    video.addEventListener("seeked", onSeeked);
    video.addEventListener("error", onError);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeave);

    return () => {
      video.removeEventListener("loadedmetadata", onLoadedMetadata);
      video.removeEventListener("seeked", onSeeked);
      video.removeEventListener("error", onError);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-background">
      {videoAvailable ? (
        <video
          ref={videoRef}
          src="/video/hero.mp4"
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <FallbackBackground />
      )}

      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(1,8,40,0.82)_0%,rgba(1,8,40,0.34)_46%,rgba(1,8,40,0.08)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_26%,rgba(111,255,0,0.16),transparent_28%)]" />

      <nav className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between px-5 py-4 sm:px-8 sm:py-5">
        <button
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 shadow-lg"
          aria-label={`${siteConfig.siteName} home`}
        >
          <Logo />
        </button>

        <div className="absolute left-1/2 hidden -translate-x-1/2 rounded-full bg-gray-900 px-2 py-1.5 md:flex">
          {siteConfig.navItems.map((item, index) => (
            <button
              key={item}
              className={
                index === 0
                  ? "rounded-full bg-white px-4 py-1.5 text-sm font-medium text-gray-900"
                  : "rounded-full px-4 py-1.5 text-sm font-medium text-gray-300 transition-colors hover:text-white"
              }
            >
              {item}
            </button>
          ))}
        </div>

        <button className="hidden items-center gap-2 rounded-full bg-gray-900 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-700 md:flex">
          <span className="h-2 w-2 rounded-full bg-green-400" />
          {siteConfig.ctaLabel}
        </button>

        <button
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-gray-900 shadow-lg md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {menuOpen ? (
        <div className="fixed left-0 right-0 top-0 z-40 flex flex-col gap-1 bg-white px-5 pb-6 pt-16 shadow-lg md:hidden">
          {siteConfig.navItems.map((item) => (
            <button
              key={item}
              className="border-b border-gray-100 py-3 text-left text-base font-medium text-gray-800 transition-colors hover:text-gray-500"
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </button>
          ))}
          <button className="mt-4 flex items-center justify-center gap-2 rounded-full bg-gray-900 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-700">
            <span className="h-2 w-2 rounded-full bg-green-400" />
            {siteConfig.ctaLabel}
          </button>
        </div>
      ) : null}

      <div className="relative z-10 flex h-full flex-col">
        <div className="flex flex-1 items-end px-6 pb-16 sm:pb-20 lg:px-12 lg:pb-24">
          <div className="relative max-w-[780px] lg:ml-12">
            <h1 className="font-grotesk text-[40px] uppercase leading-[1.05] text-cream sm:text-[60px] sm:leading-[1] md:text-[75px] md:leading-[1] lg:text-[90px] lg:leading-[1]">
              {siteConfig.heroTitle.split("\n").map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>
            <p className="mt-5 max-w-[560px] text-base font-medium leading-7 text-cream/85 sm:text-lg">
              {siteConfig.catchcopy}
            </p>
            <span
              className="absolute -right-4 top-0 -rotate-1 font-condiment text-[24px] text-neon opacity-90 sm:right-0 sm:top-2 sm:text-[32px] md:right-4 md:top-4 md:text-[40px] lg:text-[48px]"
              style={{mixBlendMode: "exclusion"}}
            >
              {siteConfig.accentLabel}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default App;
