import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
const Home = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 30;
      const y = (clientY / innerHeight - 0.5) * 30;
      hero.style.setProperty("--mx", `${x}px`);
      hero.style.setProperty("--my", `${y}px`);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          background: #020408;
          color: #e8eaf0;
          font-family: 'DM Sans', sans-serif;
          overflow-x: hidden;
        }

        :root {
          --grad1: #6c63ff;
          --grad2: #e040fb;
          --grad3: #00e5ff;
          --glass-bg: rgba(255,255,255,0.04);
          --glass-border: rgba(255,255,255,0.08);
        }

        /* HERO */
        .hero {
          --mx: 0px; --my: 0px;
          min-height: 100vh;
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          text-align: center; padding: 120px 24px 80px;
          position: relative; overflow: hidden;
          margin-top: 60px;
        }
        .hero-orb {
          position: absolute; border-radius: 50%;
          filter: blur(80px); pointer-events: none;
          transition: transform 0.1s linear;
        }
        .orb1 {
          width: 500px; height: 500px;
          background: radial-gradient(circle, rgba(108,99,255,0.3), transparent 70%);
          top: -100px; left: -100px;
          transform: translate(calc(var(--mx)*0.6), calc(var(--my)*0.6));
        }
        .orb2 {
          width: 400px; height: 400px;
          background: radial-gradient(circle, rgba(224,64,251,0.25), transparent 70%);
          bottom: 0; right: -100px;
          transform: translate(calc(var(--mx)*-0.4), calc(var(--my)*-0.4));
        }
        .orb3 {
          width: 300px; height: 300px;
          background: radial-gradient(circle, rgba(0,229,255,0.15), transparent 70%);
          top: 50%; left: 50%; transform: translate(-50%, -50%) translate(calc(var(--mx)*0.2), calc(var(--my)*0.2));
        }
        .hero-badge {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 6px 16px; border-radius: 100px;
          background: var(--glass-bg); border: 1px solid var(--glass-border);
          font-size: 13px; font-weight: 400; color: rgba(255,255,255,0.5);
          margin-bottom: 28px;
          animation: fadeUp 0.8s 0.2s cubic-bezier(0.16,1,0.3,1) both;
        }
        .badge-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: linear-gradient(135deg, var(--grad1), var(--grad2));
          animation: pulse 2s ease-in-out infinite;
        }
        @keyframes pulse { 0%,100%{opacity:1;} 50%{opacity:0.4;} }
        .hero-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(48px, 8vw, 96px);
          font-weight: 800; line-height: 0.95;
          letter-spacing: -3px; margin-bottom: 28px;
          animation: fadeUp 0.9s 0.35s cubic-bezier(0.16,1,0.3,1) both;
        }
        .hero-title span {
          background: linear-gradient(135deg, var(--grad1) 0%, var(--grad2) 50%, var(--grad3) 100%);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-size: 200%;
          animation: shimmer 4s ease-in-out infinite;
        }
        @keyframes shimmer { 0%,100%{background-position:0% 50%} 50%{background-position:100% 50%} }
        .hero-sub {
          font-size: 18px; font-weight: 300; color: rgba(255,255,255,0.45);
          max-width: 480px; line-height: 1.65;
          animation: fadeUp 1s 0.5s cubic-bezier(0.16,1,0.3,1) both;
        }
        .hero-actions {
          display: flex; gap: 16px; margin-top: 44px; flex-wrap: wrap; justify-content: center;
          animation: fadeUp 1s 0.65s cubic-bezier(0.16,1,0.3,1) both;
        }
        .btn-primary {
          padding: 14px 32px; border-radius: 100px; border: none;
          background: linear-gradient(135deg, var(--grad1), var(--grad2));
          color: #fff; font-size: 15px; font-weight: 500;
          cursor: pointer; text-decoration: none;
          box-shadow: 0 8px 32px rgba(108,99,255,0.35);
          transition: all 0.3s ease;
        }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 12px 40px rgba(108,99,255,0.5); }
        .btn-ghost {
          padding: 14px 32px; border-radius: 100px;
          background: var(--glass-bg); border: 1px solid var(--glass-border);
          color: rgba(255,255,255,0.7); font-size: 15px; font-weight: 400;
          cursor: pointer; text-decoration: none;
          transition: all 0.3s ease;
        }
        .btn-ghost:hover { background: rgba(255,255,255,0.08); color: #fff; }

        @keyframes fadeUp {
          from { opacity:0; transform: translateY(24px); }
          to   { opacity:1; transform: translateY(0); }
        }

        /* STATS */
        .stats {
          display: flex; justify-content: center; gap: 0;
          padding: 0 48px; margin-top: 80px;
          animation: fadeUp 1s 0.8s cubic-bezier(0.16,1,0.3,1) both;
        }
        .stat-card {
          flex: 1; max-width: 200px; padding: 32px 24px; text-align: center;
          border: 1px solid var(--glass-border);
          background: var(--glass-bg);
          backdrop-filter: blur(20px);
          transition: all 0.3s ease;
        }
        .stat-card:first-child { border-radius: 20px 0 0 20px; }
        .stat-card:last-child  { border-radius: 0 20px 20px 0; }
        .stat-card:not(:first-child) { border-left: none; }
        .stat-card:hover { background: rgba(255,255,255,0.07); transform: translateY(-4px); }
        .stat-num {
          font-family: 'Syne', sans-serif; font-size: 36px; font-weight: 800;
          background: linear-gradient(135deg, var(--grad1), var(--grad3));
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
        }
        .stat-label { font-size: 12px; color: rgba(255,255,255,0.4); margin-top: 6px; letter-spacing: 1px; text-transform: uppercase; }

        /* SECTIONS */
        .section { padding: 100px 48px; max-width: 1200px; margin: 0 auto; }
        .section-label {
          font-size: 12px; letter-spacing: 3px; text-transform: uppercase;
          color: rgba(108,99,255,0.8); font-weight: 500; margin-bottom: 16px;
        }
        .section-title {
          font-family: 'Syne', sans-serif; font-size: clamp(32px, 4vw, 52px);
          font-weight: 700; letter-spacing: -1.5px; line-height: 1.05; margin-bottom: 16px;
        }
        .section-sub { color: rgba(255,255,255,0.4); font-size: 16px; font-weight: 300; max-width: 480px; }

        /* FEATURE GRID */
        .feature-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px; margin-top: 56px; }
        .feature-card {
          padding: 32px; border-radius: 20px;
          background: var(--glass-bg); border: 1px solid var(--glass-border);
          backdrop-filter: blur(20px);
          transition: all 0.4s cubic-bezier(0.34,1.56,0.64,1);
          position: relative; overflow: hidden;
        }
        .feature-card::before {
          content: ''; position: absolute; inset: 0; border-radius: inherit;
          background: linear-gradient(135deg, rgba(108,99,255,0.08), transparent);
          opacity: 0; transition: opacity 0.3s;
        }
        .feature-card:hover { transform: translateY(-6px); border-color: rgba(108,99,255,0.3); }
        .feature-card:hover::before { opacity: 1; }
        .feature-icon {
          width: 48px; height: 48px; border-radius: 14px;
          background: linear-gradient(135deg, rgba(108,99,255,0.2), rgba(224,64,251,0.1));
          border: 1px solid rgba(108,99,255,0.2);
          display: flex; align-items: center; justify-content: center;
          font-size: 22px; margin-bottom: 20px;
        }
        .feature-title { font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 700; margin-bottom: 10px; }
        .feature-desc { font-size: 14px; color: rgba(255,255,255,0.45); line-height: 1.65; }

        /* FOOTER */
        .footer {
          border-top: 1px solid var(--glass-border);
          padding: 40px 48px; text-align: center;
          color: rgba(255,255,255,0.25); font-size: 13px;
        }

        @media (max-width: 1024px) {
          .hero { padding: 100px 24px 60px; }
          .section { padding: 80px 24px; }
          .stats { flex-wrap: wrap; gap: 12px; padding: 0 24px; }
          .stat-card { max-width: 160px; padding: 24px 16px; }
          .stat-card:first-child { border-radius: 20px; }
          .stat-card:last-child { border-radius: 20px; }
          .stat-card:not(:first-child) { border-left: 1px solid var(--glass-border); }
          .feature-grid { gap: 12px; }
          .footer { padding: 32px 24px; }
        }

        @media (max-width: 768px) {
          .hero {
            min-height: 80vh;
            padding: 100px 20px 40px;
            margin-top: 60px;
          }
          .hero-title { font-size: clamp(36px, 6vw, 60px); }
          .hero-sub { font-size: 15px; max-width: 100%; }
          .hero-actions { gap: 12px; margin-top: 32px; }
          .btn-primary, .btn-ghost { padding: 12px 24px; font-size: 13px; }
          .stats { margin-top: 60px; padding: 0 16px; gap: 8px; }
          .stat-card { max-width: 140px; padding: 20px 12px; }
          .stat-num { font-size: 28px; }
          .stat-label { font-size: 11px; }
          .section { padding: 60px 20px; }
          .section-title { font-size: clamp(24px, 4vw, 36px); }
          .feature-grid { grid-template-columns: 1fr; gap: 16px; margin-top: 40px; }
          .feature-card { padding: 24px; border-radius: 16px; }
          .footer { padding: 32px 20px; }
        }

        @media (max-width: 480px) {
          .hero {
            min-height: 70vh;
            padding: 80px 16px 30px;
            margin-top: 60px;
          }
          .hero-title { font-size: clamp(28px, 5vw, 44px); letter-spacing: -2px; }
          .hero-sub { font-size: 13px; line-height: 1.5; }
          .hero-badge { padding: 5px 12px; font-size: 11px; margin-bottom: 20px; }
          .hero-actions { flex-direction: column; gap: 10px; margin-top: 24px; }
          .btn-primary, .btn-ghost { padding: 11px 20px; font-size: 12px; width: 100%; }
          .stats {
            flex-direction: column;
            margin-top: 40px;
            gap: 8px;
            padding: 0 12px;
          }
          .stat-card {
            max-width: 100%;
            width: 100%;
            padding: 18px 16px;
            border-radius: 12px;
            border: 1px solid var(--glass-border) !important;
          }
          .stat-card:first-child { border-radius: 12px !important; }
          .stat-card:last-child { border-radius: 12px !important; }
          .stat-num { font-size: 24px; }
          .stat-label { font-size: 10px; margin-top: 4px; }
          .section { padding: 40px 16px; }
          .section-label { font-size: 11px; margin-bottom: 12px; }
          .section-title { font-size: clamp(20px, 4vw, 28px); margin-bottom: 12px; }
          .section-sub { font-size: 14px; }
          .feature-grid { gap: 12px; margin-top: 28px; }
          .feature-card { padding: 20px; border-radius: 14px; }
          .feature-icon { width: 40px; height: 40px; font-size: 18px; margin-bottom: 12px; }
          .feature-title { font-size: 15px; margin-bottom: 8px; }
          .feature-desc { font-size: 13px; }
          .footer { padding: 24px 16px; font-size: 12px; }
        }
      `}</style>

      {/* HERO */}
      <section className="hero" ref={heroRef}>
        <div className="hero-orb orb1" />
        <div className="hero-orb orb2" />
        <div className="hero-orb orb3" />

        <div className="hero-badge">
          <span className="badge-dot" />
          Available for opportunities
        </div>

        <h1 className="hero-title">
          Crafting Digital<br />
          <span>Experiences</span>
        </h1>

        <p className="hero-sub">
          A passionate developer building thoughtful interfaces,
          solving complex problems, and turning ideas into reality.
        </p>

        <div className="hero-actions">
          <a href="/projects" className="btn-primary">View Projects →</a>
          <a href="#" className="btn-ghost">Download CV</a>
        </div>

        <div className="stats">
          {[
            { num: "3+", label: "Years Exp." },
            { num: "24", label: "Projects" },
            { num: "12", label: "Clients" },
            { num: "99%", label: "Satisfaction" },
          ].map((s) => (
            <div className="stat-card" key={s.label}>
              <div className="stat-num">{s.num}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <div className="section">
        <div className="section-label">What I Do</div>
        <h2 className="section-title">Skills &amp;<br />Expertise</h2>
        <p className="section-sub">Focused on building clean, performant, and beautifully designed digital products.</p>

        <div className="feature-grid">
          {[
            { icon: "⚡", title: "Frontend Dev", desc: "React, Next.js, TypeScript — building fast, accessible UIs with pixel-perfect precision." },
            { icon: "🎨", title: "UI/UX Design", desc: "Figma to code. Crafting interfaces that are both beautiful and intuitive to use." },
            { icon: "🔧", title: "Backend Systems", desc: "Node.js, APIs, databases — architecting reliable systems that scale." },
            { icon: "🎓", title: "Academic Journey", desc: "From school to engineering degree — a foundation built on curiosity and excellence." },
            { icon: "📱", title: "Mobile First", desc: "Responsive design that looks stunning on every screen size and device." },
            { icon: "🚀", title: "Performance", desc: "Obsessed with speed, accessibility scores, and delivering lighthouse-perfect apps." },
          ].map((f) => (
            <div className="feature-card" key={f.title}>
              <div className="feature-icon">{f.icon}</div>
              <div className="feature-title">{f.title}</div>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <footer className="footer">
        © 2025 Portfolio · Built with passion &amp; caffeine
      </footer>
    </>
  );
};

export default Home;
