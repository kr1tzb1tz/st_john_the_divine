import React from "react";
import { Box } from "@mui/material";
import { currentTheme } from "@/theme";

/**
 * Controlled centrally from frontend/theme.ts (ACTIVE_THEME / NEXT_PUBLIC_SITE_THEME).
 */
export const NATIVITY_THEME_ENABLED = currentTheme.isNativity;

/**
 * Orthodox 8-pointed Star of Bethlehem (Byzantine iconography motif)
 */
export function BethlehemStar({ size = 54 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="nativity-star-glow"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="starHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff7d6" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#e8c45e" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#b0903d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="starGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff6d1" />
          <stop offset="50%" stopColor="#e4be5c" />
          <stop offset="100%" stopColor="#b0903d" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="46" fill="url(#starHalo)" />
      {/* 4 diagonal rays */}
      <polygon
        points="50,24 55,45 76,50 55,55 50,76 45,55 24,50 45,45"
        fill="url(#starGold)"
        opacity="0.82"
        transform="rotate(45 50 50)"
      />
      {/* 4 primary cardinal rays */}
      <polygon
        points="50,6 54,44 92,50 54,56 50,96 46,56 8,50 46,44"
        fill="url(#starGold)"
      />
      <circle cx="50" cy="50" r="4.5" fill="#fffdf2" />
    </svg>
  );
}

/**
 * Traditional Evergreen Fir Wreath with fine feathery pine needles,
 * Red Velvet Bow, Golden Berries, Star of Bethlehem, and Subtle Candlelight Glints
 */
export function NativityWreath({ size = 136 }: { size?: number }) {
  const clusters = Array.from({ length: 48 }, (_, i) => i * 7.5);
  const fairyLights = [20, 72, 125, 235, 288, 340];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block" }}
      aria-hidden="true"
    >
      {/* Layer 1: Deep shadow balsam fir needles */}
      {clusters.map((angle, idx) => (
        <g key={`d-${angle}`} transform={`rotate(${angle} 100 100)`}>
          <g transform="translate(100, 34)">
            <line x1="0" y1="0" x2="14" y2="-11" stroke="#0d261a" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="0" y1="0" x2="16" y2="9" stroke="#0f2c1e" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="2" y1="0" x2="11" y2="-15" stroke="#143826" strokeWidth="2" strokeLinecap="round" />
            <line x1="2" y1="0" x2="12" y2="14" stroke="#143826" strokeWidth="2" strokeLinecap="round" />
            {idx % 2 === 0 && (
              <line x1="0" y1="0" x2="18" y2="-2" stroke="#18422d" strokeWidth="2.2" strokeLinecap="round" />
            )}
          </g>
        </g>
      ))}

      {/* Layer 2: Mid & highlight feathery spruce needles */}
      {clusters.map((angle, idx) => (
        <g key={`l-${angle}`} transform={`rotate(${angle + 3.5} 100 100)`}>
          <g transform="translate(100, 34)">
            <line
              x1="0"
              y1="0"
              x2="13"
              y2="-8"
              stroke={idx % 2 === 0 ? "#1f543a" : "#276345"}
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <line
              x1="0"
              y1="0"
              x2="13"
              y2="8"
              stroke={idx % 3 === 0 ? "#2b6c4c" : "#1d4e36"}
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <line
              x1="3"
              y1="0"
              x2="15"
              y2={idx % 2 === 0 ? "-3" : "3"}
              stroke="#357a57"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </g>
        </g>
      ))}

      {/* Modest warm-white fairy light glints nestled in the pine */}
      {fairyLights.map((deg, idx) => {
        const rad = ((deg - 90) * Math.PI) / 180;
        const cx = 100 + Math.cos(rad) * 66;
        const cy = 100 + Math.sin(rad) * 66;
        const cls =
          idx % 3 === 0
            ? "nativity-bulb"
            : idx % 3 === 1
            ? "nativity-bulb-alt"
            : "nativity-bulb-slow";
        return (
          <g key={deg} className={cls}>
            <circle cx={cx} cy={cy} r="6" fill="#f7de94" opacity="0.35" />
            <circle cx={cx} cy={cy} r="2.5" fill="#fff6d4" />
          </g>
        );
      })}

      {/* Top miniature 8-pointed Star of Bethlehem */}
      <g transform="translate(84, 15) scale(0.32)">
        <polygon
          points="50,6 56,42 94,50 56,58 50,94 44,58 6,50 44,42"
          fill="#f4d67c"
        />
        <polygon
          points="50,20 55,45 80,50 55,55 50,80 45,55 20,50 45,45"
          fill="#e2b84d"
          transform="rotate(45 50 50)"
        />
      </g>

      {/* Bottom classic red velvet ribbon bow with gold trim */}
      <g>
        <path
          d="M95 166 L80 194 L91 188 L97 195 L100 169 Z"
          fill="#78161c"
          stroke="#d9b24c"
          strokeWidth="1.2"
        />
        <path
          d="M105 166 L120 194 L109 188 L103 195 L100 169 Z"
          fill="#611015"
          stroke="#d9b24c"
          strokeWidth="1.2"
        />
        <path
          d="M98 165 C82 150, 68 156, 72 168 C76 178, 90 173, 98 168 Z"
          fill="#961c23"
          stroke="#d9b24c"
          strokeWidth="1.2"
        />
        <path
          d="M102 165 C118 150, 132 156, 128 168 C124 178, 110 173, 102 168 Z"
          fill="#78161c"
          stroke="#d9b24c"
          strokeWidth="1.2"
        />
        <rect
          x="94"
          y="160"
          width="12"
          height="12"
          rx="4"
          fill="#a8222a"
          stroke="#e5c158"
          strokeWidth="1.2"
        />
      </g>
    </svg>
  );
}

