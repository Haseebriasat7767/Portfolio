import Button from "./Button";
import Eyebrow from "./Eyebrow";

type Project = { title: string; tag: string; gradient: string; url?: string };

const PROJECTS: Project[] = [
  {
    title: "Aurelia Ridge",
    tag: "Real-time 3D property experience",
    gradient: "linear-gradient(135deg,#7c5cff,#35e0c9)",
    url: "https://www.aureliaridge.site/",
  },
  {
    title: "ComplyLens AI",
    tag: "SOC 2 / ISO 27001 readiness software",
    gradient: "linear-gradient(135deg,#35e0c9,#3d7bff)",
    url: "https://complense.vercel.app/",
  },
  {
    title: "Aurelia House",
    tag: "3D residence site with interactive model",
    gradient: "linear-gradient(135deg,#ff5ca8,#7c5cff)",
    url: "https://vbi-rust.vercel.app/",
  },
  {
    title: "3D Car Website",
    tag: "Interactive 3D car showcase",
    gradient: "linear-gradient(135deg,#ffb648,#ff5ca8)",
    url: "https://car-3d-website.vercel.app/",
  },
  {
    title: "AURELIS",
    tag: "3D luxury watch customizer",
    gradient: "linear-gradient(135deg,#3d7bff,#7c5cff)",
    url: "https://watch-websites-topaz.vercel.app/",
  },
  {
    title: "Aurelia Tower",
    tag: "Waterfront development concept site",
    gradient: "linear-gradient(135deg,#35e0c9,#ffb648)",
    url: "https://realestatedecade.vercel.app/",
  },
  {
    title: "VÉLORA Dubai",
    tag: "Luxury real-estate WebGL experience",
    gradient: "linear-gradient(135deg,#7c5cff,#ff5ca8)",
    url: "https://btdk.vercel.app/",
  },
  {
    title: "Luxury Lead Machine",
    tag: "Real-estate showroom & lead generation",
    gradient: "linear-gradient(135deg,#3d7bff,#35e0c9)",
    url: "https://liveweb-delta.vercel.app/",
  },
  {
    title: "FinAgent AI",
    tag: "Agentic AI financial operations",
    gradient: "linear-gradient(135deg,#ffb648,#3d7bff)",
    url: "https://finagent-ai-mauve.vercel.app/",
  },
  {
    title: "Haseeb AI",
    tag: "Private AI operator",
    gradient: "linear-gradient(135deg,#35e0c9,#7c5cff)",
    url: "https://github.com/Haseebriasat7767/Ai-Agent-",
  },
  {
    title: "Mindeay",
    tag: "AI agents that run companies",
    gradient: "linear-gradient(135deg,#ff5ca8,#ffb648)",
    url: "https://github.com/Haseebriasat7767/Mindeay",
  },
  {
    title: "ClipGenius AI",
    tag: "AI tool for video clips",
    gradient: "linear-gradient(135deg,#7c5cff,#35e0c9)",
    url: "https://github.com/Haseebriasat7767/ClipGenius-AI",
  },
  {
    title: "LocalProof",
    tag: "AI review manager for local businesses",
    gradient: "linear-gradient(135deg,#3d7bff,#ff5ca8)",
    url: "https://localproof12.vercel.app/",
  },
  {
    title: "PulseTeam",
    tag: "Remote team wellness SaaS",
    gradient: "linear-gradient(135deg,#35e0c9,#ffb648)",
    url: "https://github.com/Haseebriasat7767/Pulseteam",
  },
  {
    title: "FinEdge",
    tag: "Financial app",
    gradient: "linear-gradient(135deg,#ffb648,#7c5cff)",
    url: "https://fin-edge-eta.vercel.app/",
  },
  {
    title: "finhub",
    tag: "Financial app",
    gradient: "linear-gradient(135deg,#7c5cff,#3d7bff)",
    url: "https://github.com/Haseebriasat7767/finhub",
  },
  {
    title: "3CAT Beverage",
    tag: "Handcrafted beverage brand website",
    gradient: "linear-gradient(135deg,#ff5ca8,#35e0c9)",
    url: "https://3cat.vercel.app/",
  },
  {
    title: "Car Garage",
    tag: "Auto service website, Dubai",
    gradient: "linear-gradient(135deg,#3d7bff,#ffb648)",
    url: "https://carwebsite-dusky-gamma.vercel.app/",
  },
  {
    title: "Primecrest Garage",
    tag: "Luxury car repair, Dubai",
    gradient: "linear-gradient(135deg,#35e0c9,#ff5ca8)",
    url: "https://primecrest.vercel.app/",
  },
  {
    title: "Open",
    tag: "Early-stage repository",
    gradient: "linear-gradient(135deg,#7c5cff,#ffb648)",
    url: "https://github.com/Haseebriasat7767/Open",
  },
  {
    title: "Localproof",
    tag: "Empty repository",
    gradient: "linear-gradient(135deg,#3d7bff,#35e0c9)",
    url: "https://github.com/Haseebriasat7767/Localproof",
  },
  {
    title: "Localproof 1",
    tag: "Early-stage repository",
    gradient: "linear-gradient(135deg,#ff5ca8,#3d7bff)",
    url: "https://github.com/Haseebriasat7767/Localproof1",
  },
  {
    title: "Haseeb",
    tag: "Personal repository",
    gradient: "linear-gradient(135deg,#35e0c9,#7c5cff)",
    url: "https://github.com/Haseebriasat7767/Haseeb-",
  },
];

