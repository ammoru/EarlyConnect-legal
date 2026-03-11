import React from "react";

const styles = {
  container: {
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
    maxWidth: 800,
    margin: "0 auto",
    padding: "40px 24px",
    color: "#1a1a2e",
    lineHeight: 1.8,
    backgroundColor: "#fafbfc",
    minHeight: "100vh",
  } as React.CSSProperties,
  backLink: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    color: "#4A90D9",
    textDecoration: "none",
    fontSize: 14,
    fontWeight: 500,
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 700,
    color: "#1a1a2e",
    marginBottom: 8,
    marginTop: 0,
  },
  updated: {
    fontSize: 14,
    color: "#6b7280",
    marginBottom: 40,
  },
  footer: {
    textAlign: "center" as const,
    marginTop: 48,
    paddingTop: 24,
    borderTop: "1px solid #e8ecf1",
    fontSize: 13,
    color: "#9ca3af",
  },
};

export default function LegalPage({
  title,
  lastUpdated,
  children,
}: {
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
}) {
  return (
    <div style={styles.container}>
      <a href="/" style={styles.backLink}>
        ← Back
      </a>
      <h1 style={styles.title}>{title}</h1>
      <p style={styles.updated}>Last updated: {lastUpdated}</p>
      <div>{children}</div>
      <div style={styles.footer}>
        &copy; {new Date().getFullYear()} Early Connect. All rights reserved.
        <br />
        <a href="mailto:earlyconnect4@gmail.com" style={{ color: "#4A90D9" }}>
          earlyconnect4@gmail.com
        </a>
      </div>
    </div>
  );
}
