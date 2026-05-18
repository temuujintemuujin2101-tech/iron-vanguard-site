import { useState, useEffect, useRef } from "react";

const CLAN_NAME = "IRON VANGUARD";
const TAGLINE = "Elite. Disciplined. Unstoppable.";

function useTyping(words, speed = 100, pause = 2000) {
  const [display, setDisplay] = useState("");
  const [wi, setWi] = useState(0);
  const [ci, setCi] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const word = words[wi];
    const timeout = setTimeout(() => {
      if (!del) {
        setDisplay(word.slice(0, ci + 1));
        if (ci + 1 === word.length) setTimeout(() => setDel(true), pause);
        else setCi(c => c + 1);
      } else {
        setDisplay(word.slice(0, ci - 1));
        if (ci - 1 === 0) { setDel(false); setWi(w => (w + 1) % words.length); setCi(0); }
        else setCi(c => c - 1);
      }
    }, del ? speed / 2 : speed);
    return () => clearTimeout(timeout);
  }, [ci, del, wi, words, speed, pause]);
  return display;
}

const ranks = [
  { name: "Recruit", abbr: "RCT", color: "#6b7280", desc: "New members beginning their military journey.", icon: "⬜" },
  { name: "Private", abbr: "PVT", color: "#9ca3af", desc: "Completed basic training. Trusted soldier.", icon: "🔹" },
  { name: "Corporal", abbr: "CPL", color: "#60a5fa", desc: "Shows leadership potential in the field.", icon: "🔷" },
  { name: "Sergeant", abbr: "SGT", color: "#34d399", desc: "Experienced combatant. Leads small units.", icon: "🟢" },
  { name: "Lieutenant", abbr: "LT", color: "#fbbf24", desc: "Officer rank. Commands platoons.", icon: "🟡" },
  { name: "Captain", abbr: "CPT", color: "#f97316", desc: "Senior officer overseeing operations.", icon: "🟠" },
  { name: "General", abbr: "GEN", color: "#ef4444", desc: "Highest command. Leads the entire force.", icon: "🔴" },
];

const divisions = [
  { name: "Air Force", icon: "✈️", color: "#3b82f6", desc: "Aerial superiority and strategic bombing. Controls the skies in every operation.", members: 48 },
  { name: "Ground Forces", icon: "🪖", color: "#22c55e", desc: "The backbone of Iron Vanguard. Front-line infantry and armored divisions.", members: 124 },
  { name: "Special Operations", icon: "🎯", color: "#ef4444", desc: "Elite stealth unit. High-risk, high-reward missions behind enemy lines.", members: 32 },
  { name: "Medical Unit", icon: "⚕️", color: "#06b6d4", desc: "Combat medics ensuring battlefield survival and rapid triage.", members: 27 },
  { name: "Intelligence", icon: "🕵️", color: "#a855f7", desc: "Classified ops, reconnaissance, and enemy intelligence gathering.", members: 19 },
];

const schedule = [
  { day: "Monday", time: "18:00 UTC", event: "Basic Combat Training", type: "Training" },
  { day: "Wednesday", time: "19:00 UTC", event: "Patrol Session – Northern Sector", type: "Patrol" },
  { day: "Friday", time: "20:00 UTC", event: "Full Division Wargames", type: "Event" },
  { day: "Saturday", time: "17:00 UTC", event: "Officer Leadership Summit", type: "Special" },
  { day: "Sunday", time: "16:00 UTC", event: "Open Recruitment Drive", type: "Recruitment" },
];

const staff = [
  { name: "CmdR Atlas", role: "Supreme Commander", rank: "General", avatar: "🎖️", bg: "#7f1d1d" },
  { name: "Vex Ironhart", role: "Deputy Commander", rank: "General", avatar: "⚔️", bg: "#1e3a5f" },
  { name: "Sgt. Kross", role: "Head of Operations", rank: "Captain", avatar: "🛡️", bg: "#14532d" },
  { name: "Riv3r", role: "Intelligence Chief", rank: "Captain", avatar: "🔍", bg: "#3b0764" },
  { name: "Nova Strike", role: "Air Force Commander", rank: "Lieutenant", avatar: "✈️", bg: "#1e3a5f" },
  { name: "MedicX", role: "Medical Director", rank: "Sergeant", avatar: "⚕️", bg: "#164e63" },
];

