import { useState } from "react";

const MODELS = [
  {
    id: "mini-f56",
    brand: "Mini",
    model: "Cooper D F56",
    years: "2014 → 2021",
    engines: ["1.5D 116ch"],
    heart: 5,
    risk: 1,
    toitOuvrant: true,
    warning: null,
    tip: "Sweet spot : moteur B47 fiable, toit pano dispo, grosse révision récente = très bon signe.",
    portes: ["3", "5"],
    lbc: { brand: "MINI", model: "MINI_Cooper" },
    largus: "https://occasion.largus.fr/auto/mini/cooper/",
    leparking: "https://www.leparking.fr/voiture-occasion/mini-cooper-d-diesel.html",
  },
  {
    id: "audi-a1",
    brand: "Audi",
    model: "A1 / A1 Sportback TDI",
    years: "2012 → 2018",
    engines: ["1.6 TDI 90ch", "1.6 TDI 116ch"],
    heart: 5,
    risk: 1,
    toitOuvrant: true,
    warning: null,
    tip: "1er proprio = jackpot. Fiabilité VAG irréprochable. Bien vérifier que le toit ouvrant est coché.",
    portes: ["3", "5"],
    lbc: { brand: "Audi", model: "Audi_A1" },
    largus: "https://occasion.largus.fr/auto/audi/a1/",
    leparking: "https://www.leparking.fr/voiture-occasion/audi-a1-tdi-diesel.html",
  },
  {
    id: "bmw-f20",
    brand: "BMW",
    model: "Série 1 F20 116d/118d",
    years: "2015 → 2019",
    engines: ["116d 116ch (B47)", "118d 150ch (B47)"],
    heart: 5,
    risk: 2,
    toitOuvrant: true,
    warning: "⚠️ Éviter toute 116d/118d avant 2015 — moteur N47, chaîne de distribution fragile.",
    tip: "Post-2015 moteur B47 = solide. Feel premium, toit ouvrant en option.",
    portes: ["3", "5"],
    lbc: { brand: "BMW", model: "BMW_S%C3%A9rie%201" },
    largus: "https://occasion.largus.fr/auto/bmw/serie-1/",
    leparking: "https://www.leparking.fr/voiture-occasion/bmw-serie-1-diesel.html",
  },
  {
    id: "audi-a3",
    brand: "Audi",
    model: "A3 Sportback TDI",
    years: "2013 → 2019",
    engines: ["1.6 TDI 110ch", "2.0 TDI 150ch"],
    heart: 4,
    risk: 1,
    toitOuvrant: true,
    warning: null,
    tip: "Plus grande que l'A1, toit ouvrant plus facile à trouver. Très bien équipée à ce prix.",
    portes: ["5"],
    lbc: { brand: "Audi", model: "Audi_A3" },
    largus: "https://occasion.largus.fr/auto/audi/a3/",
    leparking: "https://www.leparking.fr/voiture-occasion/audi-a3-tdi-diesel.html",
  },
  {
    id: "seat-leon",
    brand: "SEAT",
    model: "Leon TDI",
    years: "2013 → 2020",
    engines: ["1.6 TDI 105ch", "1.6 TDI 115ch"],
    heart: 3,
    risk: 1,
    toitOuvrant: true,
    warning: null,
    tip: "Même base VAG que Golf/A3 mais moins chère. Finitions Xcellence ou FR pour le toit ouvrant.",
    portes: ["5"],
    lbc: { brand: "SEAT", model: "SEAT_Leon" },
    largus: "https://occasion.largus.fr/auto/seat/leon/",
    leparking: "https://www.leparking.fr/voiture-occasion/seat-leon-diesel.html",
  },
  {
    id: "vw-golf",
    brand: "Volkswagen",
    model: "Golf VII TDI",
    years: "2013 → 2019",
    engines: ["1.6 TDI 110ch", "2.0 TDI 150ch"],
    heart: 3,
    risk: 1,
    toitOuvrant: true,
    warning: null,
    tip: "Référence fiabilité du segment. Toit ouvrant trouvable. Zéro mauvaise surprise.",
    portes: ["3", "5"],
    lbc: { brand: "Volkswagen", model: "Volkswagen_Golf" },
    largus: "https://occasion.largus.fr/auto/volkswagen/golf/",
    leparking: "https://www.leparking.fr/voiture-occasion/volkswagen-golf-diesel.html",
  },
];

