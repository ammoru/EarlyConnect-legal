import type { Metadata } from "next";
import LegalPage from "../../components/LegalPage";

export const metadata: Metadata = {
  title: "Data Deletion – Early Connect",
  description:
    "How to request deletion of your account and data from the Early Connect mobile application.",
};

const S = {
  h2: { fontSize: 22, fontWeight: 600, color: "#1a1a2e", marginTop: 36, marginBottom: 12 },
  h3: { fontSize: 17, fontWeight: 600, color: "#374151", marginTop: 24, marginBottom: 8 },
  p: { fontSize: 15, color: "#374151", marginBottom: 12 },
  ul: { paddingLeft: 24, marginBottom: 16 },
  ol: { paddingLeft: 24, marginBottom: 16 },
  li: { fontSize: 15, color: "#374151", marginBottom: 6 },
  callout: {
    backgroundColor: "#eff6ff",
    border: "1px solid #bfdbfe",
    borderRadius: 10,
    padding: "16px 20px",
    marginBottom: 20,
  },
  calloutTitle: {
    fontSize: 15,
    fontWeight: 600,
    color: "#1e40af",
    marginBottom: 6,
    marginTop: 0,
  },
  calloutText: {
    fontSize: 14,
    color: "#1e3a8a",
    margin: 0,
    lineHeight: 1.6,
  },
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
};