/**
 * Modest Warm-White Christmas Lights Strand
 * Delicate draped wire with gentle warm candlelight bulbs (never garish RGB).
 */
export function NativityLightsStrand() {
  if (!NATIVITY_THEME_ENABLED) return null;

  const swags = [0, 240, 480, 720, 960, 1200];
  const bulbs: Array<{ x: number; y: number; cls: string }> = [];

  // Exact points on quadratic Bezier M0,2 Q120,38 240,2 => y(t) = 2 + 72*t*(1-t)
  swags.forEach((startX, swagIdx) => {
    const offsets = [
      { dx: 48, dy: 13.5 },
      { dx: 120, dy: 20 },
      { dx: 192, dy: 13.5 },
    ];
    offsets.forEach((o, i) => {
      const idx = swagIdx * 3 + i;
      bulbs.push({
        x: startX + o.dx,
        y: o.dy,
        cls:
          idx % 3 === 0
            ? "nativity-bulb"
            : idx % 3 === 1
            ? "nativity-bulb-alt"
            : "nativity-bulb-slow",
      });
    });
  });

  return (
    <Box
      sx={{
        width: "100%",
        height: { xs: 44, sm: 54 },
        overflowX: "hidden",
        overflowY: "visible",
        pointerEvents: "none",
        lineHeight: 0,
      }}
      aria-hidden="true"
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1440 54"
        preserveAspectRatio="xMidYMin slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ overflow: "visible" }}
      >
        <defs>
          <radialGradient id="warmBulbGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff9e2" stopOpacity="1" />
            <stop offset="45%" stopColor="#f3cd72" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#b0903d" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Draped dark evergreen wire */}
        <path
          d={swags
            .map((x) => `M${x},2 Q${x + 120},38 ${x + 240},2`)
            .join(" ")}
          stroke="#19382a"
          strokeWidth="2"
          fill="none"
          opacity="0.88"
        />

        {/* Modest warm-white fairy bulbs attached directly to the wire */}
        {bulbs.map((b, i) => (
          <g key={i} className={b.cls}>
            <rect
              x={b.x - 2}
              y={b.y - 1}
              width="4"
              height="4.5"
              rx="1"
              fill="#1d4231"
            />
            <circle cx={b.x} cy={b.y + 8} r="11" fill="url(#warmBulbGlow)" />
            <ellipse cx={b.x} cy={b.y + 7.5} rx="3" ry="4.5" fill="#fff4cf" />
          </g>
        ))}
      </svg>
    </Box>
  );
}

