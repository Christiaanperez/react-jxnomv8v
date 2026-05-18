import React from "react";
import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useInView, useMotionValue, useSpring } from "framer-motion";

// ══════════════════════════════════════════════════════════════════
//  DESIGN TOKENS
// ══════════════════════════════════════════════════════════════════
const T = {
  navy:    "#08091a",
  midnight:"#0b0f20",
  deep:    "#0e1628",
  teal:    "#0d2233",
  gold:    "#c9a84c",
  goldL:   "#e2c97e",
  goldD:   "#9a7530",
  copper:  "#b87333",
  sand:    "#d4b896",
  cream:   "#f5ede0",
  muted:   "rgba(212,184,150,0.65)",
  border:  "rgba(201,168,76,0.18)",
  borderH: "rgba(201,168,76,0.38)",
};

const FONTS = {
  display: "'Cormorant Garamond', 'Georgia', serif",
  body:    "'Crimson Pro', 'Georgia', serif",
  label:   "serif",
};

// ══════════════════════════════════════════════════════════════════
//  GLOBAL STYLES (injected once)
// ══════════════════════════════════════════════════════════════════
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,600;1,700&family=Crimson+Pro:ital,wght@0,300;0,400;0,600;1,300;1,400&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; background: ${T.navy}; overflow-x: hidden; }
  body { background: ${T.navy}; overflow-x: hidden; -webkit-font-smoothing: antialiased; }
  ::selection { background: rgba(201,168,76,0.25); color: ${T.cream}; }
  ::-webkit-scrollbar { width: 2px; }
  ::-webkit-scrollbar-track { background: ${T.navy}; }
  ::-webkit-scrollbar-thumb { background: ${T.goldD}; border-radius: 2px; }
  input, textarea, select {
    -webkit-tap-highlight-color: transparent;
    caret-color: ${T.gold};
    color-scheme: dark;
  }
  input::placeholder, textarea::placeholder { color: rgba(212,184,150,0.22); }
  button { -webkit-tap-highlight-color: transparent; }

  @keyframes candleFlicker {
    0%,100% { opacity:.25; transform:scale(1); }
    33%      { opacity:.7;  transform:scale(1.3); }
    66%      { opacity:.4;  transform:scale(0.9); }
  }
  @keyframes smokeRise {
    0%   { opacity:0; transform:translateY(0) scaleX(1); }
    50%  { opacity:.15; }
    100% { opacity:0; transform:translateY(-40px) scaleX(1.6); }
  }
  @keyframes patternDrift {
    0%   { transform:translateY(0); }
    100% { transform:translateY(-60px); }
  }
  @keyframes goldPulse {
    0%,100% { box-shadow: 0 0 20px rgba(201,168,76,0.15); }
    50%     { box-shadow: 0 0 40px rgba(201,168,76,0.3); }
  }
`;

// ══════════════════════════════════════════════════════════════════
//  ATOMIC COMPONENTS
// ══════════════════════════════════════════════════════════════════

// ── Geometric Arabic-inspired logo ──────────────────────────────
function LogoPuerta({ scale = 1, className }) {
  const g = T.gold;
  const W = 220 * scale, H = 90 * scale;
  return (
    <svg width={W} height={H} viewBox="0 0 220 90" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* outer arch */}
      <path d="M110 6 C76 6 50 26 50 54 L50 72 L170 72 L170 54 C170 26 144 6 110 6 Z"
        stroke={g} strokeWidth="1" fill="none" opacity=".6"/>
      {/* inner arch */}
      <path d="M110 14 C80 14 58 30 58 54 L58 68 L162 68 L162 54 C162 30 140 14 110 14 Z"
        stroke={g} strokeWidth=".45" fill="none" opacity=".3"/>
      {/* keystone top */}
      <polygon points="110,2 116,12 104,12" fill={g} opacity=".9"/>
      {/* side minarets */}
      <rect x="46" y="54" width="6" height="20" rx="1" fill="none" stroke={g} strokeWidth=".7" opacity=".45"/>
      <polygon points="49,50 52,54 46,54" fill={g} opacity=".45"/>
      <rect x="168" y="54" width="6" height="20" rx="1" fill="none" stroke={g} strokeWidth=".7" opacity=".45"/>
      <polygon points="171,50 174,54 168,54" fill={g} opacity=".45"/>
      {/* decorative side dots */}
      <circle cx="38" cy="62" r="2" fill={g} opacity=".35"/>
      <circle cx="182" cy="62" r="2" fill={g} opacity=".35"/>
      <line x1="40" y1="62" x2="46" y2="62" stroke={g} strokeWidth=".5" opacity=".3"/>
      <line x1="174" y1="62" x2="180" y2="62" stroke={g} strokeWidth=".5" opacity=".3"/>
      {/* Arabic calligraphy-style top text */}
      <text x="110" y="44" textAnchor="middle"
        fontFamily="'Cormorant Garamond', serif" fontSize="10.5" fill={g}
        fontWeight="500" letterSpacing="3.5">PUERTA DEL</text>
      {/* Large display name */}
      <text x="110" y="62" textAnchor="middle"
        fontFamily="'Cormorant Garamond', serif" fontSize="19" fill={g}
        fontWeight="600" letterSpacing="2.5">EDÉN</text>
      {/* bottom baseline */}
      <line x1="58" y1="74" x2="162" y2="74" stroke={g} strokeWidth=".8" opacity=".5"/>
      <line x1="70" y1="77" x2="150" y2="77" stroke={g} strokeWidth=".35" opacity=".25"/>
    </svg>
  );
}

// ── Ornamental divider ───────────────────────────────────────────
function OrnaDivider({ width = 200, opacity = .5 }) {
  const g = T.gold;
  return (
    <svg width={width} height="28" viewBox={`0 0 ${width} 28`} fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity }}>
      <line x1="0" y1="14" x2={width * .34} y2="14" stroke={g} strokeWidth=".7"/>
      <path d={`M${width*.37} 14 L${width*.42} 6 L${width*.47} 14 L${width*.5} 4 L${width*.53} 14 L${width*.58} 6 L${width*.63} 14`}
        stroke={g} strokeWidth=".9" fill="none" strokeLinejoin="round"/>
      <circle cx={width*.5} cy="14" r="3.5" stroke={g} strokeWidth=".8" fill="none"/>
      <line x1={width*.66} y1="14" x2={width} y2="14" stroke={g} strokeWidth=".7"/>
      <circle cx="0" cy="14" r="2" fill={g}/>
      <circle cx={width} cy="14" r="2" fill={g}/>
    </svg>
  );
}

// ── Section label ────────────────────────────────────────────────
function SectionLabel({ children }) {
  return (
    <p style={{
      fontFamily: FONTS.label, fontSize: 10, letterSpacing: "0.35em",
      color: T.gold, textTransform: "uppercase", marginBottom: 14,
      opacity: .85
    }}>{children}</p>
  );
}

// ── Display heading ──────────────────────────────────────────────
function DisplayH({ children, style = {} }) {
  return (
    <h2 style={{
      fontFamily: FONTS.display,
      fontSize: "clamp(30px, 8.5vw, 44px)",
      fontWeight: 300, color: T.cream,
      letterSpacing: ".02em", lineHeight: 1.18,
      ...style
    }}>{children}</h2>
  );
}

// ── Animated section wrapper ─────────────────────────────────────
function FadeUp({ children, delay = 0, style = {} }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: .85, delay, ease: [.22,1,.36,1] }}
      style={style}
    >
      {children}
    </motion.div>
  );
}

// ── Gold border card ─────────────────────────────────────────────
function GoldCard({ children, style = {}, hover = true }) {
  return (
    <motion.div
      whileHover={hover ? { borderColor: T.borderH } : {}}
      style={{
        border: `1px solid ${T.border}`,
        borderRadius: 3,
        background: "rgba(201,168,76,0.04)",
        position: "relative",
        overflow: "hidden",
        transition: "border-color .3s",
        ...style
      }}>
      {/* top shimmer line */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 2,
        background: `linear-gradient(to right, transparent, ${T.gold}, transparent)`,
        opacity: .6
      }}/>
      {children}
    </motion.div>
  );
}

// ── Candle particle ──────────────────────────────────────────────
function CandleParticle({ x, y, delay, duration }) {
  return (
    <div style={{
      position: "absolute", left: `${x}%`, top: `${y}%`,
      pointerEvents: "none"
    }}>
      {/* flame */}
      <div style={{
        width: 3, height: 3, borderRadius: "50%",
        background: T.gold,
        boxShadow: `0 0 8px 4px rgba(201,168,76,.35)`,
        animation: `candleFlicker ${duration}s ${delay}s infinite`
      }}/>
      {/* smoke */}
      <div style={{
        position: "absolute", left: 0, top: -6,
        width: 2, height: 12, borderRadius: 2,
        background: "rgba(201,168,76,.08)",
        animation: `smokeRise ${duration * 1.4}s ${delay}s infinite`
      }}/>
    </div>
  );
}

// ── Background texture ───────────────────────────────────────────
function GeometricBg({ opacity = .025, animate = false }) {
  const pat = `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23c9a84c' stroke-width='0.6'%3E%3Cpath d='M40 4 L76 40 L40 76 L4 40 Z'/%3E%3Cpath d='M40 16 L64 40 L40 64 L16 40 Z'/%3E%3Ccircle cx='40' cy='40' r='10'/%3E%3C/g%3E%3C/svg%3E")`;
  return (
    <div style={{
      position: "absolute", inset: 0,
      backgroundImage: pat, backgroundSize: "80px 80px",
      opacity,
      animation: animate ? "patternDrift 20s linear infinite" : "none",
      pointerEvents: "none"
    }}/>
  );
}