export default function DataDeletionPage() {
  return (
    <LegalPage title="Data Deletion" lastUpdated="March 11, 2026">
      <p style={S.p}>
        At Early Connect, we respect your right to control your personal data.
        This page explains how you can request deletion of your account and all
        associated data from our systems.
      </p>

      <div style={S.callout}>
        <p style={S.calloutTitle}>Quick Summary</p>
        <p style={S.calloutText}>
          You can request complete account deletion by emailing{" "}
          <a href="mailto:earlyconnect4@gmail.com" style={{ color: "#1e40af" }}>
            earlyconnect4@gmail.com
          </a>{" "}
          from the email address associated with your account, or by using the
          &quot;Delete Account&quot; option in the App settings. Your data will be
          permanently deleted within 30 days of your request.
        </p>
      </div>

      {/* ── how to request ── */}
      <h2 style={S.h2}>How to Request Account Deletion</h2>

      <h3 style={S.h3}>Option 1: Through the App</h3>
      <ol style={S.ol}>
        <li style={S.li}>Open the Early Connect app.</li>
        <li style={S.li}>Go to <strong>Settings</strong>.</li>
        <li style={S.li}>Tap <strong>Account</strong>.</li>
        <li style={S.li}>Tap <strong>Delete Account</strong>.</li>
        <li style={S.li}>Confirm your decision.</li>
      </ol>

      <h3 style={S.h3}>Option 2: Via Email</h3>
      <ol style={S.ol}>
        <li style={S.li}>
          Send an email to{" "}
          <a href="mailto:earlyconnect4@gmail.com" style={{ color: "#4A90D9" }}>
            earlyconnect4@gmail.com
          </a>{" "}
          from the email address registered with your Early Connect account.
        </li>
        <li style={S.li}>
          Use the subject line: <strong>&quot;Account Deletion Request&quot;</strong>
        </li>
        <li style={S.li}>
          Include your registered email address and full name in the body of the
          email.
        </li>
        <li style={S.li}>
          We will process your request and confirm deletion via email.
        </li>
      </ol>

      {/* ── what gets deleted ── */}
      <h2 style={S.h2}>What Data Gets Deleted</h2>
      <p style={S.p}>
        When you request account deletion, the following data will be
        permanently removed from our systems:
      </p>

      <table style={S.table}>
        <thead>
          <tr>
            <th style={S.th}>Data Category</th>
            <th style={S.th}>Action</th>
            <th style={S.th}>Timeline</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={S.td}>Account credentials</td>
            <td style={S.td}>Permanently deleted (Firebase Auth record removed)</td>
            <td style={S.td}>Within 30 days</td>
          </tr>
          <tr>
            <td style={S.td}>Profile information</td>
            <td style={S.td}>Permanently deleted (name, bio, avatar, skills, interests, etc.)</td>
            <td style={S.td}>Within 30 days</td>
          </tr>
          <tr>
            <td style={S.td}>Uploaded media</td>
            <td style={S.td}>Permanently deleted from Cloudflare R2 storage</td>
            <td style={S.td}>Within 30 days</td>
          </tr>
          <tr>
            <td style={S.td}>Connections</td>
            <td style={S.td}>All connections removed</td>
            <td style={S.td}>Within 30 days</td>
          </tr>
          <tr>
            <td style={S.td}>Session chat messages</td>
            <td style={S.td}>Permanently deleted</td>
            <td style={S.td}>Within 30 days</td>
          </tr>
          <tr>
            <td style={S.td}>Posts &amp; comments</td>
            <td style={S.td}>Permanently deleted or anonymized</td>
            <td style={S.td}>Within 30 days</td>
          </tr>
          <tr>
            <td style={S.td}>Mentor sessions</td>
            <td style={S.td}>Session records deleted; anonymized feedback may be retained</td>
            <td style={S.td}>Within 30 days</td>
          </tr>
          <tr>
            <td style={S.td}>Notifications</td>
            <td style={S.td}>All notification records deleted</td>
            <td style={S.td}>Within 30 days</td>
          </tr>
          <tr>
            <td style={S.td}>Device tokens</td>
            <td style={S.td}>Push notification tokens revoked and deleted</td>
            <td style={S.td}>Within 30 days</td>
          </tr>
          <tr>
            <td style={S.td}>Block &amp; report records</td>
            <td style={S.td}>Block records deleted; safety reports retained for moderation purposes</td>
            <td style={S.td}>Within 30 days</td>
          </tr>
        </tbody>
      </table>

      {/* ── data retained ── */}
      <h2 style={S.h2}>Data That May Be Retained</h2>
      <p style={S.p}>
        In limited circumstances, certain data may be retained after account
        deletion:
      </p>
      <ul style={S.ul}>
        <li style={S.li}>
          <strong>Safety reports:</strong> Reports filed against you or by you
          may be retained in anonymized form for platform safety and legal
          compliance.
        </li>
        <li style={S.li}>
          <strong>Aggregated analytics:</strong> Non-identifiable, aggregated
          usage statistics may be retained for service improvement.
        </li>
        <li style={S.li}>
          <strong>Legal obligations:</strong> Data required by law, regulation,
          or legal proceedings may be retained as necessary.
        </li>
      </ul>

      {/* ── timeline ── */}
      <h2 style={S.h2}>Deletion Timeline</h2>
      <ul style={S.ul}>
        <li style={S.li}>
          <strong>Acknowledgment:</strong> We will acknowledge your deletion
          request within 2 business days.
        </li>
        <li style={S.li}>
          <strong>Processing:</strong> Your account will be deactivated
          immediately upon processing.
        </li>
        <li style={S.li}>
          <strong>Complete deletion:</strong> All personal data will be
          permanently removed from our systems within 30 days of the request.
        </li>
        <li style={S.li}>
          <strong>Confirmation:</strong> You will receive a confirmation email
          once your data has been fully deleted.
        </li>
      </ul>

      {/* ── important notes ── */}
      <h2 style={S.h2}>Important Notes</h2>
      <ul style={S.ul}>
        <li style={S.li}>
          Account deletion is <strong>permanent and irreversible</strong>. You
          will not be able to recover your account, connections, posts, or any
          other data.
        </li>
        <li style={S.li}>
          If you only want to temporarily stop using the App, you can simply log
          out without deleting your account.
        </li>
        <li style={S.li}>
          Deleting the App from your device does <strong>not</strong> delete
          your account. You must follow the steps above to request account
          deletion.
        </li>
        <li style={S.li}>
          Third-party services (Firebase, Google AdMob) may retain certain data
          according to their own retention policies. See their privacy policies
          for details.
        </li>
      </ul>

      {/* ── contact ── */}
      <h2 style={S.h2}>Contact Us</h2>
      <p style={S.p}>
        If you have questions about data deletion or need assistance, contact
        us:
      </p>
      <ul style={S.ul}>
        <li style={S.li}>
          <strong>Email:</strong>{" "}
          <a href="mailto:earlyconnect4@gmail.com" style={{ color: "#4A90D9" }}>
            earlyconnect4@gmail.com
          </a>
        </li>
        <li style={S.li}>
          <strong>Response time:</strong> Within 2 business days
        </li>
      </ul>
    </LegalPage>
  );
}
