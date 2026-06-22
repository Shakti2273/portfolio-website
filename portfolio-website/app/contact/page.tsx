export default function ContactPage() {
  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "4rem 2rem" }}>
      <h1 style={{ fontSize: "2.5rem", fontWeight: 700, color: "#1B3A6B", marginBottom: "0.5rem" }}>Get In Touch</h1>
      <p style={{ color: "#64748b", marginBottom: "3rem" }}>Open to full-time roles, internships, and remote opportunities.</p>

      <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "3rem" }}>
        {[
          { label: "Email", val: "shaktidash8018@gmail.com", href: "mailto:shaktidash8018@gmail.com" },
          { label: "LinkedIn", val: "linkedin.com/in/shakti-swarup-dash-753b48316", href: "https://linkedin.com/in/shakti-swarup-dash-753b48316" },
          { label: "GitHub", val: "github.com/Shakti2273", href: "https://github.com/Shakti2273" },
          { label: "Phone", val: "+91 7205314507", href: "tel:+917205314507" },
          { label: "Location", val: "Angul, Odisha, India", href: null }
        ].map(c => (
          <div key={c.label} style={{ display: "flex", alignItems: "center", gap: "1rem", padding: "1rem 1.25rem", border: "1px solid #e2e8f0", borderRadius: "8px" }}>
            <span style={{ color: "#64748b", fontSize: "0.8rem", fontWeight: 600, minWidth: "70px" }}>{c.label}</span>
            {c.href
              ? <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" style={{ color: "#2563EB", textDecoration: "none", fontSize: "0.95rem" }}>{c.val}</a>
              : <span style={{ color: "#374151", fontSize: "0.95rem" }}>{c.val}</span>
            }
          </div>
        ))}
      </div>

      <div style={{ background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: "8px", padding: "1.25rem" }}>
        <p style={{ color: "#166534", fontWeight: 600, marginBottom: "0.25rem" }}>Available for opportunities</p>
        <p style={{ color: "#374151", fontSize: "0.9rem" }}>Full-time · Internship · Remote · Freelance</p>
      </div>
    </div>
  );
}
