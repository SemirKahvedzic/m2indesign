import { Mail, MapPin, Instagram, Send, Linkedin } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="relative section-padding bg-background" aria-labelledby="contact-heading">
      <div className="container-custom">
        {/* Header */}
        <header className="text-center mb-8 md:mb-16">
          <h2 id="contact-heading" className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light mb-4 md:mb-6">Get In Touch</h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
            Ready to transform your space? Schedule an interior design consultation and let's discuss how my expertise 
            in residential apartments, commercial hospitality, and space planning can bring your vision to life in Sarajevo and beyond.
          </p>
        </header>

        {/* Two Column Cards */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-8 md:mb-16">
          {/* Contact Information Card */}
          <address className="bg-card text-card-foreground p-6 sm:p-8 md:p-10 rounded-sm border border-border not-italic">
            <h3 className="text-2xl sm:text-3xl font-light mb-6 md:mb-8">Contact Information</h3>
            
            <div className="space-y-5 md:space-y-6">
              <div className="flex items-start gap-3 md:gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-sm bg-accent flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 md:w-5 md:h-5 text-accent-foreground" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs md:text-sm text-muted-foreground mb-1">Email</p>
                  <a 
                    href="mailto:cisicmerima98@gmail.com" 
                    className="text-sm md:text-lg hover:text-primary transition-colors break-all"
                    aria-label="Send email to Merima Ćišić for interior design inquiries"
                  >
                    cisicmerima98@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 md:gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-sm bg-accent flex items-center justify-center flex-shrink-0">
                  <Linkedin className="w-4 h-4 md:w-5 md:h-5 text-accent-foreground" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs md:text-sm text-muted-foreground mb-1">LinkedIn</p>
                  <a 
                    href="https://www.linkedin.com/in/cisicmerima/" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-sm md:text-lg hover:text-primary transition-colors"
                    aria-label="Connect with Merima Ćišić on LinkedIn"
                  >
                    Merima Ćišić
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 md:gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-sm bg-accent flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 md:w-5 md:h-5 text-accent-foreground" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs md:text-sm text-muted-foreground mb-1">Location</p>
                  <p className="text-sm md:text-lg">Sarajevo, Bosnia and Herzegovina</p>
                </div>
              </div>
            </div>
          </address>

          {/* Let's Connect Card */}
          <div className="bg-card text-card-foreground p-6 sm:p-8 md:p-10 rounded-sm border border-border">
            <h3 className="text-2xl sm:text-3xl font-light mb-4 md:mb-6">Let's Connect</h3>
            
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-6 md:mb-8">
              As a professional interior designer specializing in residential apartments and commercial hospitality spaces in Sarajevo, 
              I bring creative vision and practical expertise to every project. Whether you're planning a complete home renovation, 
              restaurant design, cafe interior, or seeking expert design consultation for space planning, I'm here to help create 
              inspiring environments that enhance daily living.
            </p>

            <div className="space-y-3 md:space-y-4">
              <a 
                href="mailto:cisicmerima98@gmail.com" 
                className="flex items-center justify-center gap-2 md:gap-3 w-full py-2.5 md:py-3 px-4 md:px-6 bg-primary text-primary-foreground rounded-sm hover:opacity-90 transition-opacity text-sm md:text-base"
                aria-label="Send email for interior design project inquiry"
              >
                <Send className="w-4 h-4 md:w-5 md:h-5" aria-hidden="true" />
                Send Email
              </a>

              <a 
                href="https://www.instagram.com/m2indesign/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center justify-center gap-2 md:gap-3 w-full py-2.5 md:py-3 px-4 md:px-6 border-2 border-border rounded-sm hover:bg-accent transition-colors text-sm md:text-base"
                aria-label="Follow m2indesign on Instagram for interior design inspiration"
              >
                <Instagram className="w-4 h-4 md:w-5 md:h-5" aria-hidden="true" />
                Connect on Instagram
              </a>
            </div>

            <p className="text-xs md:text-sm text-muted-foreground mt-4 md:mt-6 text-center">
              Available for residential and commercial interior design projects in Bosnia and Herzegovina
            </p>
          </div>
        </div>

        {/* Bottom Info Section */}
        <aside className="bg-card text-card-foreground p-6 sm:p-8 md:p-10 rounded-sm border border-border text-center">
          <h3 className="text-xl sm:text-2xl font-light mb-3 md:mb-4">Creating Timeless Interiors</h3>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-4xl mx-auto">
            With extensive experience in interior design and expert space planning, I specialize in creating functional, 
            beautiful environments for residential apartments, hospitality venues, restaurants, and cafes that reflect your unique style. 
            From initial concept development through final implementation, every interior design project receives meticulous attention to detail, 
            material selection, and lighting design—ensuring spaces that enhance daily living and stand the test of time.
          </p>
        </aside>
      </div>
    </section>
  );
};

export default Contact;
