const styles = {
  container: {
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
    maxWidth: 800,
    margin: "0 auto",
    padding: "40px 24px",
    color: "#1a1a2e",
    lineHeight: 1.7,
    backgroundColor: "#fafbfc",
    minHeight: "100vh",
  } as React.CSSProperties,
  header: {
    textAlign: "center" as const,
    marginBottom: 48,
    paddingBottom: 32,
    borderBottom: "2px solid #e8ecf1",
  },
  logo: {
    fontSize: 28,
    fontWeight: 700,
    color: "#4A90D9",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#6b7280",
  },
  nav: {
    display: "flex",
    gap: 16,
    justifyContent: "center",
    flexWrap: "wrap" as const,
  },
  navLink: {
    display: "inline-block",
    padding: "12px 24px",
    backgroundColor: "#fff",
    border: "1px solid #d1d9e6",
    borderRadius: 10,
    color: "#4A90D9",
    textDecoration: "none",
    fontWeight: 600,
    fontSize: 15,
    transition: "all 0.2s",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: "32px 28px",
    marginBottom: 20,
    border: "1px solid #e8ecf1",
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 600,
    color: "#1a1a2e",
    marginBottom: 8,
  },
  cardDesc: {
    fontSize: 14,
    color: "#6b7280",
    margin: 0,
  },
};

export default function HomePage() {
  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.logo}>Early Connect</div>
        <p style={styles.subtitle}>Legal &amp; Compliance</p>
      </div>

      <div style={styles.nav}>
        <a href="/privacy-policy" style={styles.navLink}>
          Privacy Policy
        </a>
        <a href="/terms-of-service" style={styles.navLink}>
          Terms of Service
        </a>
        <a href="/data-safety" style={styles.navLink}>
          Data Safety
        </a>
        <a href="/child-safety-standards" style={styles.navLink}>
          Child Safety Standards
        </a>
        <a href="/data-deletion" style={styles.navLink}>
          Data Deletion
        </a>
      </div>

      <div style={{ marginTop: 48 }}>
        <div style={styles.card}>
          <div style={styles.cardTitle}>About Early Connect</div>
          <p style={styles.cardDesc}>
            Early Connect is a college-exclusive networking platform that
            connects students, mentors, and educators within their institutions.
            The app facilitates mentoring sessions, professional networking,
            community discussions, and career development — all within a safe,
            college-scoped environment.
          </p>
        </div>

        <div style={styles.card}>
          <div style={styles.cardTitle}>Contact Us</div>
          <p style={styles.cardDesc}>
            For questions about our legal documents or data practices, please
            contact us at{" "}
            <a href="mailto:earlyconnect4@gmail.com" style={{ color: "#4A90D9" }}>
              earlyconnect4@gmail.com
            </a>
          </p>
        </div>
      </div>

      <div
        style={{
          textAlign: "center",
          marginTop: 48,
          paddingTop: 24,
          borderTop: "1px solid #e8ecf1",
          fontSize: 13,
          color: "#9ca3af",
        }}
      >
        &copy; {new Date().getFullYear()} Early Connect. All rights reserved.
      </div>
    </div>
  );
}
