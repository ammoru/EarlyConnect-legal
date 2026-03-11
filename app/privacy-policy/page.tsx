import type { Metadata } from "next";
import LegalPage from "../../components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy – Early Connect",
  description: "Privacy Policy for the Early Connect mobile application.",
};

const S = {
  h2: {
    fontSize: 22,
    fontWeight: 600,
    color: "#1a1a2e",
    marginTop: 36,
    marginBottom: 12,
  },
  h3: {
    fontSize: 17,
    fontWeight: 600,
    color: "#374151",
    marginTop: 24,
    marginBottom: 8,
  },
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
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy" lastUpdated="March 11, 2026">
      <p style={S.p}>
        Early Connect (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;)
        operates the Early Connect mobile application (the
        &quot;App&quot;). This Privacy Policy explains how we collect, use,
        disclose, and safeguard your personal information when you use our App.
      </p>
      <p style={S.p}>
        By downloading, installing, or using the App you agree to this Privacy
        Policy. If you do not agree, please do not use the App.
      </p>

      {/* ── 1 ── */}
      <h2 style={S.h2}>1. Information We Collect</h2>

      <h3 style={S.h3}>1.1 Information You Provide</h3>
      <table style={S.table}>
        <thead>
          <tr>
            <th style={S.th}>Category</th>
            <th style={S.th}>Data Points</th>
            <th style={S.th}>Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={S.td}>Account Information</td>
            <td style={S.td}>Email address, password (hashed &amp; stored by Firebase Authentication), full name</td>
            <td style={S.td}>Account creation, authentication, and communication</td>
          </tr>
          <tr>
            <td style={S.td}>Profile Information</td>
            <td style={S.td}>Bio, avatar photo, department, year, program, skills, interests, goals, social links (LinkedIn, GitHub, website), location, projects, gender, pronouns, status, status message</td>
            <td style={S.td}>Profile display, search &amp; discovery, peer matching</td>
          </tr>
          <tr>
            <td style={S.td}>College Affiliation</td>
            <td style={S.td}>College identifier</td>
            <td style={S.td}>Scoping your experience to your institution</td>
          </tr>
          <tr>
            <td style={S.td}>User-Generated Content</td>
            <td style={S.td}>Posts, comments, poll responses, images (up to 5 per post), reactions, bookmarks</td>
            <td style={S.td}>Community features, content sharing</td>
          </tr>
          <tr>
            <td style={S.td}>Messaging</td>
            <td style={S.td}>Session chat messages, random chat messages</td>
            <td style={S.td}>Communication between users</td>
          </tr>
          <tr>
            <td style={S.td}>Mentor Session Data</td>
            <td style={S.td}>Session requests, meeting links, feedback, ratings (1-5 stars)</td>
            <td style={S.td}>Mentoring features, quality improvement</td>
          </tr>
          <tr>
            <td style={S.td}>Safety Reports</td>
            <td style={S.td}>User reports (reason, description), block lists</td>
            <td style={S.td}>Platform safety and moderation</td>
          </tr>
        </tbody>
      </table>

      <h3 style={S.h3}>1.2 Information Collected Automatically</h3>
      <table style={S.table}>
        <thead>
          <tr>
            <th style={S.th}>Category</th>
            <th style={S.th}>Data Points</th>
            <th style={S.th}>Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={S.td}>Device Information</td>
            <td style={S.td}>Device push token, platform (Android/iOS), device identifier, app version</td>
            <td style={S.td}>Push notifications, compatibility, debugging</td>
          </tr>
          <tr>
            <td style={S.td}>Usage Analytics</td>
            <td style={S.td}>Screen views, feature interactions (login, signup, post creation, connection requests, session requests), profile completion</td>
            <td style={S.td}>App improvement, usage insights</td>
          </tr>
          <tr>
            <td style={S.td}>Activity Metadata</td>
            <td style={S.td}>Last seen timestamp, login streaks, engagement points/XP, view counts</td>
            <td style={S.td}>Gamification features, recommendations</td>
          </tr>
          <tr>
            <td style={S.td}>Advertising Data</td>
            <td style={S.td}>Ad interactions, advertising ID (collected by Google AdMob SDK)</td>
            <td style={S.td}>Serving relevant advertisements</td>
          </tr>
        </tbody>
      </table>

      {/* ── 2 ── */}
      <h2 style={S.h2}>2. How We Use Your Information</h2>
      <p style={S.p}>We use your information for the following purposes:</p>
      <ul style={S.ul}>
        <li style={S.li}><strong>Service Delivery:</strong> Creating and managing your account, enabling connections, facilitating mentor sessions, delivering messages, and providing community features.</li>
        <li style={S.li}><strong>Personalization:</strong> Recommending profiles, displaying relevant content, and customizing your experience within your college community.</li>
        <li style={S.li}><strong>Communication:</strong> Sending push notifications (connection requests, session updates, messages), transactional emails (OTP verification, password resets), and in-app notifications.</li>
        <li style={S.li}><strong>Safety &amp; Moderation:</strong> Detecting abuse, reviewing reports, enforcing blocks, and maintaining a safe environment.</li>
        <li style={S.li}><strong>Analytics:</strong> Understanding usage patterns to improve features, fix bugs, and enhance performance.</li>
        <li style={S.li}><strong>Advertising:</strong> Displaying rewarded advertisements through Google AdMob to support the free availability of the App.</li>
        <li style={S.li}><strong>Gamification:</strong> Tracking points, streaks, and leaderboard rankings to enhance engagement.</li>
      </ul>

      {/* ── 3 ── */}
      <h2 style={S.h2}>3. How We Share Your Information</h2>
      <p style={S.p}>We do <strong>not</strong> sell your personal information. We may share data in the following limited circumstances:</p>

      <table style={S.table}>
        <thead>
          <tr>
            <th style={S.th}>Recipient</th>
            <th style={S.th}>Data Shared</th>
            <th style={S.th}>Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={S.td}>Google Firebase</td>
            <td style={S.td}>Email, user ID, analytics events, user properties</td>
            <td style={S.td}>Authentication, analytics</td>
          </tr>
          <tr>
            <td style={S.td}>Google AdMob</td>
            <td style={S.td}>Device identifiers, advertising ID, ad interaction data</td>
            <td style={S.td}>Serving advertisements</td>
          </tr>
          <tr>
            <td style={S.td}>Cloudflare (R2)</td>
            <td style={S.td}>Uploaded images (avatars, post images)</td>
            <td style={S.td}>Secure media storage</td>
          </tr>
          <tr>
            <td style={S.td}>Expo (Expo Push Notifications)</td>
            <td style={S.td}>Device push tokens, notification payload</td>
            <td style={S.td}>Delivering push notifications</td>
          </tr>
          <tr>
            <td style={S.td}>Other Users (within your college)</td>
            <td style={S.td}>Profile information, posts, comments, connection status</td>
            <td style={S.td}>Core app functionality</td>
          </tr>
        </tbody>
      </table>

      <p style={S.p}>
        We may also disclose information if required by law, regulation, or
        legal process, or to protect the rights, safety, or property of our
        users or the public.
      </p>

      {/* ── 4 ── */}
      <h2 style={S.h2}>4. Data Storage and Security</h2>
      <p style={S.p}>
        Your data is stored on secure servers using MongoDB with encryption in
        transit (TLS/SSL). Passwords are managed through Firebase
        Authentication and are never stored in plaintext. Real-time
        communications are transmitted over encrypted WebSocket connections
        (Socket.IO over HTTPS/WSS). Uploaded media files are stored in
        Cloudflare R2 with access controlled via time-limited pre-signed URLs.
      </p>
      <p style={S.p}>
        While we implement industry-standard security practices, no method of
        electronic transmission or storage is 100% secure. We cannot guarantee
        absolute security of your data.
      </p>

      {/* ── 5 ── */}
      <h2 style={S.h2}>5. Data Retention</h2>
      <ul style={S.ul}>
        <li style={S.li}><strong>Account data:</strong> Retained as long as your account is active. When you delete your account, we delete or anonymize your personal data within 30 days.</li>
        <li style={S.li}><strong>OTP records:</strong> Automatically deleted after expiry via database TTL indexes.</li>
        <li style={S.li}><strong>Session chat data:</strong> Cleaned up automatically after session completion (daily at 3:00 AM UTC).</li>
        <li style={S.li}><strong>Random chat messages:</strong> Ephemeral — not permanently stored. Messages exist only during the active chat session (up to 30 minutes).</li>
        <li style={S.li}><strong>Analytics data:</strong> Retained in aggregated, non-identifiable form for up to 24 months.</li>
        <li style={S.li}><strong>Safety reports:</strong> Retained for moderation and legal compliance purposes.</li>
      </ul>

      {/* ── 6 ── */}
      <h2 style={S.h2}>6. Your Rights and Choices</h2>
      <p style={S.p}>You have the following rights regarding your data:</p>
      <ul style={S.ul}>
        <li style={S.li}><strong>Access:</strong> You can view your profile information at any time through the App.</li>
        <li style={S.li}><strong>Correction:</strong> You can update your profile information through the App settings.</li>
        <li style={S.li}><strong>Deletion:</strong> You can request deletion of your account by contacting us at <a href="mailto:earlyconnect4@gmail.com" style={{ color: "#4A90D9" }}>earlyconnect4@gmail.com</a> or using the account deletion option in the App. See our <a href="/data-deletion" style={{ color: "#4A90D9" }}>Data Deletion</a> page for details.</li>
        <li style={S.li}><strong>Notification Preferences:</strong> You can manage push notification categories (18 categories) through the App settings, including sound and vibration preferences.</li>
        <li style={S.li}><strong>Block Users:</strong> You can block other users to prevent them from interacting with you.</li>
        <li style={S.li}><strong>Content Removal:</strong> You can delete your own posts, comments, and connections at any time.</li>
      </ul>

      {/* ── 7 ── */}
      <h2 style={S.h2}>7. Advertising</h2>
      <p style={S.p}>
        The App uses Google AdMob to display rewarded advertisements. AdMob may
        collect device identifiers and advertising IDs to serve and measure ads.
        You can opt out of personalized advertising through your device&apos;s
        advertising settings. For more information, see{" "}
        <a
          href="https://policies.google.com/technologies/ads"
          style={{ color: "#4A90D9" }}
          target="_blank"
          rel="noopener noreferrer"
        >
          Google&apos;s Advertising Policies
        </a>
        .
      </p>

      {/* ── 8 ── */}
      <h2 style={S.h2}>8. Children&apos;s Privacy</h2>
      <p style={S.p}>
        Early Connect is designed exclusively for college and university
        students, mentors, and educators. The App is intended for users aged 18
        and above. We do not knowingly collect personal information from anyone
        under the age of 18. If we become aware that we have collected data from
        a person under 18, we will take steps to delete that information
        promptly.
      </p>

      {/* ── 9 ── */}
      <h2 style={S.h2}>9. College-Scoped Data</h2>
      <p style={S.p}>
        All user interactions within the App are scoped to your affiliated
        college or institution. Your profile, posts, and activities are only
        visible to other verified members of the same college. We do not enable
        cross-institution data access unless explicitly stated in a future
        feature update.
      </p>

      {/* ── 10 ── */}
      <h2 style={S.h2}>10. Random Chat</h2>
      <p style={S.p}>
        The Random Chat feature pairs you with other users within your college
        for topic-based conversations. These chats are ephemeral and limited to
        30-minute sessions. We implement safety measures including block
        detection (blocked users are never matched), and users can report
        inappropriate behavior during or after a session. Random chat messages
        are not permanently stored.
      </p>

      {/* ── 11 ── */}
      <h2 style={S.h2}>11. Third-Party Links and Services</h2>
      <p style={S.p}>
        The App may contain links to external websites or services (e.g.,
        LinkedIn, GitHub profiles shared by users, meeting links for mentor
        sessions). We are not responsible for the privacy practices of these
        third-party services. We encourage you to review their privacy policies
        independently.
      </p>

      {/* ── 12 ── */}
      <h2 style={S.h2}>12. Changes to This Privacy Policy</h2>
      <p style={S.p}>
        We may update this Privacy Policy from time to time. We will notify you
        of any material changes through in-app notifications or by updating the
        &quot;Last updated&quot; date at the top of this page. Your continued
        use of the App after the changes take effect constitutes your acceptance
        of the revised Privacy Policy.
      </p>

      {/* ── 13 ── */}
      <h2 style={S.h2}>13. Contact Us</h2>
      <p style={S.p}>
        If you have questions, concerns, or requests regarding this Privacy
        Policy or our data practices, please contact us:
      </p>
      <ul style={S.ul}>
        <li style={S.li}>
          <strong>Email:</strong>{" "}
          <a href="mailto:earlyconnect4@gmail.com" style={{ color: "#4A90D9" }}>
            earlyconnect4@gmail.com
          </a>
        </li>
        <li style={S.li}>
          <strong>App Name:</strong> Early Connect
        </li>
        <li style={S.li}>
          <strong>Developer:</strong> Ammoru
        </li>
      </ul>
    </LegalPage>
  );
}