export default function Work() {
  return (
    <section id="work" style={{ background: "var(--bg-soft)", position: "relative" }}>
      <div className="blueprint-grid"></div>
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 20, marginBottom: 48 }}>
          <div>
            <Eyebrow>Selected work</Eyebrow>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 800, letterSpacing: "-0.02em", marginTop: 16, maxWidth: 560 }}>
              Projects that turned visitors into customers.
            </h2>
          </div>
          <Button variant="ghost" asLink href="#contact">
            Start your project →
          </Button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }} className="work-grid">
          {PROJECTS.map((p, i) => {
            const CardTag = p.url ? "a" : "div";
            return (
              <CardTag
                key={p.title}
                {...(p.url ? { href: p.url, target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`work-card card stagger-${(i % 5) + 1} animate-slide-up`}
                style={{ borderRadius: 20, overflow: "hidden", border: "1px solid var(--border-accent)", display: "block" }}
              >
                <div
                  style={{
                    height: 220,
                    background: p.gradient,
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.25), transparent 60%)",
                    }}
                  />
                  <span style={{ fontSize: 42, fontWeight: 900, color: "rgba(255,255,255,0.9)", letterSpacing: "-0.03em" }}>
                    {p.title.split(" ")[0][0]}
                    {p.title.split(" ")[1]?.[0] ?? ""}
                  </span>
                </div>
                <div style={{ padding: "20px 22px", background: "var(--panel)" }}>
                  <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 4 }}>
                    {p.title}
                    {p.url && <span style={{ color: "var(--accent-2)", marginLeft: 6, fontSize: 14 }}>↗</span>}
                  </h3>
                  <p style={{ fontSize: 13.5, color: "var(--muted)" }}>{p.tag}</p>
                </div>
              </CardTag>
            );
          })}
        </div>
      </div>

      <style>{`
        .work-card {
          transition: transform var(--transition-base), box-shadow var(--transition-base), border-color var(--transition-base);
          background: var(--panel);
        }
        .work-card:hover {
          transform: translateY(-8px) scale(1.01);
          box-shadow: 0 24px 60px rgba(0,0,0,0.4);
          border-color: rgba(53, 224, 201, 0.2);
        }
        @media (max-width: 900px) {
          .work-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          .work-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
