import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Privacy Policy | m²indesign</title>
        <meta 
          name="description" 
          content="Privacy Policy for m²indesign. Learn how we collect, use, and protect your personal information." 
        />
        <link rel="canonical" href="https://m2indesign.lovable.app/privacy-policy" />
      </Helmet>
      
      <Navigation />
      
      <main className="min-h-screen bg-background pt-20 md:pt-24 pb-12 md:pb-16">
        <div className="container max-w-3xl mx-auto px-4 sm:px-6">
          <Link 
            to="/" 
            className="inline-flex items-center text-sm text-muted-foreground hover:text-accent transition-colors mb-6 md:mb-8"
          >
            ← Back to Home
          </Link>
          
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-light text-foreground mb-6 md:mb-8">
            Privacy Policy
          </h1>
          
          <div className="prose prose-warm max-w-none space-y-6 md:space-y-8 text-foreground/80 text-sm sm:text-base">
            <p className="text-base sm:text-lg leading-relaxed">
              At m²indesign, we are committed to protecting your privacy. This Privacy Policy 
              explains how we collect, use, disclose, and safeguard your information when you 
              visit our website.
            </p>
            
            <section className="space-y-4">
              <h2 className="text-lg sm:text-xl font-medium text-foreground">Information We Collect</h2>
              
              <h3 className="font-medium text-foreground">Information You Provide</h3>
              <p>
                We may collect personal information that you voluntarily provide when you:
              </p>
              <ul className="list-disc list-inside space-y-1">
                <li>Contact us via email or contact forms</li>
                <li>Request information about our services</li>
                <li>Subscribe to our newsletter (if applicable)</li>
                <li>Engage with us on social media</li>
              </ul>
              <p>
                This information may include your name, email address, phone number, and any 
                other details you choose to share.
              </p>
              
              <h3 className="font-medium text-foreground mt-6">Information Collected Automatically</h3>
              <p>
                When you visit our website, we may automatically collect certain information, including:
              </p>
              <ul className="list-disc list-inside space-y-1">
                <li>IP address and browser type</li>
                <li>Device information and operating system</li>
                <li>Pages visited and time spent on pages</li>
                <li>Referring website or source</li>
                <li>Geographic location (country/city level)</li>
              </ul>
            </section>
            
            <section className="space-y-4">
              <h2 className="text-lg sm:text-xl font-medium text-foreground">How We Use Your Information</h2>
              <p>We use the information we collect to:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>Respond to your inquiries and provide customer support</li>
                <li>Improve and optimize our website and services</li>
                <li>Analyze website traffic and user behavior</li>
                <li>Send you information you have requested</li>
                <li>Comply with legal obligations</li>
                <li>Protect against fraudulent or unauthorized activity</li>
              </ul>
            </section>
            
            <section className="space-y-4">
              <h2 className="text-lg sm:text-xl font-medium text-foreground">Legal Basis for Processing (GDPR)</h2>
              <p>
                If you are located in the European Economic Area (EEA), we process your personal 
                data based on the following legal grounds:
              </p>
              <ul className="list-disc list-inside space-y-1">
                <li><strong>Consent:</strong> You have given consent for specific purposes</li>
                <li><strong>Legitimate Interests:</strong> Processing is necessary for our legitimate business interests</li>
                <li><strong>Contract:</strong> Processing is necessary to fulfill a contract with you</li>
                <li><strong>Legal Obligation:</strong> Processing is required to comply with the law</li>
              </ul>
            </section>
            
            <section className="space-y-4">
              <h2 className="text-lg sm:text-xl font-medium text-foreground">Data Sharing and Disclosure</h2>
              <p>
                We do not sell, trade, or rent your personal information to third parties. 
                We may share your information in the following circumstances:
              </p>
              <ul className="list-disc list-inside space-y-1">
                <li><strong>Service Providers:</strong> Third-party vendors who assist in operating our website (e.g., hosting, analytics)</li>
                <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
                <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
              </ul>
            </section>
            
            <section className="space-y-4">
              <h2 className="text-lg sm:text-xl font-medium text-foreground">Your Rights</h2>
              <p>
                Depending on your location, you may have the following rights regarding your personal data:
              </p>
              <div className="bg-muted/30 border border-border rounded-lg p-4 sm:p-6 space-y-2 sm:space-y-3 text-sm">
                <p><strong>Right to Access:</strong> Request a copy of the personal data we hold about you</p>
                <p><strong>Right to Rectification:</strong> Request correction of inaccurate or incomplete data</p>
                <p><strong>Right to Erasure:</strong> Request deletion of your personal data ("right to be forgotten")</p>
                <p><strong>Right to Restrict Processing:</strong> Request limitation of how we use your data</p>
                <p><strong>Right to Data Portability:</strong> Receive your data in a structured, machine-readable format</p>
                <p><strong>Right to Object:</strong> Object to processing based on legitimate interests</p>
                <p><strong>Right to Withdraw Consent:</strong> Withdraw consent at any time where processing is based on consent</p>
              </div>
              <p>
                To exercise any of these rights, please contact us using the details provided below.
              </p>
            </section>
            
            <section className="space-y-4">
              <h2 className="text-lg sm:text-xl font-medium text-foreground">Data Retention</h2>
              <p>
                We retain your personal information only for as long as necessary to fulfill 
                the purposes for which it was collected, or as required by law. When data is 
                no longer needed, we securely delete or anonymize it.
              </p>
            </section>
            
            <section className="space-y-4">
              <h2 className="text-lg sm:text-xl font-medium text-foreground">Data Security</h2>
              <p>
                We implement appropriate technical and organizational measures to protect your 
                personal information against unauthorized access, alteration, disclosure, or 
                destruction. However, no method of transmission over the internet is 100% secure, 
                and we cannot guarantee absolute security.
              </p>
            </section>
            
            <section className="space-y-4">
              <h2 className="text-lg sm:text-xl font-medium text-foreground">Cookies</h2>
              <p>
                Our website uses cookies to enhance your browsing experience. For detailed 
                information about the cookies we use and how to manage them, please see our{" "}
                <Link to="/cookie-policy" className="text-primary font-medium hover:underline">
                  Cookie Policy
                </Link>.
              </p>
            </section>
            
            <section className="space-y-4">
              <h2 className="text-lg sm:text-xl font-medium text-foreground">Third-Party Links</h2>
              <p>
                Our website may contain links to third-party websites. We are not responsible 
                for the privacy practices or content of these external sites. We encourage you 
                to review the privacy policies of any third-party sites you visit.
              </p>
            </section>
            
            <section className="space-y-4">
              <h2 className="text-lg sm:text-xl font-medium text-foreground">Children's Privacy</h2>
              <p>
                Our website is not intended for children under the age of 16. We do not 
                knowingly collect personal information from children. If you believe we have 
                collected information from a child, please contact us immediately.
              </p>
            </section>
            
            <section className="space-y-4">
              <h2 className="text-lg sm:text-xl font-medium text-foreground">Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy from time to time to reflect changes in our 
                practices or for legal, operational, or regulatory reasons. We will notify you 
                of any material changes by posting the updated policy on this page with a new 
                "Last updated" date.
              </p>
              <p className="text-sm text-muted-foreground">
                Last updated: January 2025
              </p>
            </section>
            
            <section className="space-y-4">
              <h2 className="text-lg sm:text-xl font-medium text-foreground">Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy or wish to exercise your 
                data protection rights, please contact us at:
              </p>
              <div className="bg-muted/30 border border-border rounded-lg p-4 sm:p-6">
                <p className="font-medium text-foreground">m²indesign</p>
                <p>Merima Ćišić</p>
                <p>Sarajevo, Bosnia and Herzegovina</p>
                <p className="mt-2">
                  Email:{" "}
                  <a 
                    href="mailto:cisicmerima98@gmail.com" 
                    className="text-primary font-medium hover:underline"
                  >
                    cisicmerima98@gmail.com
                  </a>
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>
      
      <Footer />
    </>
  );
};

export default PrivacyPolicy;
