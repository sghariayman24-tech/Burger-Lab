import  { useState, useEffect, useCallback } from "react";


const SPECIMENS = [
  {
    id: 1,
    code: "N°01",
    name: "The Original",
    category: "CLASSICS",
    formula: ["Beef 180g", "Aged Cheddar", "House Serum", "Pickles"],
    heat: 1,
    price: "24 DT",
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    code: "N°02",
    name: "Smokehouse",
    category: "CLASSICS",
    formula: ["Beef 180g", "Smoked Bacon", "BBQ Compound", "Onion Ring"],
    heat: 2,
    price: "27 DT",
    img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    code: "N°07",
    name: "Inferno X",
    category: "SIGNATURE LAB",
    formula: ["Beef 180g", "Ghost Pepper Jam", "Jalapeño", "Pepper Jack"],
    heat: 5,
    price: "31 DT",
    img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    code: "N°09",
    name: "Truffle Protocol",
    category: "SIGNATURE LAB",
    formula: ["Beef 180g", "Truffle Aioli", "Mushroom", "Gruyère"],
    heat: 1,
    price: "34 DT",
    img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    code: "N°11",
    name: "Double Helix",
    category: "SIGNATURE LAB",
    formula: ["Beef 2×140g", "Cheddar ×2", "Secret Serum Sauce"],
    heat: 3,
    price: "36 DT",
    img: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    code: "N°14",
    name: "Green Synthesis",
    category: "VEGAN LAB",
    formula: ["Plant Patty", "Avocado", "Vegan Cheese", "Chipotle Mayo"],
    heat: 2,
    price: "28 DT",
    img: "https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 7,
    code: "N°15",
    name: "Beet Reaction",
    category: "VEGAN LAB",
    formula: ["Beet Patty", "Hummus", "Arugula", "Tahini"],
    heat: 1,
    price: "26 DT",
    img: "https://images.unsplash.com/photo-1607013251379-e6eecfffe234?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 8,
    code: "N°20",
    name: "Lab Fries",
    category: "SIDES",
    formula: ["Potato", "Lab Salt", "Paprika Dust"],
    heat: 1,
    price: "9 DT",
    img: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 9,
    code: "N°21",
    name: "Specimen Rings",
    category: "SIDES",
    formula: ["Battered Onion", "Dip Serum"],
    heat: 1,
    price: "11 DT",
    img: "https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 10,
    code: "N°22",
    name: "Milkshake Sample",
    category: "SIDES",
    formula: ["Vanilla", "Malt", "Whipped Compound"],
    heat: 0,
    price: "13 DT",
    img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=900&q=80",
  },
];

const FILTERS = ["ALL", "CLASSICS", "SIGNATURE LAB", "VEGAN LAB", "SIDES"];

