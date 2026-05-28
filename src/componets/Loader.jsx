import { useEffect, useState, useRef } from "react";

// Viewbox for the music note SVG: 0 0 200 260
// We use a clipRect that rises from y=260 upward as progress goes 0→100

const NOTE_PATH =
  // Stem
  "M 118 20 L 118 185 " +
  // Flag on stem (eighth note tail)
  "C 118 185 155 165 158 130 C 162 95 138 90 118 100 " +
  // back to stem start — close stem as shape
  "L 118 20 Z " +
  // Note head (ellipse approximated with path)
  "M 85 185 C 55 185 38 198 38 213 C 38 232 58 245 85 245 " +
  "C 112 245 132 232 132 213 C 132 198 115 185 85 185 Z";

const Loader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState("loading"); // loading | dissolving | done
  const [waveOffset, setWaveOffset] = useState(0);
  const intervalRef = useRef(null);
  const waveRef = useRef(null);
  const timeoutRef = useRef(null);

  // Progress ticker — intentionally slow and melancholic
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setProgress((prev) => {
        const step = prev < 50 ? 0.55 : prev < 80 ? 0.38 : prev < 95 ? 0.2 : 0.1;
        const next = Math.min(prev + step, 100);
        if (next >= 100) {
          clearInterval(intervalRef.current);
          // Hold at full white briefly, then dissolve
          timeoutRef.current = setTimeout(() => setPhase("dissolving"), 600);
          timeoutRef.current = setTimeout(() => {
            setPhase("done");
            onComplete?.();
          }, 1800);
        }
        return next;
      });
    }, 35);
    return () => {
      clearInterval(intervalRef.current);
      clearTimeout(timeoutRef.current);
    };
  }, [onComplete]);

  // Wave oscillation
  useEffect(() => {
    let raf;
    const tick = () => {
      setWaveOffset((o) => o + 1.2);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (phase === "done") return null;

  // The SVG note sits in a 200×260 viewbox.
  // fillY: where the water surface is. 0 = full, 260 = empty.
  const fillY = 260 - (progress / 100) * 260;

  // Wave amplitude dies as we near 100 %
  const amplitude = progress >= 98 ? 0 : Math.max(0, 3 * (1 - progress / 100));
  const wavePath = buildWavePath(fillY, waveOffset, amplitude);

  // Overall note opacity: faint at start, builds up, at 100% goes full white
  const noteOpacity = 0.06 + (progress / 100) * 0.94;

  // White glow intensifies as it fills
  const glowSpread = Math.round((progress / 100) * 40);
  const glowOpacity = (progress / 100) * 0.35;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,300;1,300&display=swap');

        .ld-root {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: #080808;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          transition: opacity 1.1s cubic-bezier(0.76,0,0.24,1);
        }
        .ld-root.dissolving {
          opacity: 0;
        }

        /* Noise grain */
        .ld-grain {
          position: absolute;
          inset: 0;
          pointer-events: none;
          opacity: 0.18;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");
          background-size: 300px 300px;
          animation: grain-anim 0.4s steps(1) infinite;
        }
        @keyframes grain-anim {
          0%  { background-position:   0px   0px; }
          25% { background-position: -80px  40px; }
          50% { background-position:  60px -60px; }
          75% { background-position: -40px  80px; }
        }

        /* Vignette */
        .ld-vignette {
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.7) 100%);
          pointer-events: none;
        }

        .ld-note-wrap {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 36px;
          z-index: 2;
          animation: ld-rise 1.4s cubic-bezier(0.22,1,0.36,1) both;
        }
        @keyframes ld-rise {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .ld-label {
          font-family: 'Crimson Pro', serif;
          font-style: italic;
          font-weight: 300;
          font-size: 0.78rem;
          letter-spacing: 0.42em;
          text-transform: uppercase;
          color: #2a2a2a;
          transition: color 0.4s ease;
        }
        .ld-label.bright {
          color: #888;
        }
      `}</style>

      <div className={`ld-root${phase === "dissolving" ? " dissolving" : ""}`}>
        <div className="ld-grain" aria-hidden="true" />
        <div className="ld-vignette" aria-hidden="true" />

        <div className="ld-note-wrap">

          {/* SVG music note with liquid fill */}
          <svg
            width="130"
            height="169"
            viewBox="0 0 200 260"
            aria-label={`Loading ${Math.round(progress)}%`}
            role="img"
            style={{
              filter:
                progress > 10
                  ? `drop-shadow(0 0 ${glowSpread}px rgba(255,255,255,${glowOpacity}))`
                  : "none",
              transition: "filter 0.3s ease",
            }}
          >
            <defs>
              {/* Clip: only show the portion BELOW the water surface */}
              <clipPath id="ldr-fill-clip">
                <path d={wavePath} />
              </clipPath>

              {/* Clip the note to its own shape for both layers */}
              <clipPath id="ldr-note-clip">
                <path d={NOTE_PATH} />
              </clipPath>
            </defs>

            {/* Ghost note — very faint, full shape */}
            <path
              d={NOTE_PATH}
              fill="white"
              opacity={0.06}
            />

            {/* Filled portion — white, rising from bottom */}
            <g clipPath="url(#ldr-fill-clip)">
              <path
                d={NOTE_PATH}
                fill="white"
                opacity={noteOpacity}
              />
            </g>

            {/* Wave shimmer line at the surface */}
            {progress < 99 && (
              <g clipPath="url(#ldr-note-clip)">
                <path
                  d={buildWaveStroke(fillY, waveOffset, amplitude)}
                  fill="none"
                  stroke="rgba(255,255,255,0.45)"
                  strokeWidth="1.2"
                />
              </g>
            )}
          </svg>

          {/* Status label */}
          <span className={`ld-label${progress > 40 ? " bright" : ""}`}>
            {progress < 25
              ? "drifting"
              : progress < 55
              ? "sinking"
              : progress < 80
              ? "submerged"
              : progress < 98
              ? "dissolving"
              : "silence"}
          </span>
        </div>
      </div>
    </>
  );
};

// Build a closed polygon path for the "water" fill region
// Covers from the wave surface down to y=260 (bottom of viewbox)
function buildWavePath(fillY, offset, amplitude) {
  if (amplitude < 0.05) {
    // Flat fill at 100%
    return `M 0 ${fillY} L 200 ${fillY} L 200 260 L 0 260 Z`;
  }
  const pts = [];
  const steps = 40;
  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * 200;
    const y =
      fillY +
      Math.sin((x / 200) * Math.PI * 2.5 + (offset * Math.PI) / 90) * amplitude +
      Math.sin((x / 200) * Math.PI * 4 + (offset * Math.PI) / 60) * amplitude * 0.4;
    pts.push(`${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return `${pts.join(" ")} L 200 260 L 0 260 Z`;
}

// Just the wave stroke line (no fill, used for shimmer on note surface)
function buildWaveStroke(fillY, offset, amplitude) {
  if (amplitude < 0.05) return `M 0 ${fillY} L 200 ${fillY}`;
  const pts = [];
  const steps = 40;
  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * 200;
    const y =
      fillY +
      Math.sin((x / 200) * Math.PI * 2.5 + (offset * Math.PI) / 90) * amplitude +
      Math.sin((x / 200) * Math.PI * 4 + (offset * Math.PI) / 60) * amplitude * 0.4;
    pts.push(`${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return pts.join(" ");
}

export default Loader;