/**
 * Feathery Evergreen Fir Garland draped organically across section boundaries
 * with fine spruce needles oriented along the swag curve, red poinsettias,
 * golden berries, and modest warm-white lights.
 */
export function EvergreenGarlandDivider() {
  if (!NATIVITY_THEME_ENABLED) return null;

  // Fine needle sprigs placed every 12px along the 1440px swag
  const needleSteps = Array.from({ length: 121 }, (_, i) => i * 12);
  const poinsettiaX = [120, 360, 600, 840, 1080, 1320];
  const lightPositions = [
    58, 182, 240, 298, 422, 480, 538, 662, 720, 778, 902, 960, 1018, 1142,
    1200, 1258, 1382,
  ];

  // Natural scalloped swag Y curve & exact tangent slope for 240px repeat period
  const swagY = (x: number) => {
    const phase = ((x % 240) / 240) * Math.PI;
    return 30 + Math.sin(phase) * 18;
  };
  const swagAngleDeg = (x: number) => {
    const phase = ((x % 240) / 240) * Math.PI;
    const dydx = 18 * (Math.PI / 240) * Math.cos(phase);
    return (Math.atan(dydx) * 180) / Math.PI;
  };

  return (
    <Box
      sx={{
        position: "relative",
        zIndex: 5,
        width: "100%",
        height: { xs: 62, sm: 76 },
        my: { xs: "-31px", sm: "-38px" },
        backgroundColor: "transparent",
        overflow: "visible",
        pointerEvents: "none",
        lineHeight: 0,
        filter: "drop-shadow(0 3px 6px rgba(0, 0, 0, 0.42))",
      }}
      aria-hidden="true"
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1440 80"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="garlandBulbGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff9df" stopOpacity="1" />
            <stop offset="45%" stopColor="#f2ca68" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#b0903d" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Layer 1: Deep balsam fir needles fanning along the swag tangent */}
        {needleSteps.map((x, idx) => {
          const y = swagY(x);
          const angle = swagAngleDeg(x);
          const lenJitter = (idx % 3) * 2;
          return (
            <g key={`base-${x}`} transform={`translate(${x}, ${y}) rotate(${angle})`}>
              <line x1="0" y1="0" x2={12 + lenJitter} y2={-13 - lenJitter} stroke="#0d261a" strokeWidth="2.3" strokeLinecap="round" />
              <line x1="0" y1="0" x2={12 + lenJitter} y2={13 + lenJitter} stroke="#0d261a" strokeWidth="2.3" strokeLinecap="round" />
              <line x1="0" y1="0" x2={-10 - lenJitter} y2={-11} stroke="#123222" strokeWidth="2" strokeLinecap="round" />
              <line x1="0" y1="0" x2={-10 - lenJitter} y2={11} stroke="#123222" strokeWidth="2" strokeLinecap="round" />
              <line x1="0" y1="0" x2={16} y2={-5} stroke="#173e2a" strokeWidth="2.1" strokeLinecap="round" />
              <line x1="0" y1="0" x2={16} y2={5} stroke="#173e2a" strokeWidth="2.1" strokeLinecap="round" />
            </g>
          );
        })}

        {/* Layer 2: Lighter feathery spruce needle tips */}
        {needleSteps.map((x, idx) => {
          const y = swagY(x);
          const angle = swagAngleDeg(x);
          const topShift = idx % 2 === 0 ? -9 : -12;
          const botShift = idx % 2 === 0 ? 12 : 9;
          return (
            <g key={`tip-${x}`} transform={`translate(${x}, ${y}) rotate(${angle})`}>
              <line
                x1="0"
                y1="0"
                x2="13"
                y2={topShift}
                stroke={idx % 2 === 0 ? "#21553b" : "#2b6b4b"}
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <line
                x1="0"
                y1="0"
                x2="13"
                y2={botShift}
                stroke={idx % 3 === 0 ? "#2e704f" : "#1e4e36"}
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              {idx % 2 === 0 && (
                <line
                  x1="2"
                  y1="0"
                  x2="15"
                  y2={idx % 4 === 0 ? "-3" : "3"}
                  stroke="#39805b"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                />
              )}
            </g>
          );
        })}

        {/* Modest warm-white fairy lights nestled into the fir needles */}
        {lightPositions.map((x, i) => {
          const y = swagY(x) + (i % 2 === 0 ? -5 : 5);
          const cls =
            i % 3 === 0
              ? "nativity-bulb"
              : i % 3 === 1
              ? "nativity-bulb-alt"
              : "nativity-bulb-slow";
          return (
            <g key={x} className={cls}>
              <circle cx={x} cy={y} r="9" fill="url(#garlandBulbGlow)" />
              <circle cx={x} cy={y} r="2.4" fill="#fff6d6" />
            </g>
          );
        })}

        {/* Red Poinsettias nestled at each garland swag */}
        {poinsettiaX.map((cx, idx) => {
          const cy = swagY(cx);
          return <GarlandPoinsettia key={cx} cx={cx} cy={cy} scale={0.37} rotateOffset={idx * 12} />;
        })}
      </svg>
    </Box>
  );
}

