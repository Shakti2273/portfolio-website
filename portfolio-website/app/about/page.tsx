export default function AboutPage() {
  return (
    <div style={{ maxWidth: "760px", margin: "0 auto", padding: "4rem 2rem" }}>
      <h1 style={{ fontSize: "2.5rem", fontWeight: 700, color: "#1B3A6B", marginBottom: "2rem" }}>About Me</h1>

      <div style={{ background: "#EFF6FF", borderRadius: "12px", padding: "1.5rem", marginBottom: "2rem", borderLeft: "4px solid #2563EB" }}>
        <p style={{ color: "#1e40af", fontWeight: 600, marginBottom: "0.25rem" }}>NTPC Limited — Performance Rating: "Excellent"</p>
        <p style={{ color: "#374151", fontSize: "0.95rem" }}>Awarded during Software Development Internship (June–July 2025) for outstanding code quality and professional conduct on a production-level industrial project.</p>
      </div>

      <p style={{ color: "#374151", lineHeight: 1.8, marginBottom: "1.5rem", fontSize: "1rem" }}>
        I'm a Computer Science graduate from Gandhi Engineering College (B.Tech, 2026) based in Odisha, India.
        I build scalable, production-grade web applications using the MERN stack, TypeScript, and cloud-native tools.
      </p>
      <p style={{ color: "#374151", lineHeight: 1.8, marginBottom: "2rem", fontSize: "1rem" }}>
        My background spans full-stack development, machine learning integration, and cybersecurity.
        I've completed internships at <strong>NTPC Limited</strong> and <strong>Infosys Foundation (AspireNEXT)</strong>,
        where I built real products used by real users — not just demo apps.
      </p>

      <h2 style={{ fontSize: "1.4rem", fontWeight: 700, color: "#1B3A6B", marginBottom: "1rem" }}>Experience</h2>
      {[
        { co: "NTPC Limited", role: "Software Development Intern", period: "June 2025 – July 2025", note: "Built end-to-end Movie Ticket Booking System for IT dept. Rated Excellent." },
        { co: "Infosys Foundation (AspireNEXT)", role: "Web Development Intern", period: "2024", note: "Front-end dev for e-learning platform. Improved cross-device UX." }
      ].map(e => (
        <div key={e.co} style={{ border: "1px solid #e2e8f0", borderRadius: "8px", padding: "1.25rem", marginBottom: "1rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap" }}>
            <strong style={{ color: "#1B3A6B" }}>{e.co}</strong>
            <span style={{ color: "#64748b", fontSize: "0.85rem" }}>{e.period}</span>
          </div>
          <p style={{ color: "#2563EB", fontSize: "0.9rem", margin: "0.25rem 0" }}>{e.role}</p>
          <p style={{ color: "#475569", fontSize: "0.875rem" }}>{e.note}</p>
        </div>
      ))}

      <h2 style={{ fontSize: "1.4rem", fontWeight: 700, color: "#1B3A6B", margin: "2rem 0 1rem" }}>Certifications</h2>
      <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {[
          "Front-End Development — SEED / Infosys Foundation (AspireNEXT)",
          "Industrial Training Completion — NTPC Limited IT Dept (2025)",
          'Workshop: "Unleashing Innovation – The Generative AI Revolution" — AWS, SheKnowsAI (2024)'
        ].map(c => (
          <li key={c} style={{ display: "flex", gap: "0.75rem", color: "#374151", fontSize: "0.9rem" }}>
            <span style={{ color: "#2563EB", fontWeight: 700, flexShrink: 0 }}>▸</span> {c}
          </li>
        ))}
      </ul>

      <div style={{ marginTop: "3rem", display: "flex", gap: "1rem" }}>
        <a href="mailto:shaktidash8018@gmail.com" style={{ background: "#2563EB", color: "#fff", padding: "0.75rem 1.5rem", borderRadius: "8px", textDecoration: "none", fontWeight: 600 }}>Email Me</a>
        <a href="https://github.com/Shakti2273" target="_blank" rel="noreferrer" style={{ border: "1px solid #1B3A6B", color: "#1B3A6B", padding: "0.75rem 1.5rem", borderRadius: "8px", textDecoration: "none", fontWeight: 600 }}>GitHub</a>
      </div>
    </div>
  );
}