// ══════════════════════════════════════════════════════════════════
//  NAVIGATION
// ══════════════════════════════════════════════════════════════════
function Nav({ onNav }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = [
    { label: "Carta",    id: "carta"    },
    { label: "Nosotros", id: "nosotros" },
    { label: "Reservas", id: "reservas" },
  ];

  const go = (id) => { onNav(id); setOpen(false); };

  return (
    <>
      {/* Navbar */}
      <motion.nav
        animate={{ backgroundColor: scrolled ? "rgba(8,9,26,0.94)" : "rgba(8,9,26,0)", backdropFilter: scrolled ? "blur(16px)" : "blur(0px)" }}
        transition={{ duration: .4 }}
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
          padding: "18px 22px",
          borderBottom: scrolled ? `1px solid ${T.border}` : "1px solid transparent",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          transition: "border-color .4s"
        }}>
        <button onClick={() => go("hero")} style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
          <LogoPuerta scale={.52}/>
        </button>

        {/* Hamburger */}
        <button onClick={() => setOpen(o => !o)}
          style={{ background: "none", border: "none", cursor: "pointer", padding: 10, display: "flex", flexDirection: "column", gap: 5, position: "relative", zIndex: 201 }}>
          {[0,1,2].map(i => (
            <motion.span key={i}
              animate={open
                ? i === 1 ? { opacity: 0, scaleX: 0 }
                  : i === 0 ? { rotate: 45,  y: 9 }
                  :           { rotate: -45, y: -9 }
                : { rotate: 0, y: 0, opacity: 1, scaleX: 1 }}
              transition={{ duration: .28, ease: [.22,1,.36,1] }}
              style={{
                display: "block",
                width: i === 1 ? 18 : 24, height: 1.5,
                background: T.gold, borderRadius: 2,
                transformOrigin: "center"
              }}
            />
          ))}
        </button>
      </motion.nav>

      {/* Full-screen menu overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: .35 }}
            style={{
              position: "fixed", inset: 0, zIndex: 199,
              background: "rgba(6,7,18,.97)",
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center", gap: 0
            }}>
            <GeometricBg opacity={.03} animate/>
            {links.map((l, i) => (
              <motion.div key={l.id}
                initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: .45, delay: i * .07, ease: [.22,1,.36,1] }}>
                <button onClick={() => go(l.id)}
                  style={{
                    display: "block", background: "none", border: "none", cursor: "pointer",
                    fontFamily: FONTS.display, fontSize: "clamp(40px,10vw,64px)",
                    fontWeight: 300, color: T.cream,
                    letterSpacing: "0.08em", textTransform: "uppercase",
                    padding: "12px 32px", lineHeight: 1,
                    position: "relative"
                  }}>
                  <motion.span
                    whileHover={{ color: T.gold, x: 6 }}
                    transition={{ duration: .2 }}
                    style={{ display: "block" }}>
                    {l.label}
                  </motion.span>
                </button>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .35 }}
              style={{ marginTop: 48 }}>
              <OrnaDivider width={180} opacity={.35}/>
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .45 }}
              style={{
                marginTop: 20, fontFamily: FONTS.label, fontSize: 10,
                letterSpacing: ".25em", color: "rgba(212,184,150,.35)",
                textTransform: "uppercase"
              }}>
              Cádiz · Restaurante Árabe
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ══════════════════════════════════════════════════════════════════
//  HERO
// ══════════════════════════════════════════════════════════════════
function Hero({ onReservar }) {
  const candles = [
    {x:8,  y:22, d:2.1, dur:2.3},
    {x:91, y:18, d:1.8, dur:2.7},
    {x:15, y:75, d:2.4, dur:2.0},
    {x:85, y:72, d:1.9, dur:3.1},
    {x:48, y:12, d:2.2, dur:2.5},
    {x:52, y:88, d:1.7, dur:2.8},
    {x:25, y:50, d:2.6, dur:1.9},
    {x:75, y:45, d:2.0, dur:2.4},
    {x:35, y:30, d:1.8, dur:3.0},
    {x:65, y:65, d:2.3, dur:2.2},
  ];

  return (
    <section id="hero" style={{
      minHeight: "100svh", position: "relative",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      overflow: "hidden",
      background: `radial-gradient(ellipse 110% 70% at 50% 20%, #1a1408 0%, #0b0f20 45%, #08091a 100%)`
    }}>
      {/* layered ambient glow */}
      <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse 70% 50% at 50% 35%, rgba(201,168,76,.11) 0%, transparent 70%)", pointerEvents:"none"}}/>
      <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse 40% 60% at 20% 80%, rgba(184,115,51,.07) 0%, transparent 60%)", pointerEvents:"none"}}/>
      <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse 40% 60% at 80% 20%, rgba(13,34,51,.5) 0%, transparent 60%)", pointerEvents:"none"}}/>

      {/* geometric pattern */}
      <GeometricBg opacity={.03}/>

      {/* candles */}
      {candles.map((c,i) => <CandleParticle key={i} x={c.x} y={c.y} delay={c.d} duration={c.dur}/>)}

      {/* vignette */}
      <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse 100% 100% at 50% 50%, transparent 50%, rgba(8,9,26,.7) 100%)", pointerEvents:"none"}}/>

      {/* content */}
      <div style={{ position:"relative", zIndex:2, textAlign:"center", padding:"0 28px", maxWidth:500, width:"100%" }}>
        <motion.div
          initial={{ opacity:0, scale:.9 }} animate={{ opacity:1, scale:1 }}
          transition={{ duration:1.1, ease:[.22,1,.36,1] }}
          style={{ display:"flex", justifyContent:"center", marginBottom:28 }}>
          <LogoPuerta scale={.75}/>
        </motion.div>

        <motion.div
          initial={{ opacity:0, scaleX:.6 }} animate={{ opacity:1, scaleX:1 }}
          transition={{ duration:.9, delay:.4, ease:[.22,1,.36,1] }}
          style={{ display:"flex", justifyContent:"center", marginBottom:32 }}>
          <OrnaDivider width={220} opacity={.55}/>
        </motion.div>

        <motion.h1
          initial={{ opacity:0, y:24 }} animate={{ opacity:1, y:0 }}
          transition={{ duration:1, delay:.6, ease:[.22,1,.36,1] }}
          style={{
            fontFamily: FONTS.display,
            fontSize: "clamp(28px,7.5vw,42px)",
            fontWeight: 300, color: T.cream,
            letterSpacing: ".03em", lineHeight: 1.22,
            margin: "0 0 18px"
          }}>
          Sabores de Oriente.<br/>
          <em style={{ fontStyle:"italic", color:T.gold, fontWeight:400 }}>Alma mediterránea.</em>
        </motion.h1>

        <motion.p
          initial={{ opacity:0 }} animate={{ opacity:1 }}
          transition={{ duration:1, delay:.85 }}
          style={{
            fontFamily: FONTS.body, fontSize:16,
            color:"rgba(212,184,150,.62)", letterSpacing:".06em",
            lineHeight: 1.75, marginBottom:44
          }}>
          Una experiencia cálida, elegante y diferente en Cádiz.
        </motion.p>

        <motion.div
          initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }}
          transition={{ duration:.8, delay:1.05 }}>
          <motion.button onClick={onReservar}
            whileHover={{ scale:1.04, boxShadow:"0 0 50px rgba(201,168,76,.35)" }}
            whileTap={{ scale:.96 }}
            style={{
              background: `linear-gradient(135deg, ${T.gold} 0%, ${T.copper} 100%)`,
              border: "none", borderRadius: 2, cursor: "pointer",
              padding: "17px 52px",
              fontFamily: FONTS.display, fontSize: 13, fontWeight: 600,
              color: T.navy, letterSpacing: ".22em", textTransform: "uppercase",
              boxShadow: `0 0 30px rgba(201,168,76,.2), 0 8px 24px rgba(0,0,0,.4)`,
              transition: "box-shadow .4s"
            }}>
            Reservar Mesa
          </motion.button>
        </motion.div>

        {/* Arabic text accent */}
        <motion.p
          initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:1.3 }}
          style={{
            marginTop:32, fontFamily:"serif", fontSize:22,
            color:`rgba(201,168,76,.25)`, letterSpacing:".1em"
          }}>
          حلال · بسم الله
        </motion.p>
      </div>

      {/* scroll indicator */}
      <motion.div
        animate={{ y:[0,10,0] }} transition={{ duration:2.2, repeat:Infinity, ease:"easeInOut" }}
        style={{ position:"absolute", bottom:36, left:"50%", transform:"translateX(-50%)", zIndex:2, opacity:.5 }}>
        <svg width="22" height="32" viewBox="0 0 22 32" fill="none">
          <rect x="1" y="1" width="20" height="30" rx="10" stroke={T.gold} strokeWidth="1"/>
          <motion.circle
            animate={{ cy:[10,20,10] }} transition={{ duration:2.2, repeat:Infinity }}
            cx="11" cy="10" r="3" fill={T.gold}/>
        </svg>
      </motion.div>
    </section>
  );
}

