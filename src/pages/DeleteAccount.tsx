import LegalNav from "@/components/LegalNav";
import LegalFooter from "@/components/LegalFooter";

const DeleteAccount = () => {
  const lastUpdated = "August 2026";
  const tocItems = [
    { id: "introduction", label: "1. Introduction" },
    { id: "how-to-delete", label: "2. How to Delete Your Account" },
    { id: "data-deleted", label: "3. Data That Will Be Deleted" },
    { id: "data-retention", label: "4. Data Retention Policy" },
    { id: "manage-data", label: "5. Delete Specific Data Without Deleting Your Account" },
    { id: "contact", label: "6. Contact Support" },
  ];

  return (
    <>
      <LegalNav />
      <main className="legal-container">
        <header className="legal-header">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6">
            {/* <Shield className="w-8 h-8 text-primary" /> */}
            <img src="/logoo.png" alt="PicNova Logo" className="w-full h-full object-cover rounded-sm" />
          </div>
          <h1 className="legal-title">Delete Data</h1>
          <p className="legal-subtitle">Last Updated: {lastUpdated}</p>
        </header>

        {/* Table of Contents */}
        <nav className="legal-toc">
          <h2 className="legal-toc-title">Table of Contents</h2>
          <ul className="legal-toc-list">
            {tocItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="legal-toc-link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Section 1: Introduction */}
        <section id="introduction" className="legal-section">
          <h2 className="legal-section-title">1. Introduction</h2>
          <p className="legal-text">
            At PicNova, we respect your privacy and give you full control over your data. You can request to delete your account and all associated personal data at any time.
          </p>
          <div className="legal-highlight-box">
            <p className="legal-text mb-0">
              <strong>Warning:</strong> Account deletion is permanent and cannot be undone. Once processed, you will lose access to all your generated images, history, and account information.
            </p>
          </div>
        </section>

        {/* Section 2: How to Delete Account (Steps) */}
        <section id="how-to-delete" className="legal-section">
          <h2 className="legal-section-title">2. How to Delete Your Account</h2>
          <p className="legal-text">
            There are two ways to request the deletion of your PicNova account and associated data:
          </p>

          <h3 className="legal-subsection-title">Option A: In-App Deletion (Recommended)</h3>
          <ul className="legal-list">
            <li>Open the <strong>PicNova app</strong> on your mobile device.</li>
            <li>Navigate to the <strong>Settings</strong> or <strong>Profile</strong> section.</li>
            <li>Tap on the <strong>"Delete Account"</strong> option in Personal Info section.</li>
            <li>Follow the on-screen prompts to confirm your deletion request.</li>
          </ul>

          <h3 className="legal-subsection-title">Option B: Email Request</h3>
          <ul className="legal-list">
            <li>Send an email to our support team at <strong>basit@coderzpark.com</strong> from the email address associated with your PicNova account.</li>
            <li>Use the subject line: <strong>"Account Deletion Request"</strong>.</li>
            <li>Include the following message: <em>"Please delete my PicNova account and all associated data."</em></li>
          </ul>
        </section>

        {/* Section 3: Data That Will Be Deleted */}
        <section id="data-deleted" className="legal-section">
          <h2 className="legal-section-title">3. Data That Will Be Deleted</h2>
          <p className="legal-text">
            Upon processing your account deletion request, the following information will be permanently removed from our systems:
          </p>
          <ul className="legal-list">
            <li><strong>User Account Details:</strong> Name, email address, and phone number etc.</li>
            <li><strong>Media Content:</strong> All AI-generated images, enhanced photos, and processing history.</li>
            <li><strong>App Data:</strong> Stored prompts, project drafts, and user preferences.</li>
          </ul>
        </section>

        {/* Section 4: Data Retention Policy */}
        <section id="data-retention" className="legal-section">
          <h2 className="legal-section-title">4. Data Retention Policy</h2>
          <p className="legal-text">
            After initiating an account deletion request:
          </p>
          <ul className="legal-list">
            <li>Your data may be retained in securely encrypted backups for up to <strong>30 days</strong> to comply with our security protocols, legal obligations, and fraud prevention measures.</li>
            <li>During this 30-day period, your account will be inactive and inaccessible.</li>
            <li>Following this period, all your data will be permanently and irreversibly deleted from our active databases and backup systems.</li>
          </ul>
        </section>

        {/* Section 5: Optional Data Control */}
        <section id="manage-data" className="legal-section">
          <h2 className="legal-section-title">5. Delete Specific Data Without Deleting Your Account</h2>
          <p className="legal-text">
            Users can also delete certain data without deleting their account.
          </p>

          <h3 className="legal-subsection-title mt-4">How to delete generated images:</h3>
          <ul className="legal-list">
            <li>Open the <strong>PicNova app</strong></li>
            <li>Go to your <strong>gallery or history</strong></li>
            <li>Select the image</li>
            <li>Tap the <strong>delete option</strong></li>
          </ul>

          <h3 className="legal-subsection-title mt-4">What data can be deleted:</h3>
          <ul className="legal-list">
            <li>AI-generated images</li>
            <li>Image history</li>
            <li>Saved prompts (if applicable)</li>
          </ul>

          <h3 className="legal-subsection-title mt-4">Retention:</h3>
          <ul className="legal-list">
            <li>Deleted images are permanently removed from our systems within <strong>24–48 hours</strong>.</li>
          </ul>

          <h3 className="legal-subsection-title mt-4">Export your data:</h3>
          <p className="legal-text">
            Before deleting your account, you can download a copy of your data directly from the App via <strong>Settings &gt; Privacy Controls &gt; Download a copy of your data</strong>. Your data is exported as a structured JSON file (account details, prompts, generation history, and usage data) and saved directly to your device.
          </p>
        </section>

        {/* Section 6: Contact Support */}
        <section id="contact" className="legal-section">
          <h2 className="legal-section-title">6. Contact Support</h2>
          <p className="legal-text">
            If you need assistance with the account deletion process or have any questions about how your data is handled, please reach out to us:
          </p>
          <ul className="legal-list">
            <li><strong>Support Email:</strong> <a href="mailto:basit@coderzpark.com" className="text-primary hover:underline font-medium">basit@coderzpark.com</a></li>
          </ul>
          <p className="legal-text mt-4">
            We aim to process all data deletion requests promptly and transparently in accordance with our Privacy Policy.
          </p>
        </section>

        <LegalFooter />
      </main>
    </>
  );
};

export default DeleteAccount;
