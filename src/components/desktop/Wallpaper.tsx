"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useOS } from "@/lib/store/useOS";
import { CUSTOM_WALLPAPER_SRC, PALETTES, type WallpaperId } from "@/lib/wallpapers";

/**
 * The desktop background. Every look is generated from CSS gradients — no image
 * downloads, sharp at any resolution, and each one has a light and dark palette
 * so it follows the theme toggle. The one exception is "photo", which renders a
 * user-supplied image.
 */
export function Wallpaper() {
  const wallpaper = useOS((s) => s.wallpaper);
  const theme = useOS((s) => s.theme);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[var(--os-void)]">
      <AnimatePresence>
        <motion.div
          key={`${wallpaper}-${theme}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Scene id={wallpaper} />
        </motion.div>
      </AnimatePresence>

      {/* Shared finishing pass — grain knocks the banding out of big gradients */}
      <div
        className="absolute inset-0 opacity-[0.16] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 120% 90% at 50% 50%, transparent 45%, rgba(0,0,0,0.34) 100%)",
        }}
      />
    </div>
  );
}

function Scene({ id }: { id: WallpaperId }) {
  const theme = useOS((s) => s.theme);
  const custom = useOS((s) => s.customWallpaper);

  if (id === "photo") return <PhotoScene src={CUSTOM_WALLPAPER_SRC} />;
  /* If the object URL is gone (fresh page load), fall through to the default. */
  if (id === "upload") {
    if (custom) return <PhotoScene src={custom} />;
    return <Scene id="aurora" />;
  }

  const { base, stops } = PALETTES[id][theme];

  return (
    <div className="absolute inset-0" style={{ background: base }}>
      {/* Four drifting colour fields, shared by every generated wallpaper */}
      <Blob color={stops[0]} className="-left-[18%] -top-[22%] h-[75vmax] w-[75vmax]" duration={26} />
      <Blob
        color={stops[1]}
        className="-right-[14%] top-[6%] h-[62vmax] w-[62vmax]"
        duration={32}
        reverse
      />
      <Blob
        color={stops[2]}
        className="-bottom-[24%] left-[14%] h-[68vmax] w-[68vmax]"
        duration={38}
        delay={-8}
      />
      <Blob
        color={stops[3]}
        className="bottom-[8%] right-[18%] h-[44vmax] w-[44vmax]"
        duration={29}
        reverse
        delay={-14}
      />

      {id === "aurora" && <GridOverlay />}
      {id === "space" && <Starfield />}
      {id === "topo" && <Contours />}
    </div>
  );
}

function Blob({
  color,
  className,
  duration,
  reverse,
  delay = 0,
}: {
  color: string;
  className: string;
  duration: number;
  reverse?: boolean;
  delay?: number;
}) {
  return (
    <div
      className={`absolute rounded-full blur-[120px] ${className}`}
      style={{
        background: `radial-gradient(circle, ${color} 0%, transparent 68%)`,
        animation: `aurora-drift ${duration}s ease-in-out infinite${reverse ? " reverse" : ""}`,
        animationDelay: `${delay}s`,
      }}
    />
  );
}

/** Faint engineering grid — reads as "system surface" rather than marketing page. */
function GridOverlay() {
  return (
    <div
      className="absolute inset-0 opacity-[0.055]"
      style={{
        backgroundImage:
          "linear-gradient(to right, var(--os-text) 1px, transparent 1px), linear-gradient(to bottom, var(--os-text) 1px, transparent 1px)",
        backgroundSize: "56px 56px",
        maskImage: "radial-gradient(ellipse 90% 70% at 50% 45%, #000 30%, transparent 100%)",
      }}
    />
  );
}

/** Three tiled dot layers at different scales read as depth rather than a pattern. */
function Starfield() {
  const layer = (size: number, dot: number, alpha: number) => ({
    backgroundImage: `radial-gradient(circle, rgba(255,255,255,${alpha}) 0 ${dot}px, transparent ${dot}px)`,
    backgroundSize: `${size}px ${size}px`,
  });

  return (
    <>
      <div className="absolute inset-0" style={layer(120, 1, 0.85)} />
      <div className="absolute inset-0" style={{ ...layer(190, 1.4, 0.5), backgroundPosition: "40px 70px" }} />
      <div className="absolute inset-0" style={{ ...layer(70, 0.7, 0.32), backgroundPosition: "18px 32px" }} />
    </>
  );
}

/** Concentric rings from two offset centres approximate a topographic map. */
function Contours() {
  const ring = (x: string, y: string, gap: number, alpha: number) => ({
    backgroundImage: `repeating-radial-gradient(circle at ${x} ${y}, transparent 0 ${gap}px, rgba(45,212,191,${alpha}) ${gap}px ${gap + 1.2}px)`,
  });

  return (
    <>
      <div className="absolute inset-0 opacity-70" style={ring("28%", "35%", 26, 0.16)} />
      <div className="absolute inset-0 opacity-60" style={ring("78%", "72%", 32, 0.13)} />
    </>
  );
}

/**
 * A photographic background — either the file shipped with the site or one the
 * visitor picked. A missing image just leaves the base colour, never a broken
 * image icon.
 */
function PhotoScene({ src }: { src: string }) {
  return (
    <div className="absolute inset-0 bg-[var(--os-void)]">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url("${src}")` }}
      />
      {/* Scrim keeps icon labels and the taskbar legible over any photo */}
      <div className="absolute inset-0 bg-black/25" />
    </div>
  );
}
