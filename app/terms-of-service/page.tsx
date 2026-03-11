import type { Metadata } from "next";
import LegalPage from "../../components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service – Early Connect",
  description: "Terms of Service for the Early Connect mobile application.",
};

const S = {
  h2: { fontSize: 22, fontWeight: 600, color: "#1a1a2e", marginTop: 36, marginBottom: 12 },
  h3: { fontSize: 17, fontWeight: 600, color: "#374151", marginTop: 24, marginBottom: 8 },
  p: { fontSize: 15, color: "#374151", marginBottom: 12 },
  ul: { paddingLeft: 24, marginBottom: 16 },
  li: { fontSize: 15, color: "#374151", marginBottom: 6 },
};

export default function TermsOfServicePage() {
  return (
    <LegalPage title="Terms of Service" lastUpdated="March 11, 2026">
      <p style={S.p}>
        These Terms of Service (&quot;Terms&quot;) govern your access to and use
        of the Early Connect mobile application (&quot;App&quot;) operated by
        Ammoru (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). By creating
        an account or using the App, you agree to be bound by these Terms.
      </p>

      {/* ── 1 ── */}
      <h2 style={S.h2}>1. Eligibility</h2>
      <p style={S.p}>
        Early Connect is designed for college and university students, mentors,
        and educators. To use the App, you must:
      </p>
      <ul style={S.ul}>
        <li style={S.li}>Be at least 18 years of age.</li>
        <li style={S.li}>Be affiliated with a participating college or university.</li>
        <li style={S.li}>Provide accurate and complete registration information.</li>
        <li style={S.li}>Maintain the security of your account credentials.</li>
      </ul>

      {/* ── 2 ── */}
      <h2 style={S.h2}>2. Account Registration</h2>
      <p style={S.p}>
        You must create an account using a valid email address. You are
        responsible for all activity under your account. You agree to:
      </p>
      <ul style={S.ul}>
        <li style={S.li}>Provide truthful, accurate, and current information during registration.</li>
        <li style={S.li}>Keep your login credentials confidential and not share them with others.</li>
        <li style={S.li}>Notify us immediately of any unauthorized access to your account.</li>
        <li style={S.li}>Not create multiple accounts or accounts using false information.</li>
      </ul>

      {/* ── 3 ── */}
      <h2 style={S.h2}>3. Acceptable Use</h2>
      <p style={S.p}>When using the App, you agree <strong>not</strong> to:</p>
      <ul style={S.ul}>
        <li style={S.li}>Harass, bully, threaten, or intimidate other users.</li>
        <li style={S.li}>Post or share content that is abusive, defamatory, obscene, sexually explicit, or promotes violence or hate speech.</li>
        <li style={S.li}>Impersonate any person or entity, or falsely represent your affiliation with a college.</li>
        <li style={S.li}>Use the App to send spam, advertisements, or unsolicited messages.</li>
        <li style={S.li}>Collect, scrape, or harvest data from the App or other users without consent.</li>
        <li style={S.li}>Attempt to circumvent security features, block mechanisms, or safety measures.</li>
        <li style={S.li}>Upload malicious files, viruses, or any software intended to damage the App.</li>
        <li style={S.li}>Use the Random Chat feature for solicitation, harassment, or explicit content.</li>
        <li style={S.li}>Interfere with the operations or infrastructure of the App.</li>
        <li style={S.li}>Violate any applicable laws, regulations, or third-party rights.</li>
      </ul>

      {/* ── 4 ── */}
      <h2 style={S.h2}>4. User-Generated Content</h2>

      <h3 style={S.h3}>4.1 Your Content</h3>
      <p style={S.p}>
        You retain ownership of the content you create and share through the
        App, including posts, comments, images, and profile information. By
        posting content, you grant us a non-exclusive, royalty-free,
        sublicensable license to use, display, and distribute your content
        within the App for the purpose of providing our services.
      </p>

      <h3 style={S.h3}>4.2 Content Standards</h3>
      <p style={S.p}>All content must:</p>
      <ul style={S.ul}>
        <li style={S.li}>Be accurate and not misleading.</li>
        <li style={S.li}>Comply with applicable laws and regulations.</li>
        <li style={S.li}>Not infringe any intellectual property rights of others.</li>
        <li style={S.li}>Be appropriate for a college/professional networking environment.</li>
      </ul>

      <h3 style={S.h3}>4.3 Content Moderation</h3>
      <p style={S.p}>
        We reserve the right to remove, modify, or restrict any content that
        violates these Terms or is reported by other users. We may take action
        on reports of inappropriate behavior, including but not limited to
        content removal, account suspension, or permanent bans.
      </p>

      {/* ── 5 ── */}
      <h2 style={S.h2}>5. Mentor Sessions</h2>
      <p style={S.p}>
        The App facilitates mentoring sessions between users. By using this
        feature, you acknowledge that:
      </p>
      <ul style={S.ul}>
        <li style={S.li}>Mentor sessions are voluntary and between peers.</li>
        <li style={S.li}>We do not verify the credentials or qualifications of mentors.</li>
        <li style={S.li}>Meeting links shared are the responsibility of the participating users.</li>
        <li style={S.li}>Session feedback and ratings help maintain quality but are subjective.</li>
        <li style={S.li}>We are not liable for any advice, information, or outcomes resulting from mentor sessions.</li>
      </ul>

      {/* ── 6 ── */}
      <h2 style={S.h2}>6. Random Chat</h2>
      <p style={S.p}>
        The Random Chat feature pairs users from the same college for topic-based
        conversations. By using Random Chat, you agree to:
      </p>
      <ul style={S.ul}>
        <li style={S.li}>Engage respectfully and appropriately.</li>
        <li style={S.li}>Not share explicit, harmful, or illegal content.</li>
        <li style={S.li}>Report any inappropriate behavior using the in-app reporting feature.</li>
        <li style={S.li}>Accept that chats are ephemeral (limited to 30-minute sessions) and are not stored permanently.</li>
      </ul>

      {/* ── 7 ── */}
      <h2 style={S.h2}>7. Connections and Networking</h2>
      <p style={S.p}>
        The App allows you to send and receive connection requests within your
        college. You can block users you do not wish to interact with. Blocked
        users cannot see your profile, send you messages, or be matched with you
        in Random Chat. Connection status and interactions are limited to users
        within your same institution.
      </p>

      {/* ── 8 ── */}
      <h2 style={S.h2}>8. Notifications</h2>
      <p style={S.p}>
        The App may send push notifications and in-app notifications for
        connection requests, messages, session updates, and other activities. You
        can manage notification preferences (including 18 notification
        categories, sound, and vibration) through the App settings. You can
        disable push notifications through your device&apos;s system settings.
      </p>

      {/* ── 9 ── */}
      <h2 style={S.h2}>9. Advertisements</h2>
      <p style={S.p}>
        The App displays rewarded advertisements via Google AdMob. By using the
        App, you acknowledge that advertisements may be shown and that ad-related
        data may be collected according to Google&apos;s advertising policies. Ads
        may be required to access certain features (such as Random Chat).
      </p>

      {/* ── 10 ── */}
      <h2 style={S.h2}>10. Intellectual Property</h2>
      <p style={S.p}>
        The App, including its design, features, code, logos, and branding, is
        the intellectual property of Ammoru and is protected by applicable
        intellectual property laws. You may not copy, modify, distribute, sell,
        or lease any part of the App without our prior written consent.
      </p>

      {/* ── 11 ── */}
      <h2 style={S.h2}>11. Termination</h2>
      <p style={S.p}>
        We reserve the right to suspend or terminate your account at any time,
        with or without notice, for:
      </p>
      <ul style={S.ul}>
        <li style={S.li}>Violating these Terms or our community guidelines.</li>
        <li style={S.li}>Engaging in behavior that harms other users or the platform.</li>
        <li style={S.li}>Providing false or misleading registration information.</li>
        <li style={S.li}>Any other reason we deem necessary to protect the community.</li>
      </ul>
      <p style={S.p}>
        You may delete your account at any time through the App or by contacting
        us at{" "}
        <a href="mailto:earlyconnect4@gmail.com" style={{ color: "#4A90D9" }}>
          earlyconnect4@gmail.com
        </a>
        . Upon termination, your data will be handled in accordance with our{" "}
        <a href="/privacy-policy" style={{ color: "#4A90D9" }}>
          Privacy Policy
        </a>
        .
      </p>

      {/* ── 12 ── */}
      <h2 style={S.h2}>12. Disclaimers</h2>
      <p style={S.p}>
        The App is provided &quot;as is&quot; and &quot;as available&quot;
        without warranties of any kind, either express or implied. We do not
        warrant that the App will be uninterrupted, error-free, or secure. We
        are not responsible for the accuracy or reliability of any user-generated
        content, mentor advice, or information shared through the App.
      </p>

      {/* ── 13 ── */}
      <h2 style={S.h2}>13. Limitation of Liability</h2>
      <p style={S.p}>
        To the maximum extent permitted by applicable law, Ammoru and its
        affiliates shall not be liable for any indirect, incidental, special,
        consequential, or punitive damages arising from your use of the App,
        including but not limited to loss of data, loss of profits, or personal
        injury resulting from interactions with other users.
      </p>

      {/* ── 14 ── */}
      <h2 style={S.h2}>14. Indemnification</h2>
      <p style={S.p}>
        You agree to indemnify and hold harmless Ammoru, its affiliates,
        officers, and employees from any claims, damages, losses, or expenses
        arising from your use of the App, your violation of these Terms, or your
        infringement of any third-party rights.
      </p>

      {/* ── 15 ── */}
      <h2 style={S.h2}>15. Governing Law</h2>
      <p style={S.p}>
        These Terms shall be governed by and construed in accordance with the
        laws of India. Any disputes arising from these Terms shall be subject to
        the exclusive jurisdiction of the courts located in India.
      </p>

      {/* ── 16 ── */}
      <h2 style={S.h2}>16. Changes to These Terms</h2>
      <p style={S.p}>
        We may update these Terms from time to time. We will notify you of
        material changes through in-app notifications or by updating the
        &quot;Last updated&quot; date. Your continued use of the App after
        changes take effect constitutes acceptance of the revised Terms.
      </p>

      {/* ── 17 ── */}
      <h2 style={S.h2}>17. Contact Us</h2>
      <p style={S.p}>
        If you have questions about these Terms, please contact us:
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