// ══════════════════════════════════════════════════════════════════
//  NOSOTROS
// ══════════════════════════════════════════════════════════════════
function Nosotros() {
  const pillars = [
    { icon:"◈", ar:"الضيافة",     es:"Hospitalidad",       desc:"Desde el primer instante, te recibimos con la calidez y generosidad de la tradición árabe. Tu comodidad es nuestra misión." },
    { icon:"◈", ar:"التوابل",     es:"Especias auténticas", desc:"Seleccionamos especias y ingredientes del Mediterráneo y Oriente Medio. Cada plato nace de una receta con historia." },
    { icon:"◈", ar:"التقليد",     es:"Tradición viva",      desc:"Recetas transmitidas de generación en generación, elaboradas con técnica artesanal y un toque contemporáneo." },
    { icon:"◈", ar:"الأجواء",    es:"Ambiente único",      desc:"Un espacio íntimo, de luz cálida y música ambiental. Un riad de lujo en el corazón de Cádiz." },
  ];

  return (
    <section id="nosotros" style={{
      background: `linear-gradient(180deg, ${T.navy} 0%, #0c1420 60%, #0e1a14 100%)`,
      padding: "100px 0 90px", position:"relative", overflow:"hidden"
    }}>
      <GeometricBg opacity={.018}/>

      <div style={{ padding:"0 24px", maxWidth:540, margin:"0 auto", position:"relative", zIndex:1 }}>
        {/* header */}
        <FadeUp style={{ textAlign:"center", marginBottom:52 }}>
          <SectionLabel>Nuestra historia</SectionLabel>
          <DisplayH>
            Bienvenido a<br/>
            <em style={{ fontStyle:"italic", color:T.gold }}>Puerta del Edén</em>
          </DisplayH>
          <div style={{ display:"flex", justifyContent:"center", margin:"22px 0" }}>
            <OrnaDivider width={200} opacity={.45}/>
          </div>
          <p style={{ fontFamily:FONTS.body, fontSize:17, color:T.muted, lineHeight:1.82 }}>
            En el corazón de Cádiz, donde la brisa atlántica se funde con los aromas de Oriente, encontrarás un refugio de sabor, hospitalidad y elegancia árabe contemporánea.
          </p>
        </FadeUp>

        {/* pillars */}
        {pillars.map((p, i) => (
          <FadeUp key={i} delay={i * .08}>
            <GoldCard style={{ padding:"26px 24px 24px", marginBottom:14 }}>
              {/* left accent */}
              <div style={{
                position:"absolute", left:0, top:0, bottom:0, width:2,
                background:`linear-gradient(to bottom, ${T.gold}, rgba(201,168,76,0))`
              }}/>
              <div style={{ display:"flex", alignItems:"baseline", gap:12, marginBottom:10 }}>
                <span style={{ fontFamily:"serif", fontSize:20, color:T.gold, opacity:.7 }}>{p.icon}</span>
                <span style={{ fontFamily:FONTS.label, fontSize:10, letterSpacing:".25em", color:`rgba(201,168,76,.7)`, textTransform:"uppercase" }}>{p.es}</span>
                <span style={{ marginLeft:"auto", fontFamily:"serif", fontSize:14, color:`rgba(201,168,76,.25)`, letterSpacing:".05em" }}>{p.ar}</span>
              </div>
              <p style={{ fontFamily:FONTS.body, fontSize:16, color:T.muted, lineHeight:1.76, margin:0 }}>{p.desc}</p>
            </GoldCard>
          </FadeUp>
        ))}

        {/* pull quote */}
        <FadeUp delay={.3}>
          <div style={{
            marginTop:52, padding:"36px 28px",
            borderTop:`1px solid ${T.border}`,
            borderBottom:`1px solid ${T.border}`,
            textAlign:"center", position:"relative"
          }}>
            {/* quote marks */}
            <span style={{ position:"absolute", top:-18, left:"50%", transform:"translateX(-50%)", fontFamily:"Georgia", fontSize:80, color:`rgba(201,168,76,.08)`, lineHeight:1, userSelect:"none" }}>"</span>
            <p style={{
              fontFamily:FONTS.display, fontStyle:"italic",
              fontSize:"clamp(18px,5vw,24px)", color:T.gold,
              lineHeight:1.55, position:"relative", zIndex:1
            }}>
              "Les garantizamos que nuestra comida es casera y fresca. Les deseamos un buen viaje al Medio Oriente con todos sus sabores y aromas."
            </p>
            <p style={{ marginTop:18, fontFamily:FONTS.label, fontSize:10, letterSpacing:".25em", color:`rgba(212,184,150,.35)`, textTransform:"uppercase" }}>
              — Equipo Puerta del Edén
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

// ══════════════════════════════════════════════════════════════════
//  CARTA (Menu images)
// ══════════════════════════════════════════════════════════════════
function Carta() {
  const [expanded, setExpanded] = useState(null);
  const [imgLoaded, setImgLoaded] = useState({});

  const menus = [
    {
      id: 0,
      src: "/mnt/user-data/uploads/IMG_0364.PNG",
      title: "Especialidades de la Casa",
      subtitle: "Entrantes · Ensaladas · Sopas · Platos principales · BBQ",
      ar: "قائمة الطعام",
      note: "Platos fríos, calientes y especialidades orientales"
    },
    {
      id: 1,
      src: "/mnt/user-data/uploads/IMG_0366.PNG",
      title: "Carta Completa",
      subtitle: "Platos del Golfo · Marroquíes · Orientales · Niños · Postres",
      ar: "الكارتا",
      note: "Bebidas, extras y menú infantil"
    },
  ];

  return (
    <section id="carta" style={{
      background:`linear-gradient(180deg, #0a0c18 0%, ${T.navy} 100%)`,
      padding:"100px 0 90px", position:"relative", overflow:"hidden"
    }}>
      <GeometricBg opacity={.02}/>

      {/* ambient top glow */}
      <div style={{ position:"absolute", top:0, left:"50%", transform:"translateX(-50%)", width:"60%", height:1, background:`linear-gradient(to right, transparent, ${T.gold}, transparent)`, opacity:.4 }}/>

      <div style={{ padding:"0 24px", maxWidth:540, margin:"0 auto", position:"relative", zIndex:1 }}>
        {/* header */}
        <FadeUp style={{ textAlign:"center", marginBottom:52 }}>
          <SectionLabel>Nuestra propuesta gastronómica</SectionLabel>
          <DisplayH>La Carta</DisplayH>
          <div style={{ display:"flex", justifyContent:"center", margin:"20px 0" }}>
            <OrnaDivider width={200} opacity={.45}/>
          </div>
          <p style={{ fontFamily:FONTS.body, fontSize:16, color:T.muted, lineHeight:1.78 }}>
            Cocina árabe auténtica. Elaborada con amor, especias frescas e ingredientes de primera calidad. Halal certificado.
          </p>
        </FadeUp>

        {/* menu cards */}
        <div style={{ display:"flex", flexDirection:"column", gap:18 }}>
          {menus.map((m, i) => (
            <FadeUp key={m.id} delay={i * .12}>
              <div style={{ borderRadius:4, overflow:"hidden", border:`1px solid ${T.border}` }}>
                {/* card top bar */}
                <div style={{
                  padding:"20px 22px",
                  background:`linear-gradient(135deg, rgba(201,168,76,.06) 0%, rgba(184,115,51,.03) 100%)`,
                  borderBottom: expanded === m.id ? `1px solid ${T.border}` : "1px solid transparent",
                  display:"flex", alignItems:"center", justifyContent:"space-between", gap:12
                }}>
                  <div style={{ flex:1 }}>
                    <div style={{ display:"flex", alignItems:"baseline", gap:10, marginBottom:5 }}>
                      <p style={{ fontFamily:FONTS.display, fontSize:19, color:T.cream, fontWeight:600, margin:0 }}>{m.title}</p>
                      <span style={{ fontFamily:"serif", fontSize:13, color:`rgba(201,168,76,.3)` }}>{m.ar}</span>
                    </div>
                    <p style={{ fontFamily:FONTS.label, fontSize:10, color:`rgba(201,168,76,.6)`, letterSpacing:".08em", margin:0 }}>{m.subtitle}</p>
                  </div>
                  <motion.button
                    onClick={() => setExpanded(expanded === m.id ? null : m.id)}
                    whileHover={{ backgroundColor:"rgba(201,168,76,.15)" }}
                    whileTap={{ scale:.95 }}
                    style={{
                      flexShrink:0,
                      background: expanded === m.id ? "rgba(201,168,76,.12)" : "none",
                      border:`1px solid ${T.border}`,
                      borderRadius:2, cursor:"pointer",
                      padding:"9px 16px",
                      fontFamily:FONTS.label, fontSize:10, letterSpacing:".15em",
                      color:T.gold, textTransform:"uppercase",
                      transition:"background .25s"
                    }}>
                    {expanded === m.id ? "Cerrar" : "Ver carta"}
                  </motion.button>
                </div>

                {/* expandable image */}
                <AnimatePresence initial={false}>
                  {expanded === m.id && (
                    <motion.div
                      key="img"
                      initial={{ height:0, opacity:0 }}
                      animate={{ height:"auto", opacity:1 }}
                      exit={{ height:0, opacity:0 }}
                      transition={{ duration:.45, ease:[.22,1,.36,1] }}
                      style={{ overflow:"hidden", background:"#060810" }}>
                      <div style={{ padding:"14px 14px 10px" }}>
                        {!imgLoaded[m.id] && (
                          <div style={{ height:200, display:"flex", alignItems:"center", justifyContent:"center" }}>
                            <motion.div animate={{ rotate:360 }} transition={{ duration:1.5, repeat:Infinity, ease:"linear" }}
                              style={{ width:24, height:24, border:`2px solid rgba(201,168,76,.2)`, borderTopColor:T.gold, borderRadius:"50%" }}/>
                          </div>
                        )}
                        <img
                          src={m.src} alt={m.title}
                          onLoad={() => setImgLoaded(s => ({...s, [m.id]:true}))}
                          style={{
                            width:"100%", display:"block", borderRadius:2,
                            boxShadow:"0 12px 40px rgba(0,0,0,.6)",
                            opacity: imgLoaded[m.id] ? 1 : 0,
                            transition:"opacity .4s"
                          }}
                        />
                        <p style={{ textAlign:"center", marginTop:10, fontFamily:FONTS.label, fontSize:10, color:`rgba(212,184,150,.3)`, letterSpacing:".12em", textTransform:"uppercase" }}>
                          {m.note} · IVA incluido
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* collapsed preview */}
                {expanded !== m.id && (
                  <div style={{ height:80, overflow:"hidden", position:"relative" }}>
                    <img src={m.src} alt="" style={{ width:"100%", objectFit:"cover", objectPosition:"top", opacity:.22 }}/>
                    <div style={{ position:"absolute", inset:0, background:`linear-gradient(to bottom, transparent 0%, ${T.navy} 100%)` }}/>
                    <div style={{ position:"absolute", bottom:0, left:0, right:0, textAlign:"center", padding:"0 0 10px" }}>
                      <span style={{ fontFamily:FONTS.label, fontSize:10, color:`rgba(201,168,76,.45)`, letterSpacing:".15em", textTransform:"uppercase" }}>
                        Toca "Ver carta" para ver el menú completo
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </FadeUp>
          ))}
        </div>

        {/* halal + allergen note */}
        <FadeUp delay={.2} style={{ marginTop:36, textAlign:"center" }}>
          <div style={{ display:"inline-flex", flexDirection:"column", alignItems:"center", gap:8 }}>
            <div style={{
              display:"flex", alignItems:"center", gap:14,
              border:`1px solid rgba(201,168,76,.2)`, borderRadius:40,
              padding:"12px 28px", background:"rgba(201,168,76,.04)"
            }}>
              <span style={{ fontFamily:"serif", fontSize:22, color:T.gold }}>حلال</span>
              <span style={{ width:1, height:20, background:`rgba(201,168,76,.2)` }}/>
              <span style={{ fontFamily:FONTS.label, fontSize:10, color:`rgba(212,184,150,.6)`, letterSpacing:".18em", textTransform:"uppercase" }}>Cocina 100 % Halal</span>
            </div>
            <p style={{ fontFamily:FONTS.label, fontSize:10, color:`rgba(212,184,150,.3)`, letterSpacing:".1em", marginTop:4 }}>
              Consultanos sobre la carta de alérgenos
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

// ══════════════════════════════════════════════════════════════════
//  EXPERIENCIA
// ══════════════════════════════════════════════════════════════════
function Experiencia() {
  const moments = [
    { emoji:"🕯️", ar:"شمعة",  label:"Velas íntimas",      desc:"Luz cálida que envuelve cada mesa" },
    { emoji:"🍵", ar:"شاي",   label:"Té árabe artesanal",  desc:"Servido en tetera tradicional" },
    { emoji:"🌙", ar:"ليلة",  label:"Veladas nocturnas",   desc:"El ambiente se transforma al caer la noche" },
    { emoji:"🌿", ar:"بهارات", label:"Aromas orientales",  desc:"Especias frescas que despiertan los sentidos" },
    { emoji:"🎶", ar:"موسيقى", label:"Música ambiental",   desc:"Suave ambientación oriental" },
    { emoji:"✨", ar:"ضيافة",  label:"Hospitalidad total",  desc:"Tradición árabe en cada detalle" },
  ];

  return (
    <section id="experiencia" style={{
      background:`linear-gradient(160deg, #0a0c18 0%, #0d1910 55%, #130f04 100%)`,
      padding:"100px 0", position:"relative", overflow:"hidden"
    }}>
      <GeometricBg opacity={.018}/>

      {/* candles scattered */}
      {[{x:5,y:30},{x:93,y:60},{x:50,y:5},{x:20,y:80},{x:80,y:20}].map((c,i) => (
        <CandleParticle key={i} x={c.x} y={c.y} delay={i*.5} duration={2.2+i*.3}/>
      ))}

      <div style={{ padding:"0 24px", maxWidth:540, margin:"0 auto", position:"relative", zIndex:1 }}>
        <FadeUp style={{ textAlign:"center", marginBottom:52 }}>
          <SectionLabel>Más que una cena</SectionLabel>
          <DisplayH>
            Una experiencia<br/>
            <em style={{ fontStyle:"italic", color:T.gold }}>para los sentidos</em>
          </DisplayH>
          <div style={{ display:"flex", justifyContent:"center", margin:"20px 0" }}>
            <OrnaDivider width={200} opacity={.45}/>
          </div>
        </FadeUp>

        {/* hero statement */}
        <FadeUp delay={.1}>
          <GoldCard style={{ padding:"40px 28px", textAlign:"center", marginBottom:28 }} hover={false}>
            <div style={{ position:"absolute", top:-40, right:-40, width:120, height:120, borderRadius:"50%",
              background:"radial-gradient(circle, rgba(201,168,76,.08) 0%, transparent 70%)" }}/>
            <p style={{
              fontFamily:FONTS.display, fontStyle:"italic",
              fontSize:"clamp(22px,6vw,32px)", color:T.cream,
              lineHeight:1.45, marginBottom:22
            }}>
              Cierra los ojos.<br/>Respira.<br/>
              <span style={{ color:T.gold }}>Estás en Oriente.</span>
            </p>
            <p style={{ fontFamily:FONTS.body, fontSize:16, color:T.muted, lineHeight:1.8, margin:0 }}>
              Desde el primer sorbo de té moruno hasta el último bocado de baklava, cada instante en Puerta del Edén está diseñado para transportarte.
            </p>
          </GoldCard>
        </FadeUp>

        {/* moment cards – 2 col grid */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
          {moments.map((m,i) => (
            <FadeUp key={i} delay={i*.06}>
              <motion.div
                whileHover={{ y:-3, borderColor:T.borderH }}
                style={{
                  border:`1px solid ${T.border}`, borderRadius:3,
                  padding:"22px 16px 20px", textAlign:"center",
                  background:"rgba(201,168,76,.03)", transition:"border-color .25s",
                  cursor:"default"
                }}>
                <div style={{ fontSize:28, marginBottom:6, lineHeight:1 }}>{m.emoji}</div>
                <div style={{ fontFamily:"serif", fontSize:12, color:`rgba(201,168,76,.3)`, marginBottom:6 }}>{m.ar}</div>
                <p style={{ fontFamily:FONTS.display, fontSize:14, color:T.cream, marginBottom:6, fontWeight:500 }}>{m.label}</p>
                <p style={{ fontFamily:FONTS.body, fontSize:13, color:`rgba(212,184,150,.55)`, lineHeight:1.55, margin:0 }}>{m.desc}</p>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

// ══════════════════════════════════════════════════════════════════
//  RESERVAS
// ══════════════════════════════════════════════════════════════════
function Reservas() {
  const [form, setForm] = useState({ nombre:"", telefono:"", personas:"2", fecha:"", hora:"", mensaje:"" });
  const [focus, setFocus] = useState(null);

  const set = (k) => (e) => setForm(f => ({...f, [k]: e.target.value}));

  const openWA = () => {
    const lines = [
      `Hola, me gustaría reservar una mesa en Puerta del Edén 🌙`,
      ``,
      `👤 Nombre: ${form.nombre || "—"}`,
      `📞 Teléfono: ${form.telefono || "—"}`,
      `👥 Personas: ${form.personas}`,
      `📅 Fecha: ${form.fecha || "—"}`,
      `🕐 Hora: ${form.hora || "—"}`,
      form.mensaje ? `💬 Mensaje: ${form.mensaje}` : ""
    ].filter(Boolean).join("\n");
    window.open(`https://wa.me/34600000000?text=${encodeURIComponent(lines)}`, "_blank");
  };

  const fieldStyle = (name) => ({
    background: focus === name ? "rgba(201,168,76,.07)" : "rgba(201,168,76,.03)",
    border: `1px solid ${focus === name ? T.borderH : T.border}`,
    borderRadius:2, padding:"15px 17px",
    color: T.cream, fontFamily:FONTS.body, fontSize:16,
    outline:"none", width:"100%",
    transition:"background .25s, border-color .25s"
  });

  const labelStyle = {
    fontFamily:FONTS.label, fontSize:10,
    letterSpacing:".2em", color:`rgba(201,168,76,.75)`,
    textTransform:"uppercase", marginBottom:7, display:"block"
  };

  return (
    <section id="reservas" style={{
      background:`linear-gradient(180deg, #0a0c18 0%, ${T.midnight} 100%)`,
      padding:"100px 0 120px", position:"relative", overflow:"hidden"
    }}>
      <GeometricBg opacity={.018}/>
      <div style={{ padding:"0 24px", maxWidth:540, margin:"0 auto", position:"relative", zIndex:1 }}>
        <FadeUp style={{ textAlign:"center", marginBottom:52 }}>
          <SectionLabel>Te esperamos esta noche</SectionLabel>
          <DisplayH>Reserva tu mesa</DisplayH>
          <div style={{ display:"flex", justifyContent:"center", margin:"20px 0" }}>
            <OrnaDivider width={200} opacity={.45}/>
          </div>
          <p style={{ fontFamily:FONTS.body, fontSize:16, color:T.muted, lineHeight:1.78 }}>
            Asegura tu experiencia en Puerta del Edén. Cupos limitados cada noche para garantizar la intimidad del servicio.
          </p>
        </FadeUp>

        <FadeUp delay={.1}>
          <GoldCard style={{ overflow:"visible" }} hover={false}>
            <div style={{ padding:"34px 26px 28px" }}>
              <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
                {/* nombre */}
                <div>
                  <label style={labelStyle}>Tu nombre</label>
                  <input
                    type="text" value={form.nombre} placeholder="Nombre y apellidos"
                    onChange={set("nombre")}
                    onFocus={() => setFocus("nombre")} onBlur={() => setFocus(null)}
                    style={fieldStyle("nombre")}
                  />
                </div>
                {/* teléfono */}
                <div>
                  <label style={labelStyle}>Teléfono</label>
                  <input
                    type="tel" value={form.telefono} placeholder="+34 600 000 000"
                    onChange={set("telefono")}
                    onFocus={() => setFocus("telefono")} onBlur={() => setFocus(null)}
                    style={fieldStyle("telefono")}
                  />
                </div>
                {/* personas + hora */}
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
                  <div>
                    <label style={labelStyle}>Personas</label>
                    <select value={form.personas} onChange={set("personas")}
                      onFocus={() => setFocus("personas")} onBlur={() => setFocus(null)}
                      style={{ ...fieldStyle("personas"), appearance:"none", WebkitAppearance:"none" }}>
                      {["1","2","3","4","5","6","7","8","9","10+"].map(n => (
                        <option key={n} value={n} style={{ background:T.midnight }}>{n} {n === "1" ? "persona" : "personas"}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label style={labelStyle}>Hora</label>
                    <input type="time" value={form.hora} onChange={set("hora")}
                      onFocus={() => setFocus("hora")} onBlur={() => setFocus(null)}
                      style={fieldStyle("hora")}
                    />
                  </div>
                </div>
                {/* fecha */}
                <div>
                  <label style={labelStyle}>Fecha</label>
                  <input type="date" value={form.fecha} onChange={set("fecha")}
                    onFocus={() => setFocus("fecha")} onBlur={() => setFocus(null)}
                    style={fieldStyle("fecha")}
                  />
                </div>
                {/* mensaje */}
                <div>
                  <label style={labelStyle}>Mensaje (opcional)</label>
                  <textarea value={form.mensaje} rows={3} placeholder="Alergias, celebración especial, peticiones…"
                    onChange={set("mensaje")}
                    onFocus={() => setFocus("mensaje")} onBlur={() => setFocus(null)}
                    style={{ ...fieldStyle("mensaje"), resize:"none" }}
                  />
                </div>
              </div>

              {/* WhatsApp CTA */}
              <motion.button onClick={openWA}
                whileHover={{ scale:1.02, boxShadow:"0 8px 30px rgba(37,211,102,.25)" }}
                whileTap={{ scale:.97 }}
                style={{
                  width:"100%", marginTop:24,
                  background:"#25d366", border:"none", borderRadius:2,
                  cursor:"pointer", padding:"17px 24px",
                  display:"flex", alignItems:"center", justifyContent:"center", gap:12,
                  fontFamily:FONTS.display, fontSize:15, fontWeight:700,
                  color:"#fff", letterSpacing:".12em",
                  boxShadow:"0 4px 20px rgba(37,211,102,.15)",
                  transition:"box-shadow .3s"
                }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                Reservar por WhatsApp
              </motion.button>

              <p style={{ textAlign:"center", marginTop:14, fontFamily:FONTS.label, fontSize:10, color:`rgba(212,184,150,.35)`, letterSpacing:".1em" }}>
                O llámanos directamente · +34 600 000 000
              </p>
            </div>
          </GoldCard>
        </FadeUp>
      </div>
    </section>
  );
}

// ══════════════════════════════════════════════════════════════════
//  REVIEWS
// ══════════════════════════════════════════════════════════════════
function Reviews() {
  const data = [
    { name:"Sofía M.",    stars:5, ago:"Hace 1 semana",  text:"Una experiencia mágica. El couscous marroquí es de otro mundo y el ambiente te transporta directamente a Marrakech. Volveremos sin duda." },
    { name:"Carlos R.",   stars:5, ago:"Hace 2 semanas", text:"El mejor restaurante árabe de Cádiz. La hospitalidad es increíble y los platos del golfo son auténticos. El Mandi Yemení, espectacular." },
    { name:"Ana P.",      stars:5, ago:"Hace 3 semanas", text:"Ambiente íntimo y muy especial. Los aromas al entrar ya te enamoran. El té árabe y la baklava de postre son simplemente imprescindibles." },
    { name:"Mohammed K.", stars:5, ago:"Hace 1 mes",     text:"Comida halal auténtica y de altísima calidad. Sabores que me recuerdan al hogar. El shish cordero estaba perfecto. Una joya en Cádiz." },
  ];

  const Stars = ({ n }) => (
    <div style={{ display:"flex", gap:2 }}>
      {[...Array(5)].map((_,i) => (
        <span key={i} style={{ fontSize:13, color: i<n ? "#fbbc04" : "rgba(201,168,76,.15)" }}>★</span>
      ))}
    </div>
  );

  return (
    <section style={{ background:"#060810", padding:"90px 0" }}>
      <div style={{ padding:"0 24px", maxWidth:540, margin:"0 auto" }}>
        <FadeUp style={{ textAlign:"center", marginBottom:14 }}>
          <SectionLabel>Lo que dicen nuestros clientes</SectionLabel>
          <DisplayH>Opiniones en Google</DisplayH>
        </FadeUp>
        <FadeUp delay={.05} style={{ textAlign:"center", marginBottom:48 }}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:10, padding:"10px 22px",
            border:`1px solid rgba(251,188,4,.2)`, borderRadius:30,
            background:"rgba(251,188,4,.04)" }}>
            {[...Array(5)].map((_,i) => <span key={i} style={{ fontSize:18, color:"#fbbc04" }}>★</span>)}
            <span style={{ fontFamily:FONTS.body, fontSize:15, color:T.muted }}>5.0 · Google Reviews</span>
          </div>
        </FadeUp>

        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          {data.map((r,i) => (
            <FadeUp key={i} delay={i*.07}>
              <GoldCard style={{ padding:"24px 22px" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:12 }}>
                  <div>
                    <p style={{ fontFamily:FONTS.display, fontSize:17, color:T.cream, fontWeight:600, margin:"0 0 5px" }}>{r.name}</p>
                    <Stars n={r.stars}/>
                  </div>
                  <span style={{ fontFamily:FONTS.label, fontSize:10, color:`rgba(212,184,150,.3)`, letterSpacing:".05em", flexShrink:0 }}>{r.ago}</span>
                </div>
                <p style={{ fontFamily:FONTS.body, fontSize:15.5, color:T.muted, lineHeight:1.73, margin:0 }}>"{r.text}"</p>
              </GoldCard>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

// ══════════════════════════════════════════════════════════════════
//  MAP
// ══════════════════════════════════════════════════════════════════
function Mapa() {
  return (
    <section style={{ background:"#060810", padding:"0 0 90px" }}>
      <div style={{ padding:"0 24px", maxWidth:540, margin:"0 auto" }}>
        <FadeUp>
          <GoldCard style={{ overflow:"hidden" }} hover={false}>
            {/* header */}
            <div style={{ padding:"20px 22px", background:"rgba(201,168,76,.04)", display:"flex", alignItems:"center", gap:12 }}>
              <div style={{ width:36, height:36, borderRadius:"50%", background:"rgba(201,168,76,.1)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                <svg width="14" height="18" viewBox="0 0 14 18" fill={T.gold}>
                  <path d="M7 0C3.13 0 0 3.13 0 7c0 4.88 7 11 7 11s7-6.12 7-11c0-3.87-3.13-7-7-7zm0 9.5C5.62 9.5 4.5 8.38 4.5 7S5.62 4.5 7 4.5 9.5 5.62 9.5 7 8.38 9.5 7 9.5z"/>
                </svg>
              </div>
              <div>
                <p style={{ fontFamily:FONTS.display, fontSize:17, color:T.cream, fontWeight:600, margin:"0 0 2px" }}>Puerta del Edén</p>
                <p style={{ fontFamily:FONTS.label, fontSize:10, color:`rgba(201,168,76,.6)`, letterSpacing:".08em", margin:0 }}>Cádiz, Andalucía, España</p>
              </div>
              <a href="https://maps.google.com/?q=Cadiz+Spain" target="_blank" rel="noopener noreferrer"
                style={{ marginLeft:"auto", fontFamily:FONTS.label, fontSize:10, color:T.gold, letterSpacing:".12em", textDecoration:"none", textTransform:"uppercase", flexShrink:0 }}>
                Cómo llegar →
              </a>
            </div>
            {/* map */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d101336.3!2d-6.33!3d36.527!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd0dd13f95e5c7fd%3A0x400af0f6614b1b0!2sC%C3%A1diz!5e0!3m2!1ses!2ses!4v1700000000000!5m2!1ses!2ses"
              width="100%" height="220" style={{ border:0, display:"block", filter:"invert(88%) hue-rotate(190deg) saturate(0.45) brightness(0.62)" }}
              allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Ubicación"/>
            {/* footer */}
            <div style={{ padding:"14px 22px", background:"rgba(201,168,76,.03)", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <p style={{ fontFamily:FONTS.label, fontSize:10, color:`rgba(212,184,150,.45)`, margin:0, letterSpacing:".06em" }}>Lun–Dom · 13:00 – 23:30</p>
              <p style={{ fontFamily:FONTS.label, fontSize:10, color:`rgba(212,184,150,.45)`, margin:0, letterSpacing:".06em" }}>+34 600 000 000</p>
            </div>
          </GoldCard>
        </FadeUp>
      </div>
    </section>
  );
}

// ══════════════════════════════════════════════════════════════════
//  FOOTER
// ══════════════════════════════════════════════════════════════════
function Footer({ onNav }) {
  return (
    <footer style={{
      background:"#03040e",
      borderTop:`1px solid ${T.border}`,
      padding:"56px 24px 48px",
      textAlign:"center"
    }}>
      <div style={{ maxWidth:480, margin:"0 auto" }}>
        <div style={{ display:"flex", justifyContent:"center", marginBottom:24 }}>
          <LogoPuerta scale={.58}/>
        </div>
        <div style={{ display:"flex", justifyContent:"center", marginBottom:28 }}>
          <OrnaDivider width={160} opacity={.22}/>
        </div>

        {/* nav links */}
        <div style={{ display:"flex", justifyContent:"center", gap:32, marginBottom:32, flexWrap:"wrap" }}>
          {["Carta","Nosotros","Reservas"].map(l => (
            <button key={l} onClick={() => onNav(l.toLowerCase())}
              style={{ background:"none", border:"none", cursor:"pointer",
                fontFamily:FONTS.label, fontSize:10, letterSpacing:".22em",
                color:`rgba(212,184,150,.4)`, textTransform:"uppercase",
                transition:"color .25s"
              }}
              onMouseEnter={e => e.target.style.color = T.gold}
              onMouseLeave={e => e.target.style.color = "rgba(212,184,150,.4)"}>
              {l}
            </button>
          ))}
        </div>

        {/* social + contact */}
        <div style={{ display:"flex", justifyContent:"center", gap:20, marginBottom:32 }}>
          {[
            { label:"Instagram", href:"https://instagram.com",
              icon:<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg> },
            { label:"WhatsApp", href:"https://wa.me/34600000000",
              icon:<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg> },
          ].map(s => (
            <motion.a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
              whileHover={{ color:T.gold, y:-2 }}
              style={{ color:`rgba(201,168,76,.45)`, transition:"color .25s", display:"flex", alignItems:"center" }}>
              {s.icon}
            </motion.a>
          ))}
        </div>

        <div style={{ borderTop:`1px solid rgba(201,168,76,.08)`, paddingTop:22 }}>
          <p style={{ fontFamily:FONTS.label, fontSize:10, color:`rgba(212,184,150,.25)`, letterSpacing:".14em", textTransform:"uppercase", margin:"0 0 6px" }}>
            © 2025 Puerta del Edén · Cádiz, España
          </p>
          <p style={{ fontFamily:FONTS.label, fontSize:10, color:`rgba(212,184,150,.15)`, letterSpacing:".1em", margin:0 }}>
            Todo hecho con amor · حلال
          </p>
        </div>
      </div>
    </footer>
  );
}

// ══════════════════════════════════════════════════════════════════
//  FLOATING CTA
// ══════════════════════════════════════════════════════════════════
function FloatingCTA({ onClick }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 1800);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y:80, opacity:0 }}
          animate={{ y:0, opacity:1 }}
          exit={{ y:80, opacity:0 }}
          transition={{ type:"spring", stiffness:300, damping:28 }}
          style={{ position:"fixed", bottom:28, left:"50%", x:"-50%", zIndex:150 }}>
          <motion.button onClick={onClick}
            animate={{ boxShadow:["0 0 20px rgba(201,168,76,.2)", "0 0 40px rgba(201,168,76,.4)", "0 0 20px rgba(201,168,76,.2)"] }}
            transition={{ duration:2.5, repeat:Infinity }}
            whileHover={{ scale:1.05 }} whileTap={{ scale:.95 }}
            style={{
              background:`linear-gradient(135deg, ${T.gold} 0%, ${T.copper} 100%)`,
              border:"none", borderRadius:40, cursor:"pointer",
              padding:"16px 40px",
              fontFamily:FONTS.display, fontSize:14, fontWeight:700,
              color:T.navy, letterSpacing:".18em", textTransform:"uppercase",
              whiteSpace:"nowrap"
            }}>
            ✦ &nbsp;Reservar Ahora&nbsp; ✦
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ══════════════════════════════════════════════════════════════════
//  ROOT APP
// ══════════════════════════════════════════════════════════════════
export default function App() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior:"smooth", block:"start" });
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: GLOBAL_CSS }}/>
      <Nav onNav={scrollTo}/>
      <Hero onReservar={() => scrollTo("reservas")}/>
      <Nosotros/>
      <Carta/>
      <Experiencia/>
      <Reservas/>
      <Reviews/>
      <Mapa/>
      <Footer onNav={scrollTo}/>
      <FloatingCTA onClick={() => scrollTo("reservas")}/>
    </>
  );
}
