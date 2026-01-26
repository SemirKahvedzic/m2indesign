import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const CookiePolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Cookie Policy | m²indesign</title>
        <meta 
          name="description" 
          content="Learn about the cookies used on m²indesign website, including essential, analytics, and marketing cookies." 
        />
        <link rel="canonical" href="https://m2indesign.lovable.app/cookie-policy" />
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
            Cookie Policy
          </h1>
          
          <div className="prose prose-warm max-w-none space-y-6 md:space-y-8 text-foreground/80 text-sm sm:text-base">
            <p className="text-base sm:text-lg leading-relaxed">
              This Cookie Policy explains how m²indesign ("we", "us", or "our") uses cookies 
              and similar technologies when you visit our website.
            </p>
            
            <section className="space-y-4">
              <h2 className="text-lg sm:text-xl font-medium text-foreground">What Are Cookies?</h2>
              <p>
                Cookies are small text files that are stored on your device (computer, tablet, 
                or mobile phone) when you visit a website. They help the website remember your 
                preferences and understand how you interact with the site.
              </p>
            </section>
            
            <section className="space-y-4">
              <h2 className="text-lg sm:text-xl font-medium text-foreground">Types of Cookies We Use</h2>
              
              <div className="bg-muted/30 border border-border rounded-lg p-4 sm:p-6 space-y-3 sm:space-y-4">
                <h3 className="font-medium text-foreground">Essential Cookies</h3>
                <p className="text-sm">
                  These cookies are necessary for the website to function properly. They enable 
                  basic features like page navigation and access to secure areas. The website 
                  cannot function properly without these cookies.
                </p>
                <ul className="text-sm list-disc list-inside space-y-1">
                  <li>Cookie consent preferences</li>
                  <li>Session management</li>
                  <li>Security features</li>
                </ul>
              </div>
              
              <div className="bg-muted/30 border border-border rounded-lg p-4 sm:p-6 space-y-3 sm:space-y-4">
                <h3 className="font-medium text-foreground">Analytics Cookies</h3>
                <p className="text-sm">
                  These cookies help us understand how visitors interact with our website by 
                  collecting and reporting information anonymously. This helps us improve 
                  our website's performance and user experience.
                </p>
                <ul className="text-sm list-disc list-inside space-y-1">
                  <li>Google Analytics (page views, session duration)</li>
                  <li>Traffic source information</li>
                  <li>User behavior patterns</li>
                </ul>
              </div>
              
              <div className="bg-muted/30 border border-border rounded-lg p-4 sm:p-6 space-y-3 sm:space-y-4">
                <h3 className="font-medium text-foreground">Marketing Cookies</h3>
                <p className="text-sm">
                  These cookies are used to track visitors across websites to display relevant 
                  advertisements. They help measure the effectiveness of advertising campaigns.
                </p>
                <ul className="text-sm list-disc list-inside space-y-1">
                  <li>Advertising personalization</li>
                  <li>Campaign performance tracking</li>
                  <li>Remarketing features</li>
                </ul>
              </div>
            </section>
            
            <section className="space-y-4">
              <h2 className="text-lg sm:text-xl font-medium text-foreground">Managing Your Cookie Preferences</h2>
              <p>
                When you first visit our website, you will see a cookie banner that allows you 
                to accept or reject non-essential cookies. You can change your preferences at 
                any time by clicking the cookie icon in the bottom left corner of the page.
              </p>
              <p>
                You can also control cookies through your browser settings. Most browsers allow 
                you to view, manage, delete, and block cookies for websites. Please note that 
                blocking all cookies may affect your experience on our website.
              </p>
            </section>
            
            <section className="space-y-4">
              <h2 className="text-lg sm:text-xl font-medium text-foreground">Third-Party Cookies</h2>
              <p>
                Some cookies on our website are set by third-party services that appear on our 
                pages. We do not control these cookies and recommend reviewing the privacy 
                policies of these third parties:
              </p>
              <ul className="list-disc list-inside space-y-1">
                <li>
                  <a 
                    href="https://policies.google.com/privacy" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-primary font-medium hover:underline"
                  >
                    Google Privacy Policy
                  </a>
                </li>
              </ul>
            </section>
            
            <section className="space-y-4">
              <h2 className="text-lg sm:text-xl font-medium text-foreground">Updates to This Policy</h2>
              <p>
                We may update this Cookie Policy from time to time to reflect changes in our 
                practices or for other operational, legal, or regulatory reasons. We encourage 
                you to review this policy periodically.
              </p>
              <p className="text-sm text-muted-foreground">
                Last updated: January 2025
              </p>
            </section>
            
            <section className="space-y-4">
              <h2 className="text-lg sm:text-xl font-medium text-foreground">Contact Us</h2>
              <p>
                If you have any questions about our use of cookies, please contact us at{" "}
                <a 
                  href="mailto:cisicmerima98@gmail.com" 
                  className="text-primary font-medium hover:underline"
                >
                  cisicmerima98@gmail.com
                </a>
              </p>
            </section>
          </div>
        </div>
      </main>
      
      <Footer />
    </>
  );
};

export default CookiePolicy;
