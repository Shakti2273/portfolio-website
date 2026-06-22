const skills = [
  "React.js","Next.js","TypeScript","Node.js","Express.js","MongoDB",
  "PostgreSQL","Redis","Docker","AWS (EC2, S3)","GraphQL","Python",
  "Git & GitHub","GitHub Actions CI/CD","REST APIs","Tailwind CSS",
  ".NET Core","Machine Learning","JWT Auth","Microservices"
];

const projects = [
  {
    name: "AI Job Application Tracker",
    desc: "SaaS tool to track job applications with AI-powered resume feedback, pipeline analytics, and GraphQL API.",
    tech: ["Next.js","TypeScript","GraphQL","PostgreSQL","Redis","OpenAI API"],
    github: "https://github.com/Shakti2273/ai-job-tracker",
    live: "#",
    color: "#EFF6FF"
  },
  {
    name: "Real-time Chat (Microservices)",
    desc: "WhatsApp-style group chat with separate auth, messaging, and notification microservices using Redis Pub/Sub.",
    tech: ["Node.js","React.js","Socket.io","MongoDB","Docker","Redis","GitHub Actions"],
    github: "https://github.com/Shakti2273/realtime-chat-microservices",
    live: "#",
    color: "#F0FDF4"
  },
  {
    name: "Movie Ticket Booking System",
    desc: "Production-level booking system built for NTPC Limited IT dept. Real-time seat availability & admin dashboard.",
    tech: ["Node.js","JavaScript","HTML5","CSS3","REST APIs","JWT"],
    github: "https://github.com/Shakti2273/Movie-Ticket-Booking",
    live: "#",
    color: "#FFF7ED"
  },
  {
    name: "Phishing Website Detection ML",
    desc: "ML framework for real-time phishing site detection using XGBoost & Scikit-learn. 97.4% accuracy.",
    tech: ["Python","Scikit-learn","XGBoost","BeautifulSoup","Matplotlib"],
    github: "https://github.com/Shakti2273/Phishing-Website-Detection-Using-Machine-Learning",
    live: "#",
    color: "#FDF4FF"
  }
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section style={{ minHeight: "90vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: "4rem 2rem", background: "linear-gradient(135deg, #f8fafc 0%, #eff6ff 100%)" }}>
        <p style={{ color: "#2563EB", fontWeight: 600, letterSpacing: "0.15em", fontSize: "0.8rem", textTransform: "uppercase", marginBottom: "1rem" }}>
          Full Stack Web Developer
        </p>
        <h1 style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 700, color: "#1B3A6B", lineHeight: 1.1, marginBottom: "1.5rem" }}>
          Shakti Swarup Dash
        </h1>
        <p style={{ color: "#475569", maxWidth: "580px", fontSize: "1.1rem", marginBottom: "2rem", lineHeight: 1.7 }}>
          Building scalable, production-grade web applications with <strong>MERN Stack</strong>, TypeScript & Cloud-native tools.
          Rated <strong style={{ color: "#16a34a" }}>"Excellent"</strong> at NTPC Limited as a fresher.
        </p>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
          <a href="/projects" style={{ background: "#2563EB", color: "#fff", padding: "0.8rem 2rem", borderRadius: "8px", fontWeight: 600, textDecoration: "none", fontSize: "0.95rem" }}>
            View Projects
          </a>
          <a href="mailto:shaktidash8018@gmail.com" style={{ border: "2px solid #2563EB", color: "#2563EB", padding: "0.8rem 2rem", borderRadius: "8px", fontWeight: 600, textDecoration: "none", fontSize: "0.95rem" }}>
            Hire Me
          </a>
        </div>
        <div style={{ display: "flex", gap: "1.5rem", marginTop: "2rem" }}>
          <a href="https://github.com/Shakti2273" target="_blank" rel="noreferrer" style={{ color: "#64748b", textDecoration: "none", fontSize: "0.9rem" }}>GitHub ↗</a>
          <a href="https://linkedin.com/in/shakti-swarup-dash-753b48316" target="_blank" rel="noreferrer" style={{ color: "#64748b", textDecoration: "none", fontSize: "0.9rem" }}>LinkedIn ↗</a>
        </div>
      </section>

      {/* Skills */}
      <section style={{ padding: "5rem 2rem", maxWidth: "900px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "2rem", fontWeight: 700, color: "#1B3A6B", textAlign: "center", marginBottom: "3rem" }}>Tech Stack</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", justifyContent: "center" }}>
          {skills.map(s => (
            <span key={s} style={{ background: "#EFF6FF", border: "1px solid #BFDBFE", color: "#1D4ED8", padding: "0.4rem 1rem", borderRadius: "99px", fontSize: "0.85rem", fontWeight: 500 }}>
              {s}
            </span>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section style={{ padding: "3rem 2rem 5rem", maxWidth: "1000px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "2rem", fontWeight: 700, color: "#1B3A6B", textAlign: "center", marginBottom: "3rem" }}>Featured Projects</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
          {projects.map(p => (
            <div key={p.name} style={{ background: p.color, border: "1px solid #e2e8f0", borderRadius: "12px", padding: "1.5rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <h3 style={{ fontWeight: 700, color: "#1B3A6B", fontSize: "1rem" }}>{p.name}</h3>
              <p style={{ color: "#475569", fontSize: "0.875rem", lineHeight: 1.6 }}>{p.desc}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                {p.tech.map(t => (
                  <span key={t} style={{ background: "#fff", border: "1px solid #CBD5E1", color: "#334155", padding: "0.2rem 0.6rem", borderRadius: "4px", fontSize: "0.75rem" }}>{t}</span>
                ))}
              </div>
              <div style={{ display: "flex", gap: "1rem", marginTop: "auto", paddingTop: "0.5rem" }}>
                <a href={p.github} target="_blank" rel="noreferrer" style={{ color: "#2563EB", fontSize: "0.85rem", fontWeight: 500, textDecoration: "none" }}>GitHub ↗</a>
                {p.live !== "#" && <a href={p.live} target="_blank" rel="noreferrer" style={{ color: "#16a34a", fontSize: "0.85rem", fontWeight: 500, textDecoration: "none" }}>Live Demo ↗</a>}
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "2rem" }}>
          <a href="/projects" style={{ color: "#2563EB", fontWeight: 600, textDecoration: "none" }}>View all projects →</a>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "#1B3A6B", color: "#fff", padding: "5rem 2rem", textAlign: "center" }}>
        <h2 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "1rem" }}>Open to Opportunities</h2>
        <p style={{ color: "#93C5FD", marginBottom: "2rem", maxWidth: "500px", margin: "0 auto 2rem" }}>
          Seeking full-time roles, internships, or remote positions in Full Stack, Backend, or AI-integrated Web Development.
        </p>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <a href="mailto:shaktidash8018@gmail.com" style={{ background: "#2563EB", color: "#fff", padding: "0.8rem 2rem", borderRadius: "8px", fontWeight: 600, textDecoration: "none" }}>
            Email Me
          </a>
          <a href="https://linkedin.com/in/shakti-swarup-dash-753b48316" target="_blank" rel="noreferrer" style={{ background: "#fff", color: "#1B3A6B", padding: "0.8rem 2rem", borderRadius: "8px", fontWeight: 600, textDecoration: "none" }}>
            LinkedIn
          </a>
        </div>
      </section>
    </>
  );
}