/**
 * Reusable Crimson Poinsettia SVG group for garland accents
 */
function GarlandPoinsettia({
  cx,
  cy,
  scale = 0.36,
  rotateOffset = 0,
}: {
  cx: number;
  cy: number;
  scale?: number;
  rotateOffset?: number;
}) {
  const offset = 70 * scale;
  return (
    <g transform={`translate(${cx - offset}, ${cy - offset}) scale(${scale})`}>
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <path
          key={`o-${a}`}
          d="M70 70 C59 50, 60 28, 70 12 C80 28, 81 50, 70 70 Z"
          fill="#6e1116"
          stroke="#47090d"
          strokeWidth="1.2"
          transform={`rotate(${a + rotateOffset} 70 70)`}
        />
      ))}
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <path
          key={`m-${a}`}
          d="M70 70 C61 52, 62 34, 70 20 C78 34, 79 52, 70 70 Z"
          fill="#9e1b23"
          stroke="#630f14"
          strokeWidth="1"
          transform={`rotate(${a + 28 + rotateOffset} 70 70)`}
        />
      ))}
      {[0, 72, 144, 216, 288].map((a) => (
        <path
          key={`i-${a}`}
          d="M70 70 C64 58, 65 44, 70 35 C75 44, 76 58, 70 70 Z"
          fill="#c2252f"
          transform={`rotate(${a + 14} 70 70)`}
        />
      ))}
      <circle cx="70" cy="65" r="3.5" fill="#f5d57a" />
      <circle cx="75" cy="70" r="3.4" fill="#e5bc4f" />
      <circle cx="70" cy="75" r="3.5" fill="#f5d57a" />
      <circle cx="65" cy="70" r="3.4" fill="#e5bc4f" />
      <circle cx="70" cy="70" r="3" fill="#fff5cf" />
    </g>
  );
}

/**
 * Straight horizontal or vertical feathery pine garland strip for framing rectangular borders
 */