function buildLbc(model, budget, maxKm) {
  return `https://www.leboncoin.fr/c/voitures?fuel=2&price=1000-${budget}&mileage=1-${maxKm}&u_car_brand=${model.lbc.brand}&u_car_model=${model.lbc.model}`;
}

function Dots({ count, max = 5, color }) {
  return (
    <div style={{ display: "flex", gap: 4 }}>
      {Array.from({ length: max }).map((_, i) => (
        <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: i < count ? color : "#e7e5e4" }} />
      ))}
    </div>
  );
}

export default function CarFinder() {
  const [budget, setBudget] = useState(10000);
  const [maxKm, setMaxKm] = useState(100000);
  const [doors, setDoors] = useState("tous");
  const [open, setOpen] = useState(null);
  const [copied, setCopied] = useState(null);

  const copyAll = (model) => {
    const text = [
      `LeBoncoin (filtres actifs): ${buildLbc(model, budget, maxKm)}`,
      `L'Argus: ${model.largus}`,
      `LeParking (agrégateur): ${model.leparking}`,
    ].join("\n");
    navigator.clipboard.writeText(text);
    setCopied(model.id);
    setTimeout(() => setCopied(null), 2000);
  };

  const filtered = MODELS.filter((m) => doors === "tous" || m.portes.includes(doors));
  const medals = ["🥇", "🥈", "🥉"];
  const medalBgs = ["#fef9c3", "#f3f4f6", "#fdf4ff"];

  return (
    <div style={{ minHeight: "100vh", background: "#fafaf9", fontFamily: "'Playfair Display', serif", padding: "32px 16px 48px", color: "#1c1917" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Lato:wght@300;400;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        a { text-decoration: none; color: inherit; }
        .card { transition: box-shadow .18s, transform .18s; }
        .card:hover { box-shadow: 0 6px 28px rgba(0,0,0,.10) !important; transform: translateY(-1px); }
        .pill { cursor: pointer; transition: all .13s; user-select: none; }
        .pill:hover { opacity: .85; }
        .slink { transition: opacity .13s, transform .13s; display: flex; align-items: center; justify-content: center; flex-direction: column; gap: 2px; }
        .slink:hover { opacity: .82; transform: translateY(-1px); }
        .chevron { transition: transform .2s; display: inline-block; }
        .chevron.open { transform: rotate(180deg); }
        @keyframes sd { from { opacity:0; transform:translateY(-5px); } to { opacity:1; transform:translateY(0); } }
        .sd { animation: sd .15s ease forwards; }
        input[type=range] { cursor: pointer; }
      `}</style>

      <div style={{ maxWidth: 620, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <h1 style={{ fontSize: 30, fontWeight: 700, color: "#1c1917", lineHeight: 1.2 }}>
            Car Finder de Camille
          </h1>
          <p style={{ fontFamily: "'Lato', sans-serif", fontStyle: "italic", fontSize: 14, color: "#e11d48", marginTop: 8 }}>
            pour mettre son cœur on fire 🔥
          </p>
          <p style={{ fontFamily: "'Lato', sans-serif", fontSize: 13, color: "#a8a29e", marginTop: 8 }}>
            Diesel · Toit ouvrant · {filtered.length} modèles sélectionnés
          </p>
        </div>

        {/* Filters */}
        <div style={{ background: "#fff", borderRadius: 20, padding: "22px 24px", marginBottom: 16, boxShadow: "0 2px 16px rgba(0,0,0,.07)" }}>
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap", marginBottom: 20 }}>
            {[
              { label: "Budget max", value: budget, set: setBudget, min: 6000, max: 14000, step: 500, fmt: (v) => `${v.toLocaleString("fr-FR")} €`, color: "#e11d48" },
              { label: "Kilométrage max", value: maxKm, set: setMaxKm, min: 50000, max: 150000, step: 5000, fmt: (v) => `${(v / 1000).toFixed(0)} 000 km`, color: "#6366f1" },
            ].map(({ label, value, set, min, max, step, fmt, color }) => (
              <div key={label} style={{ flex: 1, minWidth: 190 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ fontFamily: "'Lato', sans-serif", fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, color: "#a8a29e" }}>{label}</span>
                  <span style={{ fontFamily: "'Lato', sans-serif", fontSize: 14, fontWeight: 700, color }}>{fmt(value)}</span>
                </div>
                <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))} style={{ width: "100%", accentColor: color }} />
              </div>
            ))}
          </div>

          <div>
            <span style={{ fontFamily: "'Lato', sans-serif", fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, color: "#a8a29e", display: "block", marginBottom: 10 }}>Portes</span>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {[["tous", "Toutes"], ["3", "3 portes"], ["5", "5 portes / Sportback"]].map(([v, l]) => (
                <div key={v} className="pill" onClick={() => setDoors(v)} style={{ padding: "7px 16px", borderRadius: 50, fontSize: 13, fontFamily: "'Lato', sans-serif", fontWeight: doors === v ? 700 : 400, background: doors === v ? "#1c1917" : "#f5f5f4", color: doors === v ? "#fff" : "#78716c" }}>{l}</div>
              ))}
            </div>
          </div>
        </div>

        {/* ZFE */}
        <div style={{ background: "#fef9c3", border: "1px solid #fde047", borderRadius: 12, padding: "10px 16px", marginBottom: 16, fontFamily: "'Lato', sans-serif", fontSize: 13, color: "#713f12", display: "flex", gap: 8, alignItems: "flex-start" }}>
          <span>🚦</span>
          <span><strong>ZFE :</strong> Viser ≥ 2015 (Euro 6 / Crit'Air 2) pour rouler partout sans restrictions.</span>
        </div>

        {/* Info sites */}
        <div style={{ background: "#f0f9ff", border: "1px solid #bae6fd", borderRadius: 12, padding: "10px 16px", marginBottom: 20, fontFamily: "'Lato', sans-serif", fontSize: 12, color: "#0c4a6e", display: "flex", gap: 8, alignItems: "flex-start" }}>
          <span>ℹ️</span>
          <span><strong>LeBoncoin</strong> : filtres budget+km pré-remplis ✓ &nbsp;·&nbsp; <strong>L'Argus & LeParking</strong> : lien direct sur le modèle, filtrer à la main sur le site (aucun site FR ne supporte les filtres dans l'URL sauf LeBoncoin).</span>
        </div>

        {/* Cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {filtered.map((m, i) => {
            const isOpen = open === m.id;
            const hColor = m.heart === 5 ? "#e11d48" : m.heart === 4 ? "#f97316" : "#84cc16";

            return (
              <div key={m.id} className="card" style={{ background: "#fff", borderRadius: 18, overflow: "hidden", boxShadow: isOpen ? "0 8px 32px rgba(0,0,0,.12)" : "0 2px 10px rgba(0,0,0,.06)", border: isOpen ? "1.5px solid #e11d48" : "1.5px solid transparent" }}>

                <div onClick={() => setOpen(isOpen ? null : m.id)} style={{ padding: "17px 20px", display: "flex", alignItems: "center", gap: 14, cursor: "pointer" }}>
                  <div style={{ width: 30, height: 30, borderRadius: "50%", background: i < 3 ? medalBgs[i] : "#f5f5f4", display: "flex", alignItems: "center", justifyContent: "center", fontSize: i < 3 ? 16 : 12, fontFamily: "'Lato', sans-serif", fontWeight: 700, color: "#6b7280", flexShrink: 0 }}>
                    {i < 3 ? medals[i] : `#${i + 1}`}
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                      <span style={{ fontSize: 15, fontWeight: 700 }}>{m.brand} <span style={{ fontWeight: 400 }}>{m.model}</span></span>
                      {m.toitOuvrant && <span style={{ fontSize: 10, fontFamily: "'Lato', sans-serif", background: "#fef3c7", color: "#b45309", padding: "2px 8px", borderRadius: 50, fontWeight: 700, letterSpacing: 0.5, whiteSpace: "nowrap" }}>TOIT OUVRANT</span>}
                    </div>
                    <div style={{ fontFamily: "'Lato', sans-serif", fontSize: 12, color: "#a8a29e", marginTop: 3, display: "flex", gap: 10, flexWrap: "wrap" }}>
                      <span>📅 {m.years}</span>
                      <span>🚪 {m.portes.join("/")}p.</span>
                      <span>⚡ {m.engines[0]}</span>
                    </div>
                  </div>

                  <Dots count={m.heart} color={hColor} />
                  <span className={`chevron ${isOpen ? "open" : ""}`} style={{ color: "#d4d0cc", fontSize: 11, flexShrink: 0 }}>▼</span>
                </div>

                {isOpen && (
                  <div className="sd" style={{ borderTop: "1px solid #f5f5f4", padding: "18px 20px" }}>
                    {m.warning && (
                      <div style={{ background: "#fff7ed", border: "1px solid #fed7aa", borderRadius: 10, padding: "10px 14px", marginBottom: 12, fontFamily: "'Lato', sans-serif", fontSize: 13, color: "#9a3412" }}>
                        {m.warning}
                      </div>
                    )}
                    <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 10, padding: "10px 14px", marginBottom: 16, fontFamily: "'Lato', sans-serif", fontSize: 13, color: "#166534" }}>
                      💡 {m.tip}
                    </div>

                    <div style={{ marginBottom: 16 }}>
                      <div style={{ fontFamily: "'Lato', sans-serif", fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, color: "#a8a29e", marginBottom: 8 }}>Motorisations</div>
                      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                        {m.engines.map((e) => (
                          <span key={e} style={{ background: "#f5f5f4", borderRadius: 8, padding: "5px 12px", fontFamily: "'Lato', sans-serif", fontSize: 12, fontWeight: 700, color: "#44403c" }}>{e}</span>
                        ))}
                      </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8, marginBottom: 8 }}>
                      <a href={buildLbc(m, budget, maxKm)} target="_blank" rel="noopener noreferrer" className="slink"
                        style={{ background: "#ef4444", color: "#fff", borderRadius: 12, padding: "12px 6px" }}>
                        <span style={{ fontSize: 15 }}>🔴</span>
                        <span style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: 12 }}>LeBoncoin</span>
                        <span style={{ fontFamily: "'Lato', sans-serif", fontSize: 10, opacity: .85 }}>Filtres actifs ✓</span>
                      </a>

                      <a href={m.largus} target="_blank" rel="noopener noreferrer" className="slink"
                        style={{ background: "#f59e0b", color: "#fff", borderRadius: 12, padding: "12px 6px" }}>
                        <span style={{ fontSize: 15 }}>🟡</span>
                        <span style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: 12 }}>L'Argus</span>
                        <span style={{ fontFamily: "'Lato', sans-serif", fontSize: 10, opacity: .85 }}>Lien direct</span>
                      </a>

                      <a href={m.leparking} target="_blank" rel="noopener noreferrer" className="slink"
                        style={{ background: "#0ea5e9", color: "#fff", borderRadius: 12, padding: "12px 6px" }}>
                        <span style={{ fontSize: 15 }}>🔵</span>
                        <span style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: 12 }}>LeParking</span>
                        <span style={{ fontFamily: "'Lato', sans-serif", fontSize: 10, opacity: .85 }}>Agrégateur</span>
                      </a>
                    </div>

                    <button onClick={() => copyAll(m)} style={{ width: "100%", background: "#f5f5f4", border: "none", borderRadius: 12, padding: "11px", fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: 12, color: "#78716c", cursor: "pointer", transition: "background .13s" }}>
                      {copied === m.id ? "✅ Liens copiés !" : "📋 Copier les 3 liens"}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <p style={{ fontFamily: "'Lato', sans-serif", fontSize: 11, color: "#c4b5a5", textAlign: "center", marginTop: 28 }}>
          🔴 filtres actifs · 🟡 lien direct · 🔵 multi-sources agrégées
        </p>
      </div>
    </div>
  );
}
