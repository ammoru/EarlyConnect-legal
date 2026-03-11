import type { Metadata } from "next";
import LegalPage from "../../components/LegalPage";

export const metadata: Metadata = {
  title: "Data Safety – Early Connect",
  description:
    "Data safety information for the Early Connect mobile application, as required by Google Play.",
};

const S = {
  h2: { fontSize: 22, fontWeight: 600, color: "#1a1a2e", marginTop: 36, marginBottom: 12 },
  h3: { fontSize: 17, fontWeight: 600, color: "#374151", marginTop: 24, marginBottom: 8 },
  p: { fontSize: 15, color: "#374151", marginBottom: 12 },
  ul: { paddingLeft: 24, marginBottom: 16 },
  li: { fontSize: 15, color: "#374151", marginBottom: 6 },
  table: {
    width: "100%",
    borderCollapse: "collapse" as const,
    marginBottom: 20,
    fontSize: 14,
  },
  th: {
    textAlign: "left" as const,
    padding: "10px 12px",
    backgroundColor: "#f3f4f6",
    borderBottom: "2px solid #d1d9e6",
    fontWeight: 600,
    color: "#1a1a2e",
  },
  td: {
    padding: "10px 12px",
    borderBottom: "1px solid #e8ecf1",
    color: "#374151",
    verticalAlign: "top" as const,
  },
  badge: {
    display: "inline-block",
    padding: "3px 10px",
    borderRadius: 6,
    fontSize: 12,
    fontWeight: 600,
    marginRight: 6,
  },
  badgeYes: { backgroundColor: "#dcfce7", color: "#166534" },
  badgeNo: { backgroundColor: "#fee2e2", color: "#991b1b" },
  badgeOptional: { backgroundColor: "#fef9c3", color: "#854d0e" },
};

