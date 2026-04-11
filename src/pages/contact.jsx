import React, { useRef } from "react";
import { Link } from "react-router-dom";

const Contact = () => {
  const heroRef = useRef(null);
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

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

        /* Hero Section */
        .contact-hero {
          min-height: 60vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 120px 24px 60px;
          position: relative;
          overflow: hidden;
          margin-top: 60px;
        }

        .hero-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
        }

        .orb1 {
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(108, 99, 255, 0.3), transparent 70%);
          top: -100px;
          left: -100px;
        }

        .orb2 {
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(224, 64, 251, 0.25), transparent 70%);
          bottom: 0;
          right: -100px;
        }

        .contact-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(40px, 6vw, 64px);
          font-weight: 800;
          line-height: 1;
          letter-spacing: -2px;
          margin-bottom: 20px;
          animation: fadeUp 0.8s 0.2s cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        .contact-title span {
          background: linear-gradient(135deg, var(--grad1) 0%, var(--grad2) 50%, var(--grad3) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .contact-subtitle {
          font-size: 18px;
          font-weight: 300;
          color: rgba(255, 255, 255, 0.45);
          max-width: 480px;
          line-height: 1.65;
          animation: fadeUp 0.9s 0.35s cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        /* Main Content */
        .contact-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 60px 24px;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: start;
        }

        /* Contact Form */
        .contact-form {
          animation: fadeUp 0.9s 0.4s cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        .form-group {
          margin-bottom: 28px;
        }

        .form-label {
          display: block;
          font-size: 14px;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.7);
          margin-bottom: 10px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .form-input,
        .form-textarea {
          width: 100%;
          padding: 14px 18px;
          border-radius: 12px;
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          transition: all 0.3s ease;
        }

        .form-textarea {
          resize: vertical;
          min-height: 140px;
        }

        .form-input:focus,
        .form-textarea:focus {
          outline: none;
          background: rgba(255, 255, 255, 0.08);
          border-color: rgba(108, 99, 255, 0.5);
          box-shadow: 0 0 20px rgba(108, 99, 255, 0.2);
        }

        .form-input::placeholder,
        .form-textarea::placeholder {
          color: rgba(255, 255, 255, 0.3);
        }

        .submit-btn {
          width: 100%;
          padding: 16px 32px;
          border-radius: 12px;
          border: none;
          background: linear-gradient(135deg, var(--grad1), var(--grad2));
          color: #fff;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 8px 32px rgba(108, 99, 255, 0.35);
          margin-top: 12px;
        }

        .submit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 48px rgba(108, 99, 255, 0.5);
        }

        .submit-btn:active {
          transform: translateY(0);
        }

        /* Contact Info */
        .contact-info {
          animation: fadeUp 0.9s 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        .info-card {
          padding: 32px;
          border-radius: 20px;
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
          backdrop-filter: blur(20px);
          margin-bottom: 24px;
          transition: all 0.3s ease;
        }

        .info-card:hover {
          background: rgba(255, 255, 255, 0.07);
          transform: translateY(-4px);
          border-color: rgba(108, 99, 255, 0.3);
        }

        .info-icon {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          background: linear-gradient(135deg, rgba(108, 99, 255, 0.2), rgba(224, 64, 251, 0.1));
          border: 1px solid rgba(108, 99, 255, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          margin-bottom: 16px;
        }

        .info-label {
          font-size: 12px;
          color: rgba(255, 255, 255, 0.4);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 8px;
        }

        .info-value {
          font-size: 16px;
          font-weight: 500;
          color: #fff;
          margin-bottom: 12px;
        }

        .info-desc {
          font-size: 14px;
          color: rgba(255, 255, 255, 0.45);
          line-height: 1.6;
        }

        .social-links {
          display: flex;
          gap: 12px;
          margin-top: 24px;
        }

        .social-btn {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
          color: rgba(255, 255, 255, 0.6);
          font-size: 18px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          text-decoration: none;
        }

        .social-btn:hover {
          background: linear-gradient(135deg, rgba(108, 99, 255, 0.15), rgba(224, 64, 251, 0.1));
          color: #fff;
          border-color: rgba(108, 99, 255, 0.3);
          transform: translateY(-2px);
        }

        /* Responsive */
        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .contact-hero {
            min-height: 50vh;
            padding: 80px 24px 40px;
          }

          .contact-title {
            font-size: clamp(28px, 6vw, 48px);
          }

          .contact-subtitle {
            font-size: 16px;
          }

          .contact-container {
            padding: 40px 20px;
          }

          .form-group {
            margin-bottom: 24px;
          }

          .submit-btn {
            padding: 14px 24px;
            font-size: 14px;
          }

          .info-card {
            padding: 24px;
            margin-bottom: 20px;
          }

          .footer {
            padding: 32px 24px;
            font-size: 12px;
          }
        }

        @media (max-width: 480px) {
          .contact-hero {
            min-height: 40vh;
            padding: 70px 16px 30px;
            margin-top: 60px;
          }

          .contact-title {
            font-size: clamp(24px, 5vw, 36px);
            margin-bottom: 16px;
            letter-spacing: -1px;
          }

          .contact-subtitle {
            font-size: 14px;
            line-height: 1.5;
            max-width: 100%;
          }

          .hero-orb {
            filter: blur(60px);
          }

          .orb1 {
            width: 300px;
            height: 300px;
            top: -50px;
            left: -50px;
          }

          .orb2 {
            width: 250px;
            height: 250px;
            right: -50px;
          }

          .contact-container {
            padding: 30px 16px;
            max-width: 100%;
          }

          .contact-grid {
            gap: 32px;
          }

          .form-group {
            margin-bottom: 20px;
          }

          .form-label {
            font-size: 12px;
          }

          .form-input,
          .form-textarea {
            padding: 12px 14px;
            font-size: 14px;
            border-radius: 10px;
          }

          .form-textarea {
            min-height: 120px;
          }

          .submit-btn {
            padding: 12px 20px;
            font-size: 13px;
            margin-top: 10px;
          }

          .info-card {
            padding: 20px;
            margin-bottom: 16px;
            border-radius: 16px;
          }

          .info-icon {
            width: 40px;
            height: 40px;
            font-size: 20px;
            margin-bottom: 12px;
          }

          .info-label {
            font-size: 11px;
            margin-bottom: 6px;
          }

          .info-value {
            font-size: 14px;
            margin-bottom: 8px;
          }

          .info-desc {
            font-size: 13px;
          }

          .social-links {
            gap: 10px;
            margin-top: 16px;
          }

          .social-btn {
            width: 40px;
            height: 40px;
            font-size: 16px;
          }

          .footer {
            padding: 24px 16px;
            font-size: 11px;
          }
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .footer {
          border-top: 1px solid var(--glass-border);
          padding: 40px 48px;
          text-align: center;
          color: rgba(255, 255, 255, 0.25);
          font-size: 13px;
        }
      `}</style>

      {/* HERO */}
      <section className="contact-hero" ref={heroRef}>
        <div className="hero-orb orb1" />
        <div className="hero-orb orb2" />

        <h1 className="contact-title">
          Let's <span>Connect</span>
        </h1>

        <p className="contact-subtitle">
          Have a project in mind? I'd love to hear about it. Let's create something amazing together.
        </p>
      </section>

      {/* CONTACT CONTENT */}
      <div className="contact-container">
        <div className="contact-grid">
          {/* Form */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-input"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-input"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Subject</label>
              <input
                type="text"
                className="form-input"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Your project topic"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea
                className="form-textarea"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                required
              />
            </div>

            <button type="submit" className="submit-btn">
              Send Message →
            </button>
          </form>

          {/* Contact Info */}
          <div className="contact-info">
            <div className="info-card">
              <div className="info-icon">📧</div>
              <div className="info-label">Email</div>
              <div className="info-value">jeeveetham@gmail.com</div>
              <div className="info-desc">
                I'll respond within 24 hours
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">📞</div>
              <div className="info-label">Phone</div>
              <div className="info-value">+1 (555) 123-4567</div>
              <div className="info-desc">
                Available Mon-Fri, 9 AM to 6 PM
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">📍</div>
              <div className="info-label">Location</div>
              <div className="info-value">San Francisco, CA</div>
              <div className="info-desc">
                Open to remote & on-site opportunities
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">🚀</div>
              <div className="info-label">Let's Connect</div>
              <div className="info-value">Follow Me</div>
              <div className="social-links">
                <a href="#" className="social-btn" title="LinkedIn">in</a>
                <a href="#" className="social-btn" title="GitHub">gh</a>
                <a href="#" className="social-btn" title="Twitter">𝕏</a>
                <a href="#" className="social-btn" title="Email">✉</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="footer">
        © 2025 Portfolio · Built with passion & caffeine
      </footer>
    </>
  );
};

export default Contact;