const gallery = [
  { label: "Base Siege Operation", emoji: "🏰", desc: "Coordinated assault on enemy fortress" },
  { label: "Air Patrol Sortie", emoji: "✈️", desc: "Dawn patrol over contested airspace" },
  { label: "Infantry Formation", emoji: "🪖", desc: "Drill formation at HQ grounds" },
  { label: "Stealth Infiltration", emoji: "🌑", desc: "Special ops night mission" },
  { label: "Medal Ceremony", emoji: "🎖️", desc: "Honoring distinguished soldiers" },
  { label: "Artillery Strike", emoji: "💥", desc: "Heavy fire support operation" },
  { label: "Medical Evac", emoji: "🚁", desc: "Rapid extraction under fire" },
  { label: "Victory March", emoji: "🚩", desc: "Post-battle flag raising" },
];

const typeWords = ["Elite Warriors", "Disciplined Soldiers", "Iron Vanguard", "Unstoppable Force"];

const typeColors = { Training: "#22c55e", Patrol: "#3b82f6", Event: "#f59e0b", Special: "#a855f7", Recruitment: "#ef4444" };

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [progress, setProgress] = useState(0);
  const [navOpen, setNavOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const typed = useTyping(typeWords, 90, 1800);
  const heroRef = useRef(null);

  useEffect(() => {
    let p = 0;
    const iv = setInterval(() => {
      p += Math.random() * 18;
      setProgress(Math.min(p, 100));
      if (p >= 100) { clearInterval(iv); setTimeout(() => setLoaded(true), 400); }
    }, 120);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = id => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setNavOpen(false);
  };

  if (!loaded) return (
    <div style={{ background: "#000", height: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24 }}>
      <div style={{ fontSize: 48, animation: "pulse 1s infinite" }}>⚔️</div>
      <div style={{ color: "#ef4444", fontFamily: "monospace", fontSize: 22, letterSpacing: 8, fontWeight: 700 }}>IRON VANGUARD</div>
      <div style={{ color: "#6b7280", fontFamily: "monospace", fontSize: 12, letterSpacing: 4 }}>INITIALIZING SYSTEMS...</div>
      <div style={{ width: 280, height: 4, background: "#1f2937", borderRadius: 9 }}>
        <div style={{ height: "100%", background: "linear-gradient(90deg,#ef4444,#b91c1c)", borderRadius: 9, width: `${progress}%`, transition: "width 0.1s", boxShadow: "0 0 12px #ef4444" }} />
      </div>
      <div style={{ color: "#ef4444", fontFamily: "monospace", fontSize: 13 }}>{Math.round(progress)}%</div>
      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}`}</style>
    </div>
  );

  const navLinks = ["home","about","ranks","divisions","schedule","staff","gallery","join"];

  return (
    <div style={{ background: "#0a0a0a", color: "#e5e7eb", fontFamily: "'Segoe UI', sans-serif", overflowX: "hidden" }}>
      <style>{`
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:6px}::-webkit-scrollbar-track{background:#111}::-webkit-scrollbar-thumb{background:#ef4444;border-radius:3px}
        html{scroll-behavior:smooth}
        @keyframes fadeUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}
        @keyframes glowPulse{0%,100%{box-shadow:0 0 8px #ef4444,0 0 20px #ef444444}50%{box-shadow:0 0 16px #ef4444,0 0 40px #ef444466}}
        @keyframes scanline{0%{transform:translateY(-100%)}100%{transform:translateY(100vh)}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
        .glow-btn{animation:glowPulse 2s infinite}
        .card-hover:hover{transform:translateY(-6px) scale(1.02);transition:all .3s}
        .card-hover{transition:all .3s}
        .nav-link{position:relative;text-transform:uppercase;letter-spacing:2px;font-size:12px;cursor:pointer;color:#9ca3af;transition:color .2s;padding:4px 0}
        .nav-link:hover{color:#ef4444}
        .nav-link::after{content:'';position:absolute;bottom:-2px;left:0;width:0;height:1px;background:#ef4444;transition:width .3s}
        .nav-link:hover::after{width:100%}
        .section-title{font-size:clamp(28px,5vw,44px);font-weight:800;text-transform:uppercase;letter-spacing:4px;background:linear-gradient(135deg,#fff,#ef4444);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
        .red-line{width:60px;height:3px;background:linear-gradient(90deg,#ef4444,transparent);margin:0 auto 48px;box-shadow:0 0 8px #ef4444}
        .glass{background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.07);backdrop-filter:blur(10px)}
        .tag{display:inline-block;padding:2px 10px;border-radius:9999px;font-size:11px;font-weight:700;letter-spacing:1px}
        @media(max-width:640px){.hide-mobile{display:none!important}}
      `}</style>

      {/* NAVBAR */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        background: scrollY > 60 ? "rgba(0,0,0,.92)" : "transparent",
        backdropFilter: scrollY > 60 ? "blur(16px)" : "none",
        borderBottom: scrollY > 60 ? "1px solid rgba(239,68,68,.2)" : "none",
        transition: "all .4s", padding: "0 24px", height: 64,
        display: "flex", alignItems: "center", justifyContent: "space-between"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => scrollTo("home")}>
          <span style={{ fontSize: 22 }}>⚔️</span>
          <span style={{ color: "#ef4444", fontWeight: 800, fontSize: 16, letterSpacing: 4, textTransform: "uppercase" }}>Iron Vanguard</span>
        </div>
        <div className="hide-mobile" style={{ display: "flex", gap: 28 }}>
          {navLinks.map(l => <span key={l} className="nav-link" onClick={() => scrollTo(l)}>{l}</span>)}
        </div>
        <button onClick={() => scrollTo("join")} className="glow-btn hide-mobile" style={{
          background: "linear-gradient(135deg,#ef4444,#b91c1c)", border: "none", color: "#fff",
          padding: "8px 20px", borderRadius: 4, cursor: "pointer", fontWeight: 700, fontSize: 12, letterSpacing: 2, textTransform: "uppercase"
        }}>Enlist Now</button>
        <button onClick={() => setNavOpen(o => !o)} style={{ display: "none", background: "none", border: "none", color: "#ef4444", fontSize: 24, cursor: "pointer" }}
          className="show-mobile">☰</button>
      </nav>

      {/* MOBILE NAV */}
      {navOpen && (
        <div style={{ position: "fixed", top: 64, left: 0, right: 0, background: "rgba(0,0,0,.97)", zIndex: 999, padding: "20px 24px", borderBottom: "1px solid #ef4444" }}>
          {navLinks.map(l => <div key={l} className="nav-link" onClick={() => scrollTo(l)} style={{ padding: "12px 0", borderBottom: "1px solid #1f2937", color: "#e5e7eb" }}>{l.toUpperCase()}</div>)}
        </div>
      )}

      {/* HERO */}
      <section id="home" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        {/* Animated BG */}
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 40%, #1a0000 0%, #0a0a0a 70%)" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(0deg,transparent,transparent 39px,rgba(239,68,68,.04) 40px),repeating-linear-gradient(90deg,transparent,transparent 39px,rgba(239,68,68,.04) 40px)" }} />
        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <div key={i} style={{
            position: "absolute", width: 2, height: 2, background: "#ef4444", borderRadius: "50%",
            left: `${5 + (i * 4.7) % 92}%`, top: `${10 + (i * 7.3) % 80}%`,
            opacity: 0.3 + (i % 5) * 0.1,
            animation: `float ${3 + i % 4}s ease-in-out infinite`, animationDelay: `${i * 0.3}s`
          }} />
        ))}
        <div style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "0 24px", animation: "fadeUp .8s ease" }}>
          <div style={{ color: "#ef4444", fontSize: 12, letterSpacing: 8, textTransform: "uppercase", marginBottom: 16, fontWeight: 600 }}>
            ── Roblox Military Clan ──
          </div>
          <h1 style={{ fontSize: "clamp(40px,10vw,96px)", fontWeight: 900, letterSpacing: "clamp(4px,2vw,16px)", textTransform: "uppercase", lineHeight: 1, marginBottom: 16 }}>
            <span style={{ background: "linear-gradient(135deg,#ffffff,#ef4444,#ffffff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              {CLAN_NAME}
            </span>
          </h1>
          <div style={{ height: 56, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24 }}>
            <span style={{ fontSize: "clamp(16px,3vw,28px)", color: "#9ca3af", fontWeight: 300, letterSpacing: 2 }}>
              {typed}<span style={{ color: "#ef4444", animation: "pulse 1s infinite" }}>|</span>
            </span>
          </div>
          <p style={{ color: "#6b7280", fontSize: 16, maxWidth: 480, margin: "0 auto 40px", lineHeight: 1.8 }}>
            Join the most elite Roblox military organization. Forge your legacy on the battlefield.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="glow-btn" onClick={() => scrollTo("join")} style={{
              background: "linear-gradient(135deg,#ef4444,#b91c1c)", border: "none", color: "#fff",
              padding: "14px 36px", borderRadius: 4, cursor: "pointer", fontWeight: 700, fontSize: 14, letterSpacing: 3, textTransform: "uppercase"
            }}>⚔ Enlist Now</button>
            <button onClick={() => scrollTo("about")} style={{
              background: "transparent", border: "1px solid rgba(239,68,68,.5)", color: "#ef4444",
              padding: "14px 36px", borderRadius: 4, cursor: "pointer", fontWeight: 700, fontSize: 14, letterSpacing: 3, textTransform: "uppercase",
              transition: "all .3s"
            }}>Learn More</button>
          </div>
          <div style={{ display: "flex", gap: 48, justifyContent: "center", marginTop: 64, flexWrap: "wrap" }}>
            {[["250+", "Active Members"], ["5", "Divisions"], ["3+", "Years Active"]].map(([n, l]) => (
              <div key={l} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 32, fontWeight: 900, color: "#ef4444" }}>{n}</div>
                <div style={{ fontSize: 12, color: "#6b7280", letterSpacing: 2, textTransform: "uppercase" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", animation: "float 2s ease-in-out infinite" }}>
          <div style={{ color: "#ef4444", fontSize: 20 }}>↓</div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding: "100px 24px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center" }}>
          <div className="section-title">About Us</div>
          <div className="red-line" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 24, marginBottom: 48 }}>
          {[
            { icon: "🎯", title: "Our Mission", text: "Iron Vanguard exists to create the most authentic and immersive military roleplay experience on Roblox. We train, fight, and grow together as a unified force." },
            { icon: "⚔️", title: "Who We Are", text: "Founded in 2021, we are a structured military organization with over 250 active members across 5 specialized divisions. Discipline and honor define us." },
            { icon: "🛡️", title: "Our Values", text: "Loyalty, Discipline, Excellence. Every soldier is expected to uphold the Iron Vanguard code — on the battlefield and beyond." },
          ].map(c => (
            <div key={c.title} className="glass card-hover" style={{ padding: 32, borderRadius: 8, borderTop: "3px solid #ef4444" }}>
              <div style={{ fontSize: 36, marginBottom: 16 }}>{c.icon}</div>
              <h3 style={{ color: "#fff", fontSize: 18, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>{c.title}</h3>
              <p style={{ color: "#9ca3af", lineHeight: 1.8, fontSize: 14 }}>{c.text}</p>
            </div>
          ))}
        </div>
        <div className="glass" style={{ padding: "32px 40px", borderRadius: 8, borderLeft: "3px solid #ef4444", display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
          <div style={{ fontSize: 48 }}>📜</div>
          <div>
            <h3 style={{ color: "#ef4444", fontSize: 14, letterSpacing: 3, textTransform: "uppercase", marginBottom: 8 }}>Commander's Statement</h3>
            <p style={{ color: "#d1d5db", lineHeight: 1.8, fontSize: 15, fontStyle: "italic" }}>
              "Iron Vanguard was built on the foundation that every soldier deserves the best training, the best leadership, and the best brothers-in-arms. 
              We do not just play a game — we forge bonds, develop leadership, and create memories that last a lifetime."
            </p>
            <p style={{ color: "#ef4444", fontSize: 13, marginTop: 12, fontWeight: 700 }}>— CmdR Atlas, Supreme Commander</p>
          </div>
        </div>
      </section>

      {/* RANKS */}
      <section id="ranks" style={{ padding: "100px 24px", background: "linear-gradient(180deg,#0a0a0a,#0f0f0f,#0a0a0a)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center" }}>
            <div className="section-title">Military Ranks</div>
            <div className="red-line" />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 16 }}>
            {ranks.map((r, i) => (
              <div key={r.name} className="glass card-hover" style={{ padding: 24, borderRadius: 8, textAlign: "center", borderBottom: `3px solid ${r.color}`, position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: 8, right: 10, color: "#374151", fontSize: 11, fontFamily: "monospace", fontWeight: 700 }}>#{i + 1}</div>
                <div style={{ fontSize: 32, marginBottom: 12 }}>{r.icon}</div>
                <div style={{ color: r.color, fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", marginBottom: 4 }}>{r.abbr}</div>
                <div style={{ color: "#fff", fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{r.name}</div>
                <p style={{ color: "#6b7280", fontSize: 12, lineHeight: 1.7 }}>{r.desc}</p>
                <div style={{ marginTop: 12, height: 2, background: `linear-gradient(90deg,transparent,${r.color},transparent)`, opacity: 0.5 }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DIVISIONS */}
      <section id="divisions" style={{ padding: "100px 24px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center" }}>
          <div className="section-title">Divisions</div>
          <div className="red-line" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 24 }}>
          {divisions.map(d => (
            <div key={d.name} className="glass card-hover" style={{ padding: 28, borderRadius: 8, borderTop: `3px solid ${d.color}`, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, right: 0, width: 80, height: 80, background: d.color, opacity: 0.04, borderRadius: "0 0 0 80px" }} />
              <div style={{ fontSize: 36, marginBottom: 12 }}>{d.icon}</div>
              <h3 style={{ color: "#fff", fontSize: 17, fontWeight: 700, textTransform: "uppercase", letterSpacing: 2, marginBottom: 8 }}>{d.name}</h3>
              <p style={{ color: "#9ca3af", fontSize: 13, lineHeight: 1.8, marginBottom: 16 }}>{d.desc}</p>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ color: d.color, fontSize: 12, fontWeight: 700 }}>{d.members} Members</span>
                <span style={{ background: d.color + "22", color: d.color, padding: "3px 10px", borderRadius: 4, fontSize: 11, fontWeight: 700 }}>Active</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TRAINING SCHEDULE */}
      <section id="schedule" style={{ padding: "100px 24px", background: "rgba(239,68,68,.02)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ textAlign: "center" }}>
            <div className="section-title">Training Schedule</div>
            <div className="red-line" />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {schedule.map((s, i) => (
              <div key={i} className="glass card-hover" style={{ padding: "20px 28px", borderRadius: 8, display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap", borderLeft: `3px solid ${typeColors[s.type]}` }}>
                <div style={{ minWidth: 100, color: "#fff", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, fontSize: 14 }}>{s.day}</div>
                <div style={{ minWidth: 100, color: "#ef4444", fontFamily: "monospace", fontSize: 13, fontWeight: 700 }}>{s.time}</div>
                <div style={{ flex: 1, color: "#d1d5db", fontSize: 14 }}>{s.event}</div>
                <span className="tag" style={{ background: typeColors[s.type] + "22", color: typeColors[s.type] }}>{s.type}</span>
              </div>
            ))}
          </div>
          <div className="glass" style={{ marginTop: 32, padding: 20, borderRadius: 8, display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 20 }}>📅</span>
            <span style={{ color: "#9ca3af", fontSize: 13 }}>All times are in UTC. Sessions may be rescheduled. Check our Discord for real-time updates.</span>
          </div>
        </div>
      </section>

      {/* STAFF */}
      <section id="staff" style={{ padding: "100px 24px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center" }}>
          <div className="section-title">Staff Team</div>
          <div className="red-line" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 20 }}>
          {staff.map(s => (
            <div key={s.name} className="glass card-hover" style={{ padding: 28, borderRadius: 8, textAlign: "center" }}>
              <div style={{ width: 70, height: 70, borderRadius: "50%", background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, margin: "0 auto 16px", border: "2px solid rgba(239,68,68,.3)" }}>
                {s.avatar}
              </div>
              <div style={{ color: "#fff", fontWeight: 700, fontSize: 16, marginBottom: 4 }}>{s.name}</div>
              <div style={{ color: "#ef4444", fontSize: 12, letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>{s.role}</div>
              <span className="tag" style={{ background: "#ef444422", color: "#ef4444" }}>{s.rank}</span>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" style={{ padding: "100px 24px", background: "rgba(0,0,0,.4)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center" }}>
            <div className="section-title">Gallery</div>
            <div className="red-line" />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 16 }}>
            {gallery.map((g, i) => (
              <GalleryCard key={i} g={g} i={i} />
            ))}
          </div>
        </div>
      </section>

      {/* JOIN */}
      <section id="join" style={{ padding: "100px 24px", maxWidth: 900, margin: "0 auto" }}>
        <div style={{ textAlign: "center" }}>
          <div className="section-title">Join The Vanguard</div>
          <div className="red-line" />
          <p style={{ color: "#9ca3af", fontSize: 15, marginBottom: 48, lineHeight: 1.8 }}>
            Ready to serve? Join Iron Vanguard through Discord or our Roblox group, or fill out an application below.
          </p>
        </div>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", marginBottom: 56, flexWrap: "wrap" }}>
          <button className="glow-btn" style={{
            background: "#5865F2", border: "none", color: "#fff",
            padding: "16px 36px", borderRadius: 8, cursor: "pointer", fontWeight: 700, fontSize: 14, letterSpacing: 2, textTransform: "uppercase",
            display: "flex", alignItems: "center", gap: 8
          }}>💬 Join Discord</button>
          <button style={{
            background: "linear-gradient(135deg,#ef4444,#b91c1c)", border: "none", color: "#fff",
            padding: "16px 36px", borderRadius: 8, cursor: "pointer", fontWeight: 700, fontSize: 14, letterSpacing: 2, textTransform: "uppercase",
            display: "flex", alignItems: "center", gap: 8
          }}>🎮 Roblox Group</button>
        </div>
        <AppForm />
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#050505", borderTop: "1px solid rgba(239,68,68,.2)", padding: "48px 24px 32px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 32, marginBottom: 40 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                <span style={{ fontSize: 22 }}>⚔️</span>
                <span style={{ color: "#ef4444", fontWeight: 800, fontSize: 16, letterSpacing: 4 }}>IRON VANGUARD</span>
              </div>
              <p style={{ color: "#6b7280", fontSize: 13, lineHeight: 1.8 }}>Elite Roblox military clan. Building soldiers, forging legends.</p>
            </div>
            <div>
              <div style={{ color: "#fff", fontWeight: 700, textTransform: "uppercase", letterSpacing: 2, fontSize: 12, marginBottom: 16 }}>Navigation</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {navLinks.map(l => <span key={l} style={{ color: "#6b7280", fontSize: 13, cursor: "pointer", textTransform: "capitalize", transition: "color .2s" }} onClick={() => scrollTo(l)}
                  onMouseEnter={e => e.target.style.color = "#ef4444"} onMouseLeave={e => e.target.style.color = "#6b7280"}>{l}</span>)}
              </div>
            </div>
            <div>
              <div style={{ color: "#fff", fontWeight: 700, textTransform: "uppercase", letterSpacing: 2, fontSize: 12, marginBottom: 16 }}>Connect</div>
              {[["💬", "Discord", "#5865F2"], ["🎮", "Roblox Group", "#ef4444"], ["🐦", "Twitter/X", "#1d9bf0"], ["📺", "YouTube", "#ff0000"]].map(([i, n, c]) => (
                <div key={n} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10, cursor: "pointer" }}>
                  <span>{i}</span><span style={{ color: c, fontSize: 13, fontWeight: 600 }}>{n}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ borderTop: "1px solid #1f2937", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <span style={{ color: "#374151", fontSize: 12 }}>© 2025 Iron Vanguard. All rights reserved. Not affiliated with Roblox Corporation.</span>
            <span style={{ color: "#374151", fontSize: 12 }}>⚔️ IRON VANGUARD — Elite. Disciplined. Unstoppable.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function GalleryCard({ g, i }) {
  const [hover, setHover] = useState(false);
  const colors = ["#ef4444","#3b82f6","#22c55e","#a855f7","#f59e0b","#06b6d4","#f97316","#ec4899"];
  const c = colors[i % colors.length];
  return (
    <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        borderRadius: 8, overflow: "hidden", position: "relative", cursor: "pointer",
        height: 180, background: `linear-gradient(135deg,${c}11,${c}22)`,
        border: `1px solid ${hover ? c : "rgba(255,255,255,.05)"}`,
        transform: hover ? "scale(1.04)" : "scale(1)",
        transition: "all .3s", boxShadow: hover ? `0 8px 32px ${c}44` : "none"
      }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", padding: 16 }}>
        <div style={{ fontSize: 40, marginBottom: 10, filter: hover ? "drop-shadow(0 0 12px currentColor)" : "none", transition: "all .3s" }}>{g.emoji}</div>
        <div style={{ color: "#fff", fontWeight: 700, fontSize: 13, textTransform: "uppercase", letterSpacing: 1, textAlign: "center" }}>{g.label}</div>
        <div style={{
          color: "#9ca3af", fontSize: 11, textAlign: "center", marginTop: 6, lineHeight: 1.5,
          maxHeight: hover ? 40 : 0, overflow: "hidden", transition: "max-height .3s", opacity: hover ? 1 : 0
        }}>{g.desc}</div>
      </div>
      {hover && <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 50% 50%,${c}22,transparent)`, pointerEvents: "none" }} />}
    </div>
  );
}

function AppForm() {
  const [form, setForm] = useState({ username: "", age: "", division: "", experience: "", why: "" });
  const [submitted, setSubmitted] = useState(false);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  if (submitted) return (
    <div className="glass" style={{ padding: 40, borderRadius: 8, textAlign: "center", borderTop: "3px solid #22c55e" }}>
      <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
      <div style={{ color: "#22c55e", fontWeight: 700, fontSize: 20, letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>Application Submitted!</div>
      <p style={{ color: "#9ca3af", fontSize: 14 }}>Our staff team will review your application and contact you on Discord within 48 hours. Welcome to Iron Vanguard, soldier.</p>
    </div>
  );
  const inp = { background: "#111", border: "1px solid #374151", color: "#e5e7eb", padding: "12px 16px", borderRadius: 6, fontSize: 14, width: "100%", outline: "none", transition: "border .2s" };
  const lbl = { color: "#9ca3af", fontSize: 12, letterSpacing: 2, textTransform: "uppercase", marginBottom: 6, display: "block" };
  return (
    <div className="glass" style={{ padding: "36px 32px", borderRadius: 8, borderTop: "3px solid #ef4444" }}>
      <h3 style={{ color: "#fff", fontWeight: 700, fontSize: 18, textTransform: "uppercase", letterSpacing: 3, marginBottom: 28, textAlign: "center" }}>📋 Enlistment Application</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 20, marginBottom: 20 }}>
        <div><label style={lbl}>Roblox Username</label><input style={inp} placeholder="YourUsername123" value={form.username} onChange={e => set("username", e.target.value)} onFocus={e => e.target.style.borderColor="#ef4444"} onBlur={e => e.target.style.borderColor="#374151"} /></div>
        <div><label style={lbl}>Age</label><input style={inp} placeholder="13+" value={form.age} onChange={e => set("age", e.target.value)} onFocus={e => e.target.style.borderColor="#ef4444"} onBlur={e => e.target.style.borderColor="#374151"} /></div>
      </div>
      <div style={{ marginBottom: 20 }}>
        <label style={lbl}>Preferred Division</label>
        <select style={{ ...inp, cursor: "pointer" }} value={form.division} onChange={e => set("division", e.target.value)} onFocus={e => e.target.style.borderColor="#ef4444"} onBlur={e => e.target.style.borderColor="#374151"}>
          <option value="">Select a division...</option>
          {divisions.map(d => <option key={d.name} value={d.name}>{d.icon} {d.name}</option>)}
        </select>
      </div>
      <div style={{ marginBottom: 20 }}>
        <label style={lbl}>Military Roleplay Experience</label>
        <input style={inp} placeholder="e.g. 2 years in military RP games" value={form.experience} onChange={e => set("experience", e.target.value)} onFocus={e => e.target.style.borderColor="#ef4444"} onBlur={e => e.target.style.borderColor="#374151"} />
      </div>
      <div style={{ marginBottom: 28 }}>
        <label style={lbl}>Why do you want to join?</label>
        <textarea style={{ ...inp, height: 100, resize: "vertical" }} placeholder="Tell us why you want to serve in Iron Vanguard..." value={form.why} onChange={e => set("why", e.target.value)} onFocus={e => e.target.style.borderColor="#ef4444"} onBlur={e => e.target.style.borderColor="#374151"} />
      </div>
      <button onClick={() => { if (form.username && form.division) setSubmitted(true); }} className="glow-btn" style={{
        background: "linear-gradient(135deg,#ef4444,#b91c1c)", border: "none", color: "#fff",
        padding: "14px 32px", borderRadius: 6, cursor: "pointer", fontWeight: 700, fontSize: 14, letterSpacing: 3, textTransform: "uppercase", width: "100%"
      }}>Submit Application ⚔️</button>
    </div>
  );
}