export default function DataSafetyPage() {
  return (
    <LegalPage title="Data Safety" lastUpdated="March 11, 2026">
      <p style={S.p}>
        This page provides data safety information for the Early Connect mobile
        application as required by the Google Play Store. It describes what data
        is collected, how it is used, whether it is shared, and the security
        practices we follow.
      </p>

      {/* ── overview ── */}
      <h2 style={S.h2}>Overview</h2>
      <table style={S.table}>
        <tbody>
          <tr>
            <td style={{ ...S.td, fontWeight: 600 }}>Data encrypted in transit</td>
            <td style={S.td}>
              <span style={{ ...S.badge, ...S.badgeYes }}>Yes</span>
              All data is transmitted over HTTPS/TLS and WSS (WebSocket Secure).
            </td>
          </tr>
          <tr>
            <td style={{ ...S.td, fontWeight: 600 }}>Data can be deleted</td>
            <td style={S.td}>
              <span style={{ ...S.badge, ...S.badgeYes }}>Yes</span>
              Users can request account and data deletion. See our{" "}
              <a href="/data-deletion" style={{ color: "#4A90D9" }}>Data Deletion</a> page.
            </td>
          </tr>
          <tr>
            <td style={{ ...S.td, fontWeight: 600 }}>Data shared with third parties</td>
            <td style={S.td}>
              <span style={{ ...S.badge, ...S.badgeYes }}>Yes</span>
              Limited sharing with service providers (Firebase, AdMob, Cloudflare, Expo).
              Data is <strong>never sold</strong>.
            </td>
          </tr>
          <tr>
            <td style={{ ...S.td, fontWeight: 600 }}>Independent security review</td>
            <td style={S.td}>
              <span style={{ ...S.badge, ...S.badgeNo }}>No</span>
            </td>
          </tr>
        </tbody>
      </table>

      {/* ── data types collected ── */}
      <h2 style={S.h2}>Data Types Collected</h2>

      <h3 style={S.h3}>Personal Information</h3>
      <table style={S.table}>
        <thead>
          <tr>
            <th style={S.th}>Data Type</th>
            <th style={S.th}>Collected</th>
            <th style={S.th}>Shared</th>
            <th style={S.th}>Required</th>
            <th style={S.th}>Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={S.td}>Name</td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeYes }}>Yes</span></td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeNo }}>No</span></td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeYes }}>Required</span></td>
            <td style={S.td}>Account creation, profile display</td>
          </tr>
          <tr>
            <td style={S.td}>Email address</td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeYes }}>Yes</span></td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeYes }}>Yes</span> (Firebase)</td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeYes }}>Required</span></td>
            <td style={S.td}>Authentication, account recovery, transactional emails</td>
          </tr>
          <tr>
            <td style={S.td}>Gender / Pronouns</td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeYes }}>Yes</span></td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeNo }}>No</span></td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeOptional }}>Optional</span></td>
            <td style={S.td}>Profile personalization</td>
          </tr>
        </tbody>
      </table>

      <h3 style={S.h3}>Photos and Media</h3>
      <table style={S.table}>
        <thead>
          <tr>
            <th style={S.th}>Data Type</th>
            <th style={S.th}>Collected</th>
            <th style={S.th}>Shared</th>
            <th style={S.th}>Required</th>
            <th style={S.th}>Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={S.td}>Profile photos</td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeYes }}>Yes</span></td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeYes }}>Yes</span> (Cloudflare R2)</td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeOptional }}>Optional</span></td>
            <td style={S.td}>Profile avatar display</td>
          </tr>
          <tr>
            <td style={S.td}>Post images</td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeYes }}>Yes</span></td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeYes }}>Yes</span> (Cloudflare R2)</td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeOptional }}>Optional</span></td>
            <td style={S.td}>Content sharing in community feed</td>
          </tr>
        </tbody>
      </table>

      <h3 style={S.h3}>Messages</h3>
      <table style={S.table}>
        <thead>
          <tr>
            <th style={S.th}>Data Type</th>
            <th style={S.th}>Collected</th>
            <th style={S.th}>Shared</th>
            <th style={S.th}>Required</th>
            <th style={S.th}>Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={S.td}>Session chat messages</td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeYes }}>Yes</span></td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeNo }}>No</span></td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeOptional }}>Optional</span></td>
            <td style={S.td}>Mentoring session communication</td>
          </tr>
          <tr>
            <td style={S.td}>Random chat messages</td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeNo }}>No</span> (ephemeral)</td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeNo }}>No</span></td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeOptional }}>Optional</span></td>
            <td style={S.td}>Real-time conversation only, not stored</td>
          </tr>
        </tbody>
      </table>

      <h3 style={S.h3}>App Activity</h3>
      <table style={S.table}>
        <thead>
          <tr>
            <th style={S.th}>Data Type</th>
            <th style={S.th}>Collected</th>
            <th style={S.th}>Shared</th>
            <th style={S.th}>Required</th>
            <th style={S.th}>Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={S.td}>In-app interactions</td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeYes }}>Yes</span></td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeYes }}>Yes</span> (Firebase Analytics)</td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeYes }}>Auto</span></td>
            <td style={S.td}>Analytics, app improvement</td>
          </tr>
          <tr>
            <td style={S.td}>User-generated content</td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeYes }}>Yes</span></td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeNo }}>No</span></td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeOptional }}>Optional</span></td>
            <td style={S.td}>Posts, comments, reactions, polls</td>
          </tr>
        </tbody>
      </table>

      <h3 style={S.h3}>Device and Identifiers</h3>
      <table style={S.table}>
        <thead>
          <tr>
            <th style={S.th}>Data Type</th>
            <th style={S.th}>Collected</th>
            <th style={S.th}>Shared</th>
            <th style={S.th}>Required</th>
            <th style={S.th}>Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={S.td}>Device push token</td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeYes }}>Yes</span></td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeYes }}>Yes</span> (Expo Push)</td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeOptional }}>Optional</span></td>
            <td style={S.td}>Push notifications</td>
          </tr>
          <tr>
            <td style={S.td}>Advertising ID</td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeYes }}>Yes</span></td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeYes }}>Yes</span> (Google AdMob)</td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeYes }}>Auto</span></td>
            <td style={S.td}>Advertising, ad measurement</td>
          </tr>
          <tr>
            <td style={S.td}>Device ID / Platform</td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeYes }}>Yes</span></td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeNo }}>No</span></td>
            <td style={S.td}><span style={{ ...S.badge, ...S.badgeYes }}>Auto</span></td>
            <td style={S.td}>Debugging, compatibility</td>
          </tr>
        </tbody>
      </table>

      {/* ── data not collected ── */}
      <h2 style={S.h2}>Data Types Not Collected</h2>
      <ul style={S.ul}>
        <li style={S.li}>Precise or approximate location</li>
        <li style={S.li}>Phone number</li>
        <li style={S.li}>Financial or payment information</li>
        <li style={S.li}>Health and fitness data</li>
        <li style={S.li}>Contacts or address book</li>
        <li style={S.li}>Calendar data</li>
        <li style={S.li}>Audio, music, or video files</li>
        <li style={S.li}>Files and documents</li>
        <li style={S.li}>Web browsing history</li>
        <li style={S.li}>SMS or call log</li>
      </ul>

      {/* ── security practices ── */}
      <h2 style={S.h2}>Security Practices</h2>
      <ul style={S.ul}>
        <li style={S.li}><strong>Encryption in transit:</strong> All data is transmitted over HTTPS (TLS 1.2+) and WSS (WebSocket Secure).</li>
        <li style={S.li}><strong>Authentication:</strong> Managed by Firebase Authentication with secure token-based sessions.</li>
        <li style={S.li}><strong>Password security:</strong> Passwords are never stored in plaintext; managed entirely by Firebase Auth.</li>
        <li style={S.li}><strong>Media access control:</strong> Uploaded files are accessed via time-limited pre-signed URLs.</li>
        <li style={S.li}><strong>College-scoped isolation:</strong> User data is scoped to their college, preventing cross-institution access.</li>
        <li style={S.li}><strong>Sensitive data storage:</strong> Authentication tokens are stored in device Secure Store (encrypted device storage).</li>
      </ul>

      {/* ── data deletion ── */}
      <h2 style={S.h2}>Data Deletion</h2>
      <p style={S.p}>
        Users can request complete deletion of their account and associated data.
        For full details, see our{" "}
        <a href="/data-deletion" style={{ color: "#4A90D9" }}>Data Deletion</a> page.
      </p>

      {/* ── contact ── */}
      <h2 style={S.h2}>Contact Us</h2>
      <p style={S.p}>
        For questions about our data practices, contact us at{" "}
        <a href="mailto:earlyconnect4@gmail.com" style={{ color: "#4A90D9" }}>
          earlyconnect4@gmail.com
        </a>
      </p>
    </LegalPage>
  );
}