function StraightGarlandStrip({
  orientation,
}: {
  orientation: "horizontal" | "vertical";
}) {
  const isHoriz = orientation === "horizontal";
  const length = isHoriz ? 1000 : 760;
  const steps = Array.from({ length: Math.floor(length / 11) + 1 }, (_, i) => i * 11);
  const lights = Array.from(
    { length: Math.floor(length / 95) },
    (_, i) => (i + 0.5) * 95
  );

  return (
    <svg
      width="100%"
      height="100%"
      viewBox={isHoriz ? `0 0 ${length} 34` : `0 0 34 ${length}`}
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block" }}
    >
      <defs>
        <radialGradient id={`frameGlow-${orientation}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff9df" stopOpacity="1" />
          <stop offset="45%" stopColor="#f2ca68" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#b0903d" stopOpacity="0" />
        </radialGradient>
      </defs>

      {steps.map((pos, idx) => {
        const j = (idx % 3) * 1.5;
        const transform = isHoriz
          ? `translate(${pos}, 17)`
          : `translate(17, ${pos}) rotate(90)`;
        return (
          <g key={pos} transform={transform}>
            <line x1="0" y1="0" x2={10 + j} y2={-11 - j} stroke="#0d261a" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="0" y1="0" x2={10 + j} y2={11 + j} stroke="#0d261a" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="0" y1="0" x2={-9} y2={-9} stroke="#143826" strokeWidth="1.9" strokeLinecap="round" />
            <line x1="0" y1="0" x2={-9} y2={9} stroke="#143826" strokeWidth="1.9" strokeLinecap="round" />
            <line
              x1="0"
              y1="0"
              x2="12"
              y2={idx % 2 === 0 ? -7 : -10}
              stroke={idx % 2 === 0 ? "#21553b" : "#2b6b4b"}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <line
              x1="0"
              y1="0"
              x2="12"
              y2={idx % 2 === 0 ? 10 : 7}
              stroke={idx % 3 === 0 ? "#2e704f" : "#1e4e36"}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            {idx % 2 === 0 && (
              <line
                x1="2"
                y1="0"
                x2="13"
                y2={idx % 4 === 0 ? -2.5 : 2.5}
                stroke="#39805b"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            )}
          </g>
        );
      })}

      {lights.map((pos, i) => {
        const cx = isHoriz ? pos : 17 + (i % 2 === 0 ? -4 : 4);
        const cy = isHoriz ? 17 + (i % 2 === 0 ? -4 : 4) : pos;
        const cls =
          i % 3 === 0
            ? "nativity-bulb"
            : i % 3 === 1
            ? "nativity-bulb-alt"
            : "nativity-bulb-slow";
        return (
          <g key={pos} className={cls}>
            <circle cx={cx} cy={cy} r="7.5" fill={`url(#frameGlow-${orientation})`} />
            <circle cx={cx} cy={cy} r="2.2" fill="#fff6d6" />
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Evergreen Pine Garland Border Frame wrapping a rectangular element (e.g. Calendar)
 * with feathery pine needles, modest warm-white lights, and corner red poinsettias.
 */
export function EvergreenGarlandFrame({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!NATIVITY_THEME_ENABLED) {
    return <>{children}</>;
  }

  const cornerPos = [
    { top: -22, left: -22 },
    { top: -22, right: -22 },
    { bottom: -22, left: -22 },
    { bottom: -22, right: -22 },
  ];

  return (
    <Box sx={{ position: "relative", width: "100%" }}>
      {children}

      {/* Top garland edge (hidden on mobile) */}
      <Box
        sx={{
          display: { xs: "none", sm: "block" },
          position: "absolute",
          top: -15,
          left: -6,
          right: -6,
          height: 30,
          pointerEvents: "none",
          zIndex: 4,
          filter: "drop-shadow(0 2px 5px rgba(0,0,0,0.45))",
        }}
        aria-hidden="true"
      >
        <StraightGarlandStrip orientation="horizontal" />
      </Box>

      {/* Bottom garland edge (hidden on mobile) */}
      <Box
        sx={{
          display: { xs: "none", sm: "block" },
          position: "absolute",
          bottom: -15,
          left: -6,
          right: -6,
          height: 30,
          pointerEvents: "none",
          zIndex: 4,
          filter: "drop-shadow(0 2px 5px rgba(0,0,0,0.45))",
        }}
        aria-hidden="true"
      >
        <StraightGarlandStrip orientation="horizontal" />
      </Box>

      {/* Left garland edge (hidden on mobile) */}
      <Box
        sx={{
          display: { xs: "none", sm: "block" },
          position: "absolute",
          top: -6,
          bottom: -6,
          left: -15,
          width: 30,
          pointerEvents: "none",
          zIndex: 4,
          filter: "drop-shadow(0 2px 5px rgba(0,0,0,0.45))",
        }}
        aria-hidden="true"
      >
        <StraightGarlandStrip orientation="vertical" />
      </Box>

      {/* Right garland edge (hidden on mobile) */}
      <Box
        sx={{
          display: { xs: "none", sm: "block" },
          position: "absolute",
          top: -6,
          bottom: -6,
          right: -15,
          width: 30,
          pointerEvents: "none",
          zIndex: 4,
          filter: "drop-shadow(0 2px 5px rgba(0,0,0,0.45))",
        }}
        aria-hidden="true"
      >
        <StraightGarlandStrip orientation="vertical" />
      </Box>

      {/* 4 Corner Crimson Poinsettias (hidden on mobile) */}
      {cornerPos.map((pos, idx) => (
        <Box
          key={idx}
          sx={{
            display: { xs: "none", sm: "block" },
            position: "absolute",
            ...pos,
            width: 46,
            height: 46,
            pointerEvents: "none",
            zIndex: 5,
            filter: "drop-shadow(0 2px 5px rgba(0,0,0,0.5))",
          }}
          aria-hidden="true"
        >
          <svg width="46" height="46" viewBox="0 0 46 46" fill="none">
            <GarlandPoinsettia cx={23} cy={23} scale={0.34} rotateOffset={idx * 18} />
          </svg>
        </Box>
      ))}
    </Box>
  );
}

/**
 * Gentle snowfall confined strictly to the Hero section
 * Negative delays pre-populate flakes across the viewport immediately on load.
 */
export function HeroSnowfall() {
  if (!NATIVITY_THEME_ENABLED) return null;

  const flakes = [
    { left: "3%", size: 5, duration: "14s", delay: "-2s" },
    { left: "7%", size: 4, duration: "19s", delay: "-11s" },
    { left: "11%", size: 6.5, duration: "15s", delay: "-5s" },
    { left: "15%", size: 4.5, duration: "21s", delay: "-14s" },
    { left: "19%", size: 5.5, duration: "13s", delay: "-1s" },
    { left: "23%", size: 7, duration: "17s", delay: "-9s" },
    { left: "27%", size: 4, duration: "20s", delay: "-16s" },
    { left: "31%", size: 6, duration: "14s", delay: "-6s" },
    { left: "35%", size: 4.5, duration: "18s", delay: "-3s" },
    { left: "39%", size: 5.5, duration: "16s", delay: "-12s" },
    { left: "43%", size: 7, duration: "13s", delay: "-8s" },
    { left: "47%", size: 4, duration: "22s", delay: "-15s" },
    { left: "51%", size: 5.5, duration: "15s", delay: "-4s" },
    { left: "55%", size: 6.5, duration: "17s", delay: "-10s" },
    { left: "59%", size: 4.5, duration: "19s", delay: "-1s" },
    { left: "63%", size: 5, duration: "14s", delay: "-13s" },
    { left: "67%", size: 7, duration: "16s", delay: "-7s" },
    { left: "71%", size: 4, duration: "20s", delay: "-2s" },
    { left: "75%", size: 6, duration: "15s", delay: "-11s" },
    { left: "79%", size: 4.5, duration: "18s", delay: "-5s" },
    { left: "83%", size: 5.5, duration: "13s", delay: "-9s" },
    { left: "87%", size: 6.5, duration: "17s", delay: "-14s" },
    { left: "91%", size: 4.5, duration: "21s", delay: "-3s" },
    { left: "95%", size: 5.5, duration: "15s", delay: "-8s" },
    { left: "13%", size: 3.5, duration: "23s", delay: "-18s" },
    { left: "33%", size: 3.5, duration: "22s", delay: "-7s" },
    { left: "61%", size: 3.5, duration: "24s", delay: "-16s" },
    { left: "85%", size: 3.5, duration: "21s", delay: "-12s" },
  ];

  return (
    <Box
      sx={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 0,
      }}
      aria-hidden="true"
    >
      {flakes.map((f, idx) => (
        <span
          key={idx}
          className="nativity-snowflake"
          style={{
            left: f.left,
            width: f.size,
            height: f.size,
            animationDuration: f.duration,
            animationDelay: f.delay,
          }}
        />
      ))}
    </Box>
  );
}