function HeatGauge({ level }) {
  return (
    <div className="bl-gauge" aria-label={`Heat level ${level} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={`bl-gauge-cell ${i < level ? "filled" : ""}`} />
      ))}
    </div>
  );
}

export default function Menu() {
  const [filter, setFilter] = useState("ALL");
  const [active, setActive] = useState(null);

  const close = useCallback(() => setActive(null), []);

  useEffect(() => {
    if (!active) return;
    const onKey = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, close]);

  const items =
    filter === "ALL" ? SPECIMENS : SPECIMENS.filter((s) => s.category === filter);

  return (
    <div className="bl-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=IBM+Plex+Mono:wght@400;500;600&family=Work+Sans:wght@400;500;600&display=swap');

        .bl-root {
          --bg: #FFFFFF;
          --panel: #FAF7F2;
          --panel-2: #F1EAE0;
          --line: #E3DACB;
          --flame: #FF5A1F;
          --amber: #F2B705;
          --paper: #201811;
          --muted: #7C7061;
          font-family: 'Work Sans', sans-serif;
          color: var(--paper);
          padding: 64px 24px 96px;
          background: var(--bg);
          min-height: 100vh;
          box-sizing: border-box;
        }
        .bl-root * { box-sizing: border-box; }

        .bl-hero { max-width: 1180px; margin: 0 auto 48px; }
        .bl-eyebrow {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px;
          letter-spacing: 3px;
          color: var(--flame);
          margin: 0 0 10px;
        }
        .bl-title {
          font-family: 'Anton', sans-serif;
          font-weight: 400;
          font-size: clamp(48px, 9vw, 104px);
          line-height: 0.92;
          letter-spacing: 1px;
          margin: 0;
          text-transform: uppercase;
        }
        .bl-title span { color: var(--flame); }
        .bl-sub {
          font-size: 15px;
          color: var(--muted);
          max-width: 480px;
          margin: 18px 0 0;
          line-height: 1.6;
        }

        .bl-filters {
          max-width: 1180px;
          margin: 0 auto 40px;
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          border-top: 1px solid var(--line);
          border-bottom: 1px solid var(--line);
          padding: 16px 0;
        }
        .bl-filter-btn {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px;
          letter-spacing: 1.5px;
          padding: 9px 16px;
          border-radius: 999px;
          border: 1px solid var(--line);
          background: transparent;
          color: var(--muted);
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .bl-filter-btn:hover { border-color: var(--flame); color: var(--paper); }
        .bl-filter-btn:focus-visible { outline: 2px solid var(--amber); outline-offset: 2px; }
        .bl-filter-btn.active {
          background: var(--flame);
          border-color: var(--flame);
          color: #17140F;
          font-weight: 600;
        }

        .bl-grid {
          max-width: 1180px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
        }
        @media (max-width: 900px) { .bl-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 560px) { .bl-grid { grid-template-columns: 1fr; } }

        .bl-card {
          position: relative;
          background: var(--panel);
          border: 1px solid var(--line);
          border-radius: 4px;
          padding: 0;
          text-align: left;
          cursor: pointer;
          color: inherit;
          font-family: inherit;
          overflow: hidden;
          transition: border-color 0.25s ease, transform 0.25s ease;
        }
        .bl-card:hover, .bl-card:focus-visible {
          border-color: var(--flame);
          transform: translateY(-3px);
          outline: none;
        }

        .bl-card-tag {
          position: absolute;
          top: 12px;
          left: 12px;
          z-index: 2;
          background: var(--amber);
          color: #17140F;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 1px;
          padding: 4px 9px;
          transform: rotate(-3deg);
          box-shadow: 0 2px 6px rgba(0,0,0,0.35);
        }

        .bl-card-imgwrap { position: relative; height: 220px; overflow: hidden; }
        .bl-card-img {
          width: 100%; height: 100%; object-fit: cover;
          display: block;
          filter: saturate(1.05) contrast(1.03);
          transition: transform 0.5s ease;
        }
        .bl-card:hover .bl-card-img { transform: scale(1.07); }
        .bl-card-imgwrap::after {
          content: "";
          position: absolute; inset: 0;
          background: linear-gradient(180deg, transparent 55%, rgba(30,20,12,0.92) 100%);
        }

        .bl-card-body { padding: 16px 16px 18px; }
        .bl-card-name {
          font-family: 'Anton', sans-serif;
          font-weight: 400;
          font-size: 22px;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          margin: 0 0 8px;
        }
        .bl-card-formula {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11.5px;
          color: var(--muted);
          line-height: 1.7;
          margin: 0 0 12px;
        }
        .bl-card-foot {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .bl-price {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 13px;
          color: var(--flame);
        }

        .bl-gauge { display: flex; gap: 3px; }
        .bl-gauge-cell {
          width: 6px; height: 12px;
          background: var(--line);
          border-radius: 1px;
        }
        .bl-gauge-cell.filled { background: var(--flame); }

        /* Lightbox */
        .bl-overlay {
          position: fixed; inset: 0;
          background: rgba(18,12,7,0.9);
          backdrop-filter: blur(3px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 50;
          padding: 24px;
          animation: bl-fade 0.2s ease;
        }
        @keyframes bl-fade { from { opacity: 0; } to { opacity: 1; } }

        .bl-modal {
          background: var(--panel);
          border: 1px solid var(--line);
          border-radius: 6px;
          max-width: 880px;
          width: 100%;
          max-height: 88vh;
          overflow: auto;
          display: grid;
          grid-template-columns: 1.1fr 1fr;
        }
        @media (max-width: 680px) { .bl-modal { grid-template-columns: 1fr; } }

        .bl-modal-img { width: 100%; height: 100%; min-height: 260px; object-fit: cover; }
        .bl-modal-info { padding: 28px; position: relative; }
        .bl-close {
          position: absolute; top: 14px; right: 14px;
          width: 32px; height: 32px;
          border-radius: 50%;
          border: 1px solid var(--line);
          background: var(--panel-2);
          color: var(--paper);
          cursor: pointer;
          font-size: 16px;
          line-height: 1;
        }
        .bl-close:hover { border-color: var(--flame); color: var(--flame); }
        .bl-modal-tag {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px;
          color: var(--amber);
          letter-spacing: 2px;
        }
        .bl-modal-name {
          font-family: 'Anton', sans-serif;
          font-size: 34px;
          text-transform: uppercase;
          margin: 8px 0 18px;
        }
        .bl-modal-label {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px;
          color: var(--muted);
          letter-spacing: 1.5px;
          margin: 18px 0 8px;
        }
        .bl-modal-formula { list-style: none; padding: 0; margin: 0; }
        .bl-modal-formula li {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 13px;
          padding: 7px 0;
          border-bottom: 1px dashed var(--line);
        }
        .bl-modal-price {
          font-family: 'Anton', sans-serif;
          font-size: 24px;
          color: var(--flame);
          margin-top: 20px;
        }
      `}</style>

      <div className="bl-hero">
       <center>        <h1 className="bl-title">
          Menu
        </h1>
        </center>

        <p className="bl-sub">
          Every burger that leaves the lab is logged: formula, heat reading,
          batch code. Browse the specimens below.
        </p>
      </div>

      <div className="bl-filters" role="tablist" aria-label="Filter specimens by category">
        {FILTERS.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={filter === f}
            className={`bl-filter-btn ${filter === f ? "active" : ""}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="bl-grid">
        {items.map((s) => (
          <button
            key={s.id}
            className="bl-card"
            onClick={() => setActive(s)}
            aria-label={`View specimen ${s.name}`}
          >
            <span className="bl-card-tag">{s.code}</span>
            <div className="bl-card-imgwrap">
              <img className="bl-card-img" src={s.img} alt={s.name} loading="lazy" />
            </div>
            <div className="bl-card-body">
              <h3 className="bl-card-name">{s.name}</h3>
              <p className="bl-card-formula">{s.formula.join(" + ")}</p>
              <div className="bl-card-foot">
                <span className="bl-price">{s.price}</span>
                <HeatGauge level={s.heat} />
              </div>
            </div>
          </button>
        ))}
      </div>

      {active && (
        <div
          className="bl-overlay"
          onClick={(e) => e.target === e.currentTarget && close()}
        >
          <div className="bl-modal">
            <img className="bl-modal-img" src={active.img} alt={active.name} />
            <div className="bl-modal-info">
              <button className="bl-close" onClick={close} aria-label="Close">
                ×
              </button>
              <p className="bl-modal-tag">SPECIMEN {active.code} — {active.category}</p>
              <h2 className="bl-modal-name">{active.name}</h2>

              <p className="bl-modal-label">FORMULA</p>
              <ul className="bl-modal-formula">
                {active.formula.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>

              <p className="bl-modal-label">HEAT READING</p>
              <HeatGauge level={active.heat} />

              <p className="bl-modal-price">{active.price}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
