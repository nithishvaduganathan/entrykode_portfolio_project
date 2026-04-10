import { useEffect, useRef, useState } from "react";

import { Link } from "react-router-dom";

const educationData = [
  {
    id: "school",
    type: "SSLC",
    institution: "St. Xavier's Higher Secondary School",
    board: "Tamil Nadu State Board",
    year: "2018 – 2019",
    grade: "92.4%",
    subjects: ["Mathematics", "Science", "Social Studies", "English", "Tamil"],
    highlight: "School Topper · Science Club Lead",
    icon: "🏫",
    color: ["#6c63ff", "#00e5ff"],
  },
  {
    id: "hsc",
    type: "HSC",
    institution: "St. Xavier's Higher Secondary School",
    board: "Tamil Nadu State Board · Class XII",
    year: "2020 – 2021",
    grade: "94.8%",
    subjects: ["Physics", "Chemistry", "Mathematics", "Computer Science", "English"],
    highlight: "District Rank 12 · Best Student Award",
    icon: "📚",
    color: ["#e040fb", "#ff6584"],
  },
  {
    id: "college",
    type: "B.E / B.Tech",
    institution: "Anna University – College of Engineering",
    board: "Bachelor of Engineering · Computer Science",
    year: "2021 – 2025",
    grade: "8.9 CGPA",
    subjects: ["Data Structures", "OS", "DBMS", "Web Technology", "Machine Learning"],
    highlight: "Hackathon Winner · Research Paper Published",
    icon: "🎓",
    color: ["#00e5ff", "#6c63ff"],
  },
];

