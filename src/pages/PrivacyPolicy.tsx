import LegalNav from "@/components/LegalNav";
import LegalFooter from "@/components/LegalFooter";

const PrivacyPolicy = () => {
  const lastUpdated = "September 2026";

  const tocItems = [
    { id: "introduction", label: "1. Introduction" },
    { id: "information-collected", label: "2. Information We Collect" },
    { id: "prompt-data", label: "3. AI-Generated Content & Prompt Data" },
    { id: "reporting-data", label: "4. Content Reporting Data" },
    { id: "ai-processing", label: "5. AI Image Processing" },
    { id: "data-usage", label: "6. How We Use Your Data" },
    { id: "data-storage", label: "7. Data Storage & Retention" },
    { id: "advertising", label: "8. Advertising" },
    { id: "third-party", label: "9. Third-Party Services" },
    { id: "data-security", label: "10. Data Security" },
    { id: "childrens-privacy", label: "11. Age Requirements & Children's Privacy" },
    { id: "user-rights", label: "12. Your Rights & Choices" },
    { id: "international", label: "13. International Data Transfers" },
    { id: "policy-updates", label: "14. Policy Updates" },
    { id: "contact", label: "15. Contact Us" },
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
          <h1 className="legal-title">Privacy Policy</h1>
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
            Welcome to PicNova. It is an innovative mobile application that leverages advanced artificial intelligence technology to provide image generation, enhancement, restoration, and creative transformation services. We are committed to protecting your privacy and ensuring the security of your personal information.
          </p>
          <p className="legal-text">
            This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application PicNova, available on the Google Play Store (the "App" or "Service"). Please read this Privacy Policy carefully. By accessing or using PicNova, you acknowledge that you have read, understood, and agree to be bound by all the terms of this Privacy Policy.
          </p>
          <p className="legal-text">
            If you do not agree with the terms of this Privacy Policy, please do not access or use the App. We reserve the right to make changes to this Privacy Policy at any time and for any reason. We will alert you about any changes by updating the "Last Updated" date of this Privacy Policy. You are encouraged to periodically review this Privacy Policy to stay informed of updates.
          </p>
          <div className="legal-highlight-box">
            <p className="legal-text mb-0">
              <strong>Important:</strong> This Privacy Policy applies to all users of PicNova, regardless of location. However, certain provisions may be specifically applicable to users in the European Economic Area (EEA), United Kingdom, California, or other jurisdictions with specific privacy regulations.
            </p>
          </div>
        </section>

        {/* Section 2: Information We Collect */}
        <section id="information-collected" className="legal-section">
          <h2 className="legal-section-title">2. Information We Collect</h2>
          <p className="legal-text">
            We collect information from you in various ways when you use our App. The types of information we may collect include personal data that you voluntarily provide to us, information automatically collected when you use the App, and information obtained from third-party sources.
          </p>

          <h3 className="legal-subsection-title">2.1 Images and Media Content</h3>
          <p className="legal-text">
            When you use PicNova's image generation and enhancement features, we process the images you upload or create within the App. This includes:
          </p>
          <ul className="legal-list">
            <li>Photographs uploaded from your device's camera roll or gallery for enhancement, restoration, or transformation purposes</li>
            {/* <li>Images captured directly through the App's camera integration functionality</li> */}
            <li>AI-generated images created based on your text prompts and creative inputs</li>
            <li>Modified, enhanced, or transformed versions of original images processed through our AI systems</li>
            <li>Metadata associated with uploaded images, which may include creation date, file size, resolution, and format information</li>
          </ul>

          <h3 className="legal-subsection-title">2.2 Device and Technical Information</h3>
          <p className="legal-text">
            To provide core App functionality, we collect a limited amount of technical information:
          </p>
          <ul className="legal-list">
            <li>Push notification token: if you enable notifications, we generate and store a push notification token so we can deliver system and service-related notifications to your device</li>
            <li>Network connectivity status: we detect whether your device is online or offline so the App can function correctly and inform you when a connection is unavailable. This is processed on your device and is not stored on our servers</li>
            <li>Advertising ID: to serve the interstitial ads described in Section 8, Google AdMob accesses your device's advertising identifier (e.g., the Google Advertising ID). See Section 8 for full details on how this is used</li>
          </ul>
          <p className="legal-text">
            We do not collect your device model, manufacturer, operating system version, mobile carrier, IP address, screen resolution, language settings, or storage and memory statistics.
          </p>

          <h3 className="legal-subsection-title">2.3 Account Information (Optional)</h3>
          <p className="legal-text">
            If you choose to create an account with PicNova or sign in using third-party authentication services, we may collect:
          </p>
          <ul className="legal-list">
            <li>Email address provided during registration or obtained from linked social accounts</li>
            <li>Phone number provided during account registration</li>
            <li>Username or display name you choose for your PicNova profile</li>
            <li>Profile picture, if you choose to upload one or link from a connected social account</li>
            <li>Authentication tokens and credentials necessary for account security and access management (including JWT-based authentication)</li>
            <li>Account preferences, saved projects, and user-generated content associated with your account</li>
            <li>Social login profile data (if you sign in using Google, we collect your name, email, and profile picture)</li>
          </ul>

          <h3 className="legal-subsection-title">2.4 Communications Data</h3>
          <p className="legal-text">
            When you contact us for support or provide feedback, we collect:
          </p>
          <ul className="legal-list">
            <li>Email correspondence and support ticket communications</li>
            <li>Feedback, suggestions, and feature requests you submit</li>
            <li>Bug reports and technical issue descriptions</li>
          </ul>

          <h3 className="legal-subsection-title">2.5 Additional Application Data</h3>
          <p className="legal-text">
            To provide our AI features and community template services, we also collect:
          </p>
          <ul className="legal-list">
            <li>AI generation history (prompt, model used, resolution, timestamp)</li>
            <li>Content reports submitted by users</li>
            <li>Community publish activity (title, description, category of published templates)</li>
          </ul>
        </section>

        {/* Section 3: AI-Generated Content & Prompt Data */}
        <section id="prompt-data" className="legal-section">
          <h2 className="legal-section-title">3. AI-Generated Content & Prompt Data</h2>
          <p className="legal-text">
            To ensure the security, integrity, and compliance of our AI image generation services, we implement specific policies regarding prompt inputs:
          </p>
          <ul className="legal-list">
            <li>Every prompt you submit is checked in real time by an automated moderation system before an image is generated.</li>
            <li>Prompts that pass moderation are stored together with the generated image record for your generation history.</li>
            <li>Prompts that are flagged or blocked by moderation are rejected immediately and are not stored in our database. A record of the block event (violation category and timestamp) may appear temporarily in our operational server logs, used only to monitor service health and abuse patterns, and is not retained in a queryable, user-linked audit table.</li>
          </ul>
        </section>

        {/* Section 4: Content Reporting Data */}
        <section id="reporting-data" className="legal-section">
          <h2 className="legal-section-title">4. Content Reporting Data</h2>
          <p className="legal-text">
            PicNova provides mechanisms for users to report content that violates our policies. When you report content:
          </p>
          <ul className="legal-list">
            <li>When a user submits a content report, we collect: the reported image ID, reporter email address, report category, and description.</li>
            <li>This data is used solely to review and act on content violations.</li>
            <li>Reporter identity is kept confidential from the content creator.</li>
          </ul>
        </section>

        {/* Section 5: AI Image Processing */}
        <section id="ai-processing" className="legal-section">
          <h2 className="legal-section-title">5. AI Image Processing</h2>
          <p className="legal-text">
            PicNova utilizes state-of-the-art third-party artificial intelligence and machine learning technologies, including the SeeDreamModel 4.0 API, to provide our image generation, enhancement, and transformation services. Understanding how your images and text prompts are processed by these external partners is essential to your privacy, and we are committed to complete transparency in this regard.
          </p>

          <h3 className="legal-subsection-title">5.1 Third-Party Processing of Your Data</h3>
          <p className="legal-text">
            To deliver our core features, we securely transmit the text prompts and images you submit to our trusted third-party AI service providers. This means:
          </p>
          <ul className="legal-list">
            <li><strong>Data Sharing for Core Functionality:</strong> Your images and text inputs are shared with our AI partner (such as the provider of SeeDreamModel 4.0) exclusively for the purpose of generating, analyzing, or editing the requested image.</li>
            <li><strong>No Extraneous Data Shared:</strong> We only transmit the specific image or text prompt required for the AI to perform its task. We do not link these prompts or images to your personal identity (such as your name or email) when sending them to the third-party processor.</li>
            <li><strong>Automated Processing:</strong> The third-party AI analyzes your submitted content automatically to generate, enhance, restore, or apply creative transformations to the image.</li>
          </ul>

          <h3 className="legal-subsection-title">5.2 Data Security and Retention During AI Processing</h3>
          <p className="legal-text">
            We ensure that our third-party AI providers handle your data with strict privacy protocols:
          </p>
          <ul className="legal-list">
            <li><strong>Secure Transmission:</strong> Images and text prompts are transmitted to the third-party API using secure, encrypted protocols (e.g., TLS).</li>
            <li><strong>Temporary Handling:</strong> Our AI partners are required to process your data only for the duration necessary to fulfill your request. The data is handled in secure, isolated computational environments.</li>
            <li><strong>No Persistent Retention by Partners:</strong> Uploaded images and generated outputs are not permanently stored by our third-party AI providers. They are returned to PicNova and routinely purged from the third-party's processing servers shortly after completion.</li>
          </ul>

          <h3 className="legal-subsection-title">5.3 AI Model Training Disclosure</h3>
          <div className="legal-highlight-box">
            <p className="legal-text mb-0">
              <strong>Transparency Commitment:</strong> Neither PicNova nor our third-party AI processor uses your personal images, generated content, or text prompts to train general machine learning or AI models without explicit consent. The data you submit is used strictly to provide the requested service and remains private.
            </p>
          </div>
        </section>

        {/* Section 6: How We Use Your Data */}
        <section id="data-usage" className="legal-section">
          <h2 className="legal-section-title">6. How We Use Your Data</h2>
          <p className="legal-text">
            We use the information we collect for specific purposes, all aimed at providing and supporting your PicNova experience. Our data usage practices are guided by the principles of data minimization, purpose limitation, and transparency.
          </p>

          <h3 className="legal-subsection-title">6.1 Service Provision and Core Functionality</h3>
          <ul className="legal-list">
            <li>Securely transmit your images and text prompts to our third-party AI provider to generate, enhance, or transform images.</li>
            <li>Enable saving, exporting, and sharing of processed images on your local device or via standard sharing extensions.</li>
            <li>Maintain your free generation credit balance and apply applicable usage limits.</li>
          </ul>

          <h3 className="legal-subsection-title">6.2 Service Maintenance and Bug Fixing</h3>
          <ul className="legal-list">
            <li>Identify technical issues and crashes reported by users to optimize system resources and ensure app stability.</li>
            <li>Test and validate necessary technical updates before release to ensure continued quality.</li>
          </ul>

          <h3 className="legal-subsection-title">6.3 Personalization and User Experience</h3>
          <ul className="legal-list">
            <li>Remember any manual preferences, settings, and customization choices you intentionally set within the App.</li>
            <li>Deliver relevant tips and tutorials to help you maximize PicNova's capabilities.</li>
          </ul>

          <h3 className="legal-subsection-title">6.4 Communication and Support</h3>
          <ul className="legal-list">
            <li>Respond directly to your inquiries, support requests, and feedback submissions.</li>
            <li>Send important service announcements, security alerts, and policy updates.</li>
            <li>Provide technical assistance and troubleshooting guidance.</li>
          </ul>

          <h3 className="legal-subsection-title">6.5 Legal and Safety Purposes</h3>
          <ul className="legal-list">
            <li>Comply with applicable laws, regulations, and legal processes.</li>
            <li>Enforce our Terms of Service and other agreements.</li>
            <li>Protect against fraudulent, unauthorized, or illegal activity.</li>
            <li>Ensure the safety and security of our users and services.</li>
          </ul>
        </section>

        {/* Section 7: Data Storage & Retention */}
        <section id="data-storage" className="legal-section">
          <h2 className="legal-section-title">7. Data Storage & Retention</h2>
          <p className="legal-text">
            We are committed to retaining your personal information only for as long as necessary to fulfill the purposes for which it was collected, comply with our legal obligations, resolve disputes, and enforce our agreements.
          </p>

          <h3 className="legal-subsection-title">7.1 Image Retention Policies</h3>
          <ul className="legal-list">
            <li><strong>Processing Images:</strong> Images uploaded for AI processing are used to provide the requested service. Both processed images and original uploaded images are securely stored on our servers.</li>
            <li><strong>Local Storage:</strong> Images saved to your device remain under your control and are not accessible to PicNova</li>
            <li><strong>Cached Data:</strong> Temporary cache data on our servers is automatically purged on a routine basis once it is no longer needed to provide the service</li>
          </ul>

          <h3 className="legal-subsection-title">7.2 Account Deletion</h3>
          <p className="legal-text">
            Users may delete their account at any time from Profile &gt; Delete Account. Upon account deletion request:
          </p>
          <ul className="legal-list">
            <li>All personal data, including generation history, prompt logs, and published community content, will be permanently deleted within 30 days.</li>
            <li>Anonymized analytics data may be retained indefinitely for aggregate statistical analysis.</li>
            <li>Backup copies are maintained for disaster recovery purposes and are purged within 90 days of primary data deletion.</li>
          </ul>

          <h3 className="legal-subsection-title">7.3 Data Deletion Requests</h3>
          <p className="legal-text">
            You may also request deletion of your personal data at any time by contacting us at basit@coderzpark.com. We will process your request within 30 days and confirm deletion completion.
          </p>
        </section>

        {/* Section 8: Advertising */}
        <section id="advertising" className="legal-section">
          <h2 className="legal-section-title">8. Advertising</h2>
          <p className="legal-text">
            PicNova displays advertisements provided by Google AdMob, a service operated by Google LLC, to support the free features of the App.
          </p>

          <h3 className="legal-subsection-title">8.1 Type of Ads Shown</h3>
          <p className="legal-text">
            We only show interstitial (full-screen) ads, and only at natural transition points, such as when you navigate back from an AI generation result or a template screen. PicNova does not use banner ads or rewarded ads. If no ad is available to show, the App continues normally without interruption.
          </p>

          <h3 className="legal-subsection-title">8.2 Data Used for Advertising</h3>
          <ul className="legal-list">
            <li>To request and display ads, Google AdMob accesses your device's advertising identifier (such as the Google Advertising ID).</li>
            <li>We configure ad requests as non-personalized ads only, meaning ads are not selected based on your interests, app usage history, or ad history.</li>
            <li>Google AdMob and its partners may still process limited technical information (such as general location derived from IP address, device type, and ad interaction data) to serve contextual ads, measure ad performance, and detect invalid traffic, consistent with Google's own advertising and privacy policies.</li>
            <li>We do not share your PicNova account information, images, prompts, or any other personal data described in Section 2 with Google AdMob for advertising purposes.</li>
          </ul>

          <h3 className="legal-subsection-title">8.3 Your Controls</h3>
          <p className="legal-text mb-0">
            You can reset your device's advertising identifier or opt out of ads personalization at any time from your device settings (on Android: Settings &gt; Privacy &gt; Ads, or Settings &gt; Google &gt; Ads). For more information about how Google collects and uses data through AdMob, see Google's <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Privacy Policy</a> and <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">How Google uses information from sites or apps that use our services</a>.
          </p>
        </section>

        {/* Section 9: Third-Party Services */}
        <section id="third-party" className="legal-section">
          <h2 className="legal-section-title">9. Third-Party Services</h2>
          <p className="legal-text">
            PicNova utilizes third-party services to deliver our core functionality and manage infrastructure. These services operate under their own privacy policies, and we encourage you to review them.
          </p>

          <h3 className="legal-subsection-title">9.1 AI Processing Services</h3>
          <ul className="legal-list">
            <li><strong>SeeDreamModel 4.0 API:</strong> Used to provide the core AI image generation, enhancement, and transformation features of the App. Your text prompts and images are securely transmitted to this service solely for processing your requests. Data is handled temporarily and not used for independent model training by the provider.</li>
          </ul>

          <h3 className="legal-subsection-title">9.2 Push Notifications and Communication</h3>
          <ul className="legal-list">
            <li><strong>Expo Push Notifications & Firebase Cloud Messaging (FCM):</strong> Used to deliver system and external notifications to your device. To provide this service, we collect and share device push tokens with Expo and FCM. This data is used strictly for the delivery of notifications and is subject to the privacy policies of Expo and Google.</li>
          </ul>

          <h3 className="legal-subsection-title">9.3 Authentication and Account Management</h3>
          <ul className="legal-list">
            <li><strong>Google Cloud (Google Sign-In):</strong> If you choose to log in using Google, we utilize Google Cloud APIs for authentication. Google handles your credentials, and we only receive authorized profile details (such as your name, email, and profile picture) as governed by Google's Privacy Policy.</li>
          </ul>

          <h3 className="legal-subsection-title">9.4 Cloud Infrastructure</h3>
          <ul className="legal-list">
            <li>We utilize industry-leading cloud service providers with robust security certifications to securely route your data to our AI processing partners.</li>
            <li>Cloud providers are contractually obligated to maintain strict confidentiality and security standards.</li>
            <li>All data transfers to and from our cloud infrastructure and third-party AI APIs are encrypted using industry-standard TLS encryption.</li>
          </ul>

          <h3 className="legal-subsection-title">9.5 Advertising</h3>
          <ul className="legal-list mb-0">
            <li><strong>Google AdMob:</strong> Used to display the interstitial ads described in Section 8. AdMob accesses your device's advertising identifier to serve non-personalized ads and is governed by Google's Privacy Policy.</li>
          </ul>

          <h3 className="legal-subsection-title">9.6 Payments and Monetization</h3>
          <p className="legal-text mb-0">
            PicNova currently operates on a free, credit-based model and does not offer in-app purchases or paid subscriptions. We do not process payments and do not collect or store any payment or financial information. If paid features are introduced in the future, this Privacy Policy and the Google Play Data safety section will be updated accordingly before those features launch.
          </p>
        </section>

        {/* Section 10: Data Security */}
        <section id="data-security" className="legal-section">
          <h2 className="legal-section-title">10. Data Security</h2>
          <p className="legal-text">
            We implement comprehensive technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
          </p>

          <h3 className="legal-subsection-title">10.1 Technical Security Measures</h3>
          <ul className="legal-list">
            <li><strong>Encryption:</strong> All data transmitted between your device and our servers is encrypted in transit using industry-standard TLS encryption. Stored data is encrypted at rest using industry-standard encryption</li>
            <li><strong>Secure Infrastructure:</strong> Our services are hosted with reputable cloud hosting providers that maintain strong physical and network security practices</li>
            <li><strong>Access Controls:</strong> Strict access controls ensure that only authorized personnel can access user data, with access logged and monitored</li>
            <li><strong>Regular Security Reviews:</strong> We conduct regular security assessments and reviews to identify and address potential vulnerabilities</li>
            <li><strong>Incident Response:</strong> We maintain comprehensive incident response procedures to quickly address any security events</li>
          </ul>

          <h3 className="legal-subsection-title">10.2 Organizational Security Measures</h3>
          <ul className="legal-list">
            <li>All employees undergo security awareness training and are bound by confidentiality agreements</li>
            <li>Access to personal data is limited to employees who require it to perform their job functions</li>
            <li>We maintain documented security policies and procedures that are regularly reviewed and updated</li>
            <li>Third-party vendors are vetted for security compliance and bound by data protection agreements</li>
          </ul>

          <div className="legal-highlight-box">
            <p className="legal-text mb-0">
              <strong>Security Notice:</strong> While we strive to protect your personal information using industry-standard security practices, no method of electronic transmission or storage is 100% secure. We cannot guarantee absolute security but are committed to promptly notifying affected users in the event of any security breach as required by applicable law.
            </p>
          </div>
        </section>

        {/* Section 11: Age Requirements & Children's Privacy */}
        <section id="childrens-privacy" className="legal-section">
          <h2 className="legal-section-title">11. Age Requirements & Children's Privacy</h2>
          <p className="legal-text">
            PicNova is intended solely for adult users. You must be at least 18 years of age to download, register for, or use the App. PicNova is not directed at, marketed to, or intended for use by children or teenagers under 18, and we do not knowingly collect personal information from anyone under that age.
          </p>

          <h3 className="legal-subsection-title">11.1 No Access for Minors</h3>
          <ul className="legal-list">
            <li>The App and its features are not designed or intended for use by anyone under 18 years of age, regardless of parental or guardian consent</li>
            <li>We do not knowingly collect, use, or disclose personal information from anyone under 18</li>
            <li>If we become aware that we have collected personal information from a user under 18, we will promptly delete that information and terminate the associated account</li>
          </ul>

          <h3 className="legal-subsection-title">11.2 Parental Notice</h3>
          <p className="legal-text">
            If you are a parent or guardian and believe a minor in your care has created an account or provided personal information to PicNova in violation of this policy, please contact us immediately at basit@coderzpark.com so we can investigate and remove the account and any associated data.
          </p>

          <h3 className="legal-subsection-title">11.3 Age Eligibility Confirmation</h3>
          <p className="legal-text">
            You confirm that you meet the 18+ age requirement when you agree to our Terms and Conditions and this Privacy Policy during account registration. We do not currently operate a separate document-based age verification process; eligibility relies on this affirmative confirmation at signup.
          </p>
        </section>

        {/* Section 12: Your Rights & Choices */}
        <section id="user-rights" className="legal-section">
          <h2 className="legal-section-title">12. Your Rights & Choices</h2>
          <p className="legal-text">
            Depending on your location and applicable laws, you may have certain rights regarding your personal information. We are committed to honoring these rights and providing you with meaningful control over your data.
          </p>

          <h3 className="legal-subsection-title">12.1 Access and Portability</h3>
          <ul className="legal-list">
            <li><strong>Right to Access:</strong> You may request a copy of the personal information we hold about you</li>
            <li><strong>Right to Portability:</strong> You may request that we provide your data in a structured, commonly used, machine-readable format</li>
            <li><strong>In-App Data Export:</strong> You can download a copy of your data directly from the App at any time via <strong>Settings &gt; Privacy Controls &gt; Download a copy of your data</strong>. The export is provided as a structured JSON file containing your account details, prompts, generation history, and usage data, and is delivered directly to your device without being shared with third parties</li>
            <li>Access requests will be fulfilled within 30 days of verification of your identity</li>
          </ul>

          <h3 className="legal-subsection-title">12.2 Correction and Deletion</h3>
          <ul className="legal-list">
            <li><strong>Right to Rectification:</strong> You may request correction of inaccurate or incomplete personal information</li>
            <li><strong>Right to Erasure:</strong> You may request deletion of your personal data, subject to legal retention requirements</li>
            <li>Account deletion can be initiated through the App settings or by contacting support</li>
          </ul>

          <h3 className="legal-subsection-title">12.3 Consent and Objection</h3>
          <ul className="legal-list">
            <li><strong>Right to Withdraw Consent:</strong> Where processing is based on consent, you may withdraw consent at any time</li>
            <li><strong>Right to Object:</strong> You may object to certain processing activities, including direct marketing</li>
            <li><strong>Right to Restrict Processing:</strong> You may request limitation of processing in certain circumstances</li>
          </ul>

          <h3 className="legal-subsection-title">12.4 App-Level Controls</h3>
          <p className="legal-text">
            You can exercise control over your data through the following in-app and device settings:
          </p>
          <ul className="legal-list">
            <li>Manage notification preferences and communication settings within the App</li>
            <li>Control photo library access permissions through your device settings</li>
            <li>Download a copy of your data, or delete your account, from the App's settings at any time</li>
            <li>Delete locally stored data by clearing App cache or uninstalling the App</li>
          </ul>

          <h3 className="legal-subsection-title">12.5 Exercising Your Rights</h3>
          <p className="legal-text">
            To exercise any of these rights, please contact us at basit@coderzpark.com with your request. We may need to verify your identity before processing your request. We will respond to all legitimate requests within the timeframes required by applicable law (typically within 30 days).
          </p>
        </section>

        {/* Section 13: International Data Transfers */}
        <section id="international" className="legal-section">
          <h2 className="legal-section-title">13. International Data Transfers</h2>
          <p className="legal-text">
            PicNova operates globally, and your information may be transferred to, stored, and processed in countries other than your country of residence. These countries may have data protection laws that are different from the laws of your country.
          </p>

          <h3 className="legal-subsection-title">13.1 Transfer Safeguards</h3>
          <p className="legal-text">
            When we transfer your personal data internationally, we implement appropriate safeguards to ensure your data remains protected:
          </p>
          <ul className="legal-list">
            <li>Standard Contractual Clauses (SCCs) approved by relevant regulatory authorities</li>
            <li>Transfers to countries recognized as providing adequate levels of data protection</li>
            <li>Binding Corporate Rules for intra-group transfers, where applicable</li>
            <li>Additional technical and organizational measures to protect data in transit and at rest</li>
          </ul>

          <h3 className="legal-subsection-title">13.2 Your Consent</h3>
          <p className="legal-text">
            By using PicNova, you acknowledge and consent to the transfer and processing of your information in countries outside your country of residence. We ensure that any international transfers comply with applicable data protection laws and maintain the same level of protection for your personal information.
          </p>
        </section>

        {/* Section 14: Policy Updates */}
        <section id="policy-updates" className="legal-section">
          <h2 className="legal-section-title">14. Policy Updates</h2>
          <p className="legal-text">
            We may update this Privacy Policy from time to time to reflect changes in our practices, technologies, legal requirements, or other factors. We are committed to keeping you informed about how we protect your information.
          </p>

          <h3 className="legal-subsection-title">14.1 Notification of Changes</h3>
          <ul className="legal-list">
            <li>We will update the "Last Updated" date at the top of this Privacy Policy</li>
            <li>For material changes, we will provide prominent notice through the App (such as a notification or banner)</li>
            <li>We may also notify you via email if you have provided an email address</li>
            <li>Significant changes will be announced at least 30 days before they take effect, where legally required</li>
          </ul>

          <h3 className="legal-subsection-title">14.2 Review Recommendation</h3>
          <p className="legal-text">
            We encourage you to review this Privacy Policy periodically to stay informed about our information practices and the ways you can help protect your privacy. Continued use of PicNova after any changes to this Privacy Policy constitutes your acceptance of such changes.
          </p>
        </section>

        {/* Section 15: Contact Us */}
        <section id="contact" className="legal-section">
          <h2 className="legal-section-title">15. Contact Us</h2>
          <p className="legal-text">
            If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please don't hesitate to contact us. We are committed to addressing your inquiries promptly and transparently.
          </p>

          <h3 className="legal-subsection-title">15.1 Contact Information</h3>
          <ul className="legal-list">
            <li><strong>Email:</strong> basit@coderzpark.com</li>
            <li><strong>Subject Line:</strong> Please include "Privacy Inquiry" in the subject line for faster processing</li>
            <li><strong>Response Time:</strong> We aim to respond to all privacy-related inquiries within 5 business days</li>
          </ul>

          <h3 className="legal-subsection-title">15.2 Regulatory Complaints and Privacy Requests</h3>
          <p className="legal-text">
            For users in the European Economic Area or other regions with specific data protection laws, or if you believe we have not adequately addressed your privacy concerns, please contact our customer support team directly at basit@coderzpark.com. We encourage you to contact us first so we can attempt to resolve any issues directly, though you also reserve the right to lodge a complaint with your local data protection supervisory authority.
          </p>

          <div className="legal-highlight-box">
            <p className="legal-text mb-0">
              <strong>Thank you for trusting PicNova.</strong> We are committed to protecting your privacy and providing you with a secure, enjoyable experience while using our AI-powered image generation and enhancement services.
            </p>
          </div>
        </section>

        <LegalFooter />
      </main>
    </>
  );
};

export default PrivacyPolicy;
