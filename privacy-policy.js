import Head from "next/head";

export default function PrivacyPolicy() {
  return (
    <>
      <Head>
        <title>TaskPulse - Privacy Policy</title>
        <meta name="description" content="TaskPulse Privacy Policy - Habit Tracker and Daily Task Organizer" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>

      <main className="container">

        {/* Header */}
        <header className="hero">
          <h1>🔐 Privacy Policy</h1>
          <p>TaskPulse — Habit Tracker &amp; Daily Task Organizer</p>
          <span className="badge">Effective: February 17, 2026</span>
        </header>

        {/* Disclaimer */}
        <div className="disclaimer">
          <strong>⚠️ Disclaimer:</strong> This document is provided for
          informational purposes only and does not constitute legal advice.
          If you have specific legal concerns, please consult a qualified attorney.
        </div>

        {/* Section 1 */}
        <Section number="1" title="Introduction">
          <p>
            Welcome to <strong>TaskPulse</strong>, a habit tracking and daily
            task organizer app developed by <strong>TaskPulse Studio</strong>.
            We are committed to protecting your privacy.
          </p>
          <p>
            This Privacy Policy explains what information TaskPulse handles,
            how it is used, and what rights you have as a user.
          </p>
          <p>
            By downloading or using TaskPulse, you agree to the practices
            described in this policy. If you do not agree, please discontinue
            use of the app.
          </p>
        </Section>

        {/* Section 2 */}
        <Section number="2" title="Information We Collect">
          <h3>2.1 Data You Enter Into the App</h3>
          <p>
            TaskPulse stores the following data{" "}
            <strong>locally on your device only</strong>:
          </p>
          <ul>
            <li>Habit names, descriptions, and categories</li>
            <li>Task titles and notes</li>
            <li>Completion history and streak records</li>
            <li>Optional reminder times and notification preferences</li>
            <li>Timer session records</li>
            <li>App settings and preferences (theme, language, font size)</li>
          </ul>
          <div className="highlight-box">
            🔒 <strong>This data never leaves your device.</strong> TaskPulse
            does not transmit it to any server, cloud, or external system
            controlled by TaskPulse Studio.
          </div>

          <h3>2.2 Technical Data Collected by Third Parties</h3>
          <p>
            TaskPulse itself does not collect crash logs, usage statistics,
            or diagnostic data. However, the platform you use to download
            the app — such as the <strong>Amazon Appstore</strong> — may
            independently collect certain technical information including:
          </p>
          <ul>
            <li>Device model and operating system version</li>
            <li>App install and update events</li>
            <li>Crash reports</li>
          </ul>
          <p>
            This data is collected by Amazon under{" "}
            <strong>Amazon&apos;s own Privacy Policy</strong>, not by
            TaskPulse Studio.
          </p>
        </Section>

        {/* Section 3 */}
        <Section number="3" title="How Your Information Is Stored and Used">
          <p>All data you enter into TaskPulse is:</p>
          <ul className="yes-list">
            <li>Stored locally on your device using secure local database storage</li>
            <li>Used only to display your habits, tasks, statistics, and reminders</li>
            <li>Never uploaded to external servers by TaskPulse Studio</li>
            <li>Never sold, rented, or shared with any third party</li>
          </ul>

          <h3>Optional Backup and Export</h3>
          <p>
            If you choose to use the backup/export feature, your data is
            exported to a <strong>JSON or CSV file</strong> on your own device.
            This file is entirely under your control. TaskPulse Studio does
            not receive or store any copy of this file.
          </p>
        </Section>

        {/* Section 4 */}
        <Section number="4" title="Third-Party Services">
          <h3>What TaskPulse Does NOT Use:</h3>
          <ul className="no-list">
            <li>Google Analytics or Firebase Analytics</li>
            <li>Advertising networks or ad SDKs</li>
            <li>Social login (no Google, Facebook, or Apple sign-in)</li>
            <li>Cloud database or external API calls</li>
            <li>In-app purchases (at this time)</li>
          </ul>

          <h3>What Third Parties May Independently Collect:</h3>
          <ul>
            <li>
              <strong>Amazon Appstore:</strong> Collects install/update events,
              device info, and crash diagnostics under its own privacy policy
            </li>
            <li>
              <strong>Your Device Manufacturer:</strong> May collect
              system-level diagnostics independently of TaskPulse
            </li>
          </ul>
        </Section>

        {/* Section 5 */}
        <Section number="5" title="Data Security">
          <ul>
            <li>
              All your data is stored <strong>locally on your device</strong>{" "}
              and never transmitted over the internet
            </li>
            <li>The app works fully offline — no internet connection required</li>
            <li>
              TaskPulse Studio cannot access, view, or retrieve your personal
              data stored on your device
            </li>
          </ul>
          <h3>Your Responsibilities:</h3>
          <ul>
            <li>Protect your device with a screen lock or PIN</li>
            <li>Keep your device and operating system updated</li>
            <li>Store exported backup files in a secure location</li>
            <li>Be aware that others with device access may view your app data</li>
          </ul>
        </Section>

        {/* Section 6 */}
        <Section number="6" title="Children&apos;s Privacy">
          <p>
            TaskPulse is <strong>not directed to children under the age of 13</strong>.
            We do not knowingly collect or process personal information from
            children under 13.
          </p>
          <p>
            Since all data is stored locally on the user&apos;s device, no
            personal information is transmitted to TaskPulse Studio from
            any user, including children.
          </p>
          <p>
            If you believe a child under 13 has shared personal information
            with us via email support, please contact us and we will
            promptly delete that information.
          </p>
        </Section>

        {/* Section 7 */}
        <Section number="7" title="Your Rights and Choices">
          <h3>Delete Your Data:</h3>
          <ul>
            <li>
              Use <strong>Settings → Data &amp; Backup → Clear All Data</strong>{" "}
              to permanently delete everything
            </li>
            <li>
              Or <strong>uninstall the app</strong> to remove all locally
              stored data
            </li>
          </ul>

          <h3>Export Your Data:</h3>
          <ul>
            <li>
              Use <strong>Settings → Export Data</strong> to download your
              data in JSON or CSV format
            </li>
          </ul>

          <h3>GDPR Rights (EU Users):</h3>
          <ul>
            <li>Right to access information we hold about you</li>
            <li>Right to correct inaccurate information</li>
            <li>Right to request deletion of your data</li>
          </ul>

          <h3>CCPA Rights (California Users):</h3>
          <p>
            Since TaskPulse does not collect, sell, or share personal data,
            there is nothing to disclose beyond what is stated in this policy.
          </p>
        </Section>

        {/* Section 8 */}
        <Section number="8" title="International Users">
          <p>
            TaskPulse is available globally. Since all data is stored locally
            on your device and is not transmitted to external servers, there
            is no international data transfer on the part of TaskPulse Studio.
          </p>
          <p>
            If you contact us for support via email, your communications may
            be processed in the country where TaskPulse Studio is located.
            By contacting us, you consent to this limited processing.
          </p>
        </Section>

        {/* Section 9 */}
        <Section number="9" title="Changes to This Privacy Policy">
          <p>TaskPulse Studio may update this Privacy Policy from time to time:</p>
          <ul>
            <li>
              The <strong>&quot;Last Updated&quot;</strong> date at the bottom
              will be revised with any changes
            </li>
            <li>
              Significant changes may be communicated through an in-app notice
            </li>
            <li>
              Continued use of the app after changes means you accept the
              updated policy
            </li>
          </ul>
        </Section>

        {/* Section 10 */}
        <Section number="10" title="Contact Us">
          <p>
            If you have any questions or concerns regarding this Privacy Policy,
            please contact us:
          </p>
          <div className="contact-box">
            <p>🏠 <strong>TaskPulse Studio</strong></p>
            <p>
              📧 Email:{" "}
              <a href="mailto:omarguernounn@gmail.com">
                omarguernounn@gmail.com
              </a>
            </p>
            <p>
              🕐 We aim to respond within{" "}
              <strong>5 business days</strong>.
            </p>
          </div>
        </Section>

        {/* Footer */}
        <footer className="footer">
          <p>
            <strong>TaskPulse</strong> — Your Daily Progress Companion
          </p>
          <p>Last updated: <strong>February 17, 2026</strong></p>
          <p>© 2026 TaskPulse Studio. All rights reserved.</p>
        </footer>

      </main>

      <style jsx>{`
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        .container {
          font-family: "Segoe UI", Arial, sans-serif;
          max-width: 860px;
          margin: 0 auto;
          padding: 40px 24px 80px;
          line-height: 1.8;
          color: #1e293b;
          background: #f8fafc;
          min-height: 100vh;
        }

        /* Hero Header */
        .hero {
          background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
          color: white;
          padding: 40px 36px;
          border-radius: 16px;
          margin-bottom: 32px;
          box-shadow: 0 8px 32px rgba(99, 102, 241, 0.2);
        }

        .hero h1 {
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 6px;
        }

        .hero p {
          font-size: 1rem;
          opacity: 0.9;
          margin-bottom: 14px;
        }

        .badge {
          display: inline-block;
          background: rgba(255, 255, 255, 0.18);
          border: 1px solid rgba(255, 255, 255, 0.35);
          color: white;
          font-size: 0.78rem;
          padding: 4px 14px;
          border-radius: 20px;
        }

        /* Disclaimer */
        .disclaimer {
          background: #fffbeb;
          border-left: 4px solid #f59e0b;
          padding: 14px 20px;
          border-radius: 0 8px 8px 0;
          margin-bottom: 28px;
          font-size: 0.92rem;
          color: #78350f;
        }

        /* Section Card */
        .section-card {
          background: white;
          border-radius: 12px;
          padding: 28px 32px;
          margin-bottom: 20px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
          border: 1px solid #e2e8f0;
        }

        .section-title {
          font-size: 1.15rem;
          font-weight: 700;
          color: #6366f1;
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .num {
          background: #eef2ff;
          color: #6366f1;
          font-size: 0.8rem;
          font-weight: 700;
          width: 26px;
          height: 26px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .section-card h3 {
          font-size: 0.98rem;
          font-weight: 600;
          color: #374151;
          margin: 18px 0 8px;
        }

        .section-card p {
          font-size: 0.96rem;
          color: #374151;
          margin-bottom: 12px;
        }

        .section-card ul {
          padding-left: 20px;
          margin: 8px 0 14px;
        }

        .section-card ul li {
          font-size: 0.96rem;
          color: #374151;
          margin-bottom: 7px;
        }

        .section-card ul.no-list {
          list-style: none;
          padding-left: 0;
        }

        .section-card ul.no-list li::before {
          content: "❌ ";
        }

        .section-card ul.yes-list {
          list-style: none;
          padding-left: 0;
        }

        .section-card ul.yes-list li::before {
          content: "✅ ";
        }

        /* Highlight Box */
        .highlight-box {
          background: #eef2ff;
          border: 1px solid #c7d2fe;
          border-radius: 8px;
          padding: 14px 18px;
          margin: 14px 0;
          font-size: 0.95rem;
          color: #3730a3;
        }

        /* Contact Box */
        .contact-box {
          background: linear-gradient(135deg, #eef2ff 0%, #f0fdf4 100%);
          border: 1px solid #c7d2fe;
          border-radius: 10px;
          padding: 20px 24px;
          margin-top: 14px;
        }

        .contact-box p {
          margin-bottom: 7px !important;
        }

        .contact-box a {
          color: #6366f1;
          font-weight: 600;
          text-decoration: none;
        }

        .contact-box a:hover {
          text-decoration: underline;
        }

        /* Footer */
        .footer {
          text-align: center;
          margin-top: 40px;
          padding: 24px;
          border-top: 1px solid #e2e8f0;
          color: #64748b;
          font-size: 0.88rem;
          line-height: 2;
        }

        .footer strong {
          color: #6366f1;
        }

        /* Responsive */
        @media (max-width: 600px) {
          .container {
            padding: 16px 14px 60px;
          }
          .hero {
            padding: 28px 20px;
          }
          .hero h1 {
            font-size: 1.5rem;
          }
          .section-card {
            padding: 20px 18px;
          }
        }
      `}</style>
    </>
  );
}

// Reusable Section Component
function Section({ number, title, children }) {
  return (
    <div className="section-card">
      <h2 className="section-title">
        <span className="num">{number}</span>
        {title}
      </h2>
      {children}
    </div>
  );
}