const EducationCard = ({ data, index }) => {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`edu-card ${visible ? "edu-card--visible" : ""}`}
      style={{ "--delay": `${index * 0.15}s`, "--c1": data.color[0], "--c2": data.color[1] }}
    >
      {/* Glow blob */}
      <div className="card-glow" />

      {/* Top row */}
      <div className="card-top">
        <div className="card-icon">{data.icon}</div>
        <div className="card-badge">{data.type}</div>
        <div className="card-year">{data.year}</div>
      </div>

      {/* Institution */}
      <h3 className="card-inst">{data.institution}</h3>
      <p className="card-board">{data.board}</p>

      {/* Grade */}
      <div className="card-grade-row">
        <div className="card-grade">
          <span className="grade-num">{data.grade}</span>
          <span className="grade-label">Score</span>
        </div>
        <div className="card-highlight">{data.highlight}</div>
      </div>

      {/* Subjects */}
      <div className="subject-list">
        {data.subjects.map((s) => (
          <span className="subject-pill" key={s}>{s}</span>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="card-bar" />
    </div>
  );
};

const Education = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 40;
      const y = (e.clientY / window.innerHeight - 0.5) * 40;
      hero.style.setProperty("--mx", `${x}px`);
      hero.style.setProperty("--my", `${y}px`);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }

        body {
          background: #02040a;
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

        /* ─── NAV ─── */
        .nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          display: flex; align-items: center; justify-content: space-between;
          padding: 20px 48px;
          background: rgba(2,4,10,0.65);
          backdrop-filter: blur(24px);
          border-bottom: 1px solid var(--glass-border);
          animation: slideDown 0.8s cubic-bezier(0.16,1,0.3,1) forwards;
        }
        @keyframes slideDown { from{transform:translateY(-100%);opacity:0} to{transform:translateY(0);opacity:1} }
        .nav-logo {
          font-family:'Syne',sans-serif; font-size:22px; font-weight:800;
          background:linear-gradient(135deg,var(--grad1),var(--grad2));
          -webkit-background-clip:text; -webkit-text-fill-color:transparent;
        }
        .nav-links { display:flex; gap:8px; align-items:center; }
        .nav-link {
          padding:9px 22px; border-radius:100px;
          font-size:14px; font-weight:500; cursor:pointer; text-decoration:none;
          transition:all .3s; color:rgba(255,255,255,0.55); border:1px solid transparent;
        }
        .nav-link:hover { color:#fff; background:var(--glass-bg); border-color:var(--glass-border); }
        .nav-link.active {
          color:#fff;
          background:linear-gradient(135deg,rgba(108,99,255,.25),rgba(224,64,251,.15));
          border-color:rgba(108,99,255,.4);
        }
        .nav-cta {
          padding:9px 24px; border-radius:100px; border:none;
          background:linear-gradient(135deg,var(--grad1),var(--grad2));
          color:#fff; font-size:14px; font-weight:500;
          cursor:pointer; text-decoration:none;
          box-shadow:0 0 20px rgba(108,99,255,.4); transition:all .3s;
        }
        .nav-cta:hover { transform:scale(1.04); box-shadow:0 0 32px rgba(108,99,255,.6); }

        /* ─── HERO ─── */
        .hero {
          --mx:0px; --my:0px;
          min-height: 60vh;
          display: flex; flex-direction:column; align-items:center; justify-content:center;
          text-align:center; padding:140px 24px 60px;
          position:relative; overflow:hidden;
        }
        .hero-orb { position:absolute; border-radius:50%; filter:blur(90px); pointer-events:none; }
        .orb1 {
          width:600px; height:600px;
          background:radial-gradient(circle,rgba(108,99,255,.28),transparent 70%);
          top:-200px; left:-150px;
          transform:translate(calc(var(--mx)*.5),calc(var(--my)*.5));
          transition:transform .15s linear;
        }
        .orb2 {
          width:450px; height:450px;
          background:radial-gradient(circle,rgba(0,229,255,.18),transparent 70%);
          bottom:-100px; right:-100px;
          transform:translate(calc(var(--mx)*-.4),calc(var(--my)*-.4));
          transition:transform .15s linear;
        }
        .orb3 {
          width:350px; height:350px;
          background:radial-gradient(circle,rgba(224,64,251,.2),transparent 70%);
          top:40%; left:55%;
          transform:translate(-50%,-50%) translate(calc(var(--mx)*.25),calc(var(--my)*.25));
          transition:transform .15s linear;
        }

        .hero-eyebrow {
          display:inline-flex; align-items:center; gap:8px;
          padding:5px 14px; border-radius:100px;
          background:var(--glass-bg); border:1px solid var(--glass-border);
          font-size:12px; letter-spacing:3px; text-transform:uppercase;
          color:rgba(255,255,255,.45); margin-bottom:24px;
          animation:fadeUp .8s .2s cubic-bezier(0.16,1,.3,1) both;
        }
        .hero-dot {
          width:6px; height:6px; border-radius:50%;
          background:linear-gradient(135deg,var(--grad1),var(--grad3));
          animation:blink 2s ease-in-out infinite;
        }
        @keyframes blink{0%,100%{opacity:1}50%{opacity:.3}}

        .hero-title {
          font-family:'Syne',sans-serif;
          font-size:clamp(44px,7vw,88px);
          font-weight:800; line-height:.92; letter-spacing:-3px;
          margin-bottom:20px;
          animation:fadeUp .9s .35s cubic-bezier(0.16,1,.3,1) both;
        }
        .hero-title .grad {
          background:linear-gradient(135deg,var(--grad1) 0%,var(--grad2) 50%,var(--grad3) 100%);
          -webkit-background-clip:text; -webkit-text-fill-color:transparent;
          background-size:200%;
          animation:shimmer 4s ease-in-out infinite;
        }
        @keyframes shimmer{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}

        .hero-sub {
          font-size:17px; font-weight:300; color:rgba(255,255,255,.4);
          max-width:460px; line-height:1.7;
          animation:fadeUp 1s .5s cubic-bezier(0.16,1,.3,1) both;
        }

        @keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}

        /* ─── TIMELINE CONNECTOR ─── */
        .timeline-section {
          max-width:1100px; margin:0 auto; padding:40px 48px 100px;
          position:relative;
        }
        .timeline-label {
          font-size:11px; letter-spacing:4px; text-transform:uppercase;
          color:rgba(108,99,255,.8); font-weight:500; margin-bottom:12px;
          animation:fadeUp .8s .6s cubic-bezier(0.16,1,.3,1) both;
        }
        .timeline-heading {
          font-family:'Syne',sans-serif; font-size:clamp(28px,3.5vw,44px);
          font-weight:700; letter-spacing:-1.5px; margin-bottom:60px;
          animation:fadeUp .9s .7s cubic-bezier(0.16,1,.3,1) both;
        }

        /* vertical spine */
        .spine {
          position:absolute; left:calc(48px + 28px); top:130px; bottom:120px; width:2px;
          background:linear-gradient(to bottom, rgba(108,99,255,.6),rgba(224,64,251,.4),rgba(0,229,255,.2));
        }
        .spine-dot {
          position:absolute; left:50%; transform:translateX(-50%);
          width:10px; height:10px; border-radius:50%;
          background:linear-gradient(135deg,var(--grad1),var(--grad2));
          box-shadow:0 0 12px rgba(108,99,255,.8);
        }
        .spine-dot:nth-child(1){top:0%}
        .spine-dot:nth-child(2){top:50%}
        .spine-dot:nth-child(3){top:100%}

        /* ─── EDU CARD ─── */
        .cards-wrap {
          display:flex; flex-direction:column; gap:28px;
          padding-left:80px;
        }
        .edu-card {
          position:relative; padding:36px;
          border-radius:24px;
          background:var(--glass-bg);
          border:1px solid var(--glass-border);
          backdrop-filter:blur(24px);
          overflow:hidden;
          opacity:0; transform:translateX(40px);
          transition: opacity .7s calc(var(--delay,.1s)) cubic-bezier(0.16,1,.3,1),
                      transform .7s calc(var(--delay,.1s)) cubic-bezier(0.16,1,.3,1),
                      border-color .3s, box-shadow .3s;
        }
        .edu-card--visible { opacity:1; transform:translateX(0); }
        .edu-card:hover {
          border-color:rgba(108,99,255,.35);
          box-shadow:0 20px 60px rgba(108,99,255,.12);
        }

        /* glow behind card */
        .card-glow {
          position:absolute; top:-60px; right:-60px;
          width:220px; height:220px; border-radius:50%;
          background:radial-gradient(circle,rgba(var(--c1-rgb,.2),0.18),transparent 70%);
          background:radial-gradient(circle, color-mix(in srgb,var(--c1) 20%,transparent), transparent 70%);
          pointer-events:none; transition:opacity .3s;
        }
        .edu-card:hover .card-glow { opacity:1.4; }

        .card-top {
          display:flex; align-items:center; gap:12px; margin-bottom:20px;
          flex-wrap:wrap;
        }
        .card-icon {
          width:48px; height:48px; border-radius:14px;
          background:linear-gradient(135deg,color-mix(in srgb,var(--c1) 25%,transparent),color-mix(in srgb,var(--c2) 15%,transparent));
          border:1px solid color-mix(in srgb,var(--c1) 30%,transparent);
          display:flex; align-items:center; justify-content:center; font-size:22px;
          flex-shrink:0;
        }
        .card-badge {
          padding:4px 14px; border-radius:100px;
          background:linear-gradient(135deg,color-mix(in srgb,var(--c1) 20%,transparent),color-mix(in srgb,var(--c2) 10%,transparent));
          border:1px solid color-mix(in srgb,var(--c1) 30%,transparent);
          font-size:11px; letter-spacing:2px; text-transform:uppercase;
          color:color-mix(in srgb,var(--c1) 90%,#fff);
          font-weight:500;
        }
        .card-year {
          margin-left:auto; font-size:13px;
          color:rgba(255,255,255,.35); font-weight:300;
        }

        .card-inst {
          font-family:'Syne',sans-serif; font-size:22px; font-weight:700;
          letter-spacing:-0.5px; margin-bottom:6px;
        }
        .card-board { font-size:14px; color:rgba(255,255,255,.4); margin-bottom:24px; }

        .card-grade-row {
          display:flex; align-items:center; justify-content:space-between;
          margin-bottom:24px; flex-wrap:wrap; gap:12px;
        }
        .card-grade {
          display:flex; flex-direction:column; gap:2px;
        }
        .grade-num {
          font-family:'Syne',sans-serif; font-size:36px; font-weight:800;
          background:linear-gradient(135deg,var(--c1),var(--c2));
          -webkit-background-clip:text; -webkit-text-fill-color:transparent;
          line-height:1;
        }
        .grade-label {
          font-size:11px; letter-spacing:2px; text-transform:uppercase;
          color:rgba(255,255,255,.3);
        }
        .card-highlight {
          padding:8px 16px; border-radius:12px;
          background:rgba(255,255,255,.04); border:1px solid var(--glass-border);
          font-size:13px; color:rgba(255,255,255,.55); font-style:italic;
        }

        .subject-list { display:flex; flex-wrap:wrap; gap:8px; }
        .subject-pill {
          padding:5px 14px; border-radius:100px;
          background:rgba(255,255,255,.05);
          border:1px solid var(--glass-border);
          font-size:12px; color:rgba(255,255,255,.5);
          transition:all .25s;
        }
        .subject-pill:hover {
          background:rgba(108,99,255,.15); border-color:rgba(108,99,255,.3);
          color:rgba(255,255,255,.8);
        }

        /* colored bottom bar */
        .card-bar {
          position:absolute; bottom:0; left:0; right:0; height:3px;
          background:linear-gradient(90deg,var(--c1),var(--c2));
          transform:scaleX(0); transform-origin:left;
          transition:transform .5s cubic-bezier(0.34,1.56,.64,1);
        }
        .edu-card:hover .card-bar { transform:scaleX(1); }

        /* ─── ACHIEVEMENTS ─── */
        .achieve-section {
          max-width:1100px; margin:0 auto; padding:20px 48px 100px;
        }
        .achieve-grid {
          display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
          gap:16px; margin-top:40px;
        }
        .achieve-card {
          padding:28px; border-radius:20px;
          background:var(--glass-bg); border:1px solid var(--glass-border);
          backdrop-filter:blur(20px); text-align:center;
          transition:all .35s cubic-bezier(0.34,1.56,.64,1);
        }
        .achieve-card:hover { transform:translateY(-6px); border-color:rgba(108,99,255,.3); }
        .achieve-num {
          font-family:'Syne',sans-serif; font-size:40px; font-weight:800;
          background:linear-gradient(135deg,var(--grad1),var(--grad3));
          -webkit-background-clip:text; -webkit-text-fill-color:transparent;
        }
        .achieve-label { font-size:13px; color:rgba(255,255,255,.4); margin-top:6px; }

        /* ─── FOOTER ─── */
        .footer {
          border-top:1px solid var(--glass-border);
          padding:40px 48px; text-align:center;
          color:rgba(255,255,255,.2); font-size:13px;
        }

        @media(max-width:680px){
          .nav{padding:16px 20px;}
          .nav-links .nav-link:not(.active){display:none;}
          .timeline-section,.achieve-section{padding:40px 20px 60px;}
          .cards-wrap{padding-left:0;}
          .spine{display:none;}
          .card-grade-row{flex-direction:column;align-items:flex-start;}
        }
      `}</style>

      {/* NAV */}
      <nav className="nav">
        <div className="nav-logo">Portfolio</div>
        <div className="nav-links">

          <a href="/" className="nav-link">Home</a>
          <a href="/education" className="nav-link active">Education</a>
          <a href="#" className="nav-link">Projects</a>
          <a href="#" className="nav-link">Contact</a>
        </div>
        <a href="#" className="nav-cta">Let's Talk →</a>
=======
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/education" className="nav-link active">Education</Link>
          <Link to="/projects" className="nav-link">Projects</Link>
          <Link to="#" className="nav-link">Contact</Link>
        </div>
        <Link to="#" className="nav-cta">Let's Talk →</Link>
>>>>>>> 9f55fc0 (Add project detail pages and route updates)
      </nav>

      {/* HERO */}
      <section className="hero" ref={heroRef}>
        <div className="hero-orb orb1" />
        <div className="hero-orb orb2" />
        <div className="hero-orb orb3" />

        <div className="hero-eyebrow">
          <span className="hero-dot" />
          Academic Journey
        </div>

        <h1 className="hero-title">
          Built on a<br />
          <span className="grad">Foundation</span><br />
          of Learning
        </h1>

        <p className="hero-sub">
          Every milestone — from school corridors to university lecture halls —
          shaped the developer I am today.
        </p>
      </section>

      {/* TIMELINE */}
      <div className="timeline-section">
        <div className="timeline-label">Education</div>
        <h2 className="timeline-heading">Academic Milestones</h2>

        <div className="spine">
          <div className="spine-dot" />
          <div className="spine-dot" />
          <div className="spine-dot" />
        </div>

        <div className="cards-wrap">
          {educationData.map((d, i) => (
            <EducationCard key={d.id} data={d} index={i} />
          ))}
        </div>
      </div>

      {/* ACHIEVEMENTS */}
      <div className="achieve-section">
        <div className="timeline-label">Overview</div>
        <h2 className="timeline-heading" style={{ marginBottom: "0" }}>
          By the Numbers
        </h2>
        <div className="achieve-grid">
          {[
            { num: "10+", label: "Years of Education" },
            { num: "94%", label: "Avg. Academic Score" },
            { num: "8.9", label: "CGPA (Degree)" },
            { num: "5+", label: "Awards & Honours" },
          ].map((a) => (
            <div className="achieve-card" key={a.label}>
              <div className="achieve-num">{a.num}</div>
              <div className="achieve-label">{a.label}</div>
            </div>
          ))}
        </div>
      </div>

      <footer className="footer">
        © 2025 Portfolio · Education Page
      </footer>
    </>
  );
};

export default Education;