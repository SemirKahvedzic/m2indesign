import { Mail, Phone, MapPin, Instagram, Send, Calendar } from "lucide-react";
import DimensionLine from "./DimensionLine";

const Contact = () => {
  return (
    <section id="contact" className="relative section-padding bg-background">
      {/* Architectural Dimension Lines */}
      <DimensionLine orientation="horizontal" position="top" length="35%" label="CONTACT" delay={200} />
      <DimensionLine orientation="vertical" position="left" length="30%" delay={400} />
      <DimensionLine orientation="vertical" position="right" length="30%" delay={600} />
      
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-8 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light mb-4 md:mb-6">Get In Touch</h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
            Ready to transform your space? Let&apos;s discuss how my interior architecture expertise can bring your vision to life.
          </p>
        </div>

        {/* Two Column Cards */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-8 md:mb-16">
          {/* Contact Information Card */}
          <div className="bg-card text-card-foreground p-6 sm:p-8 md:p-10 rounded-sm border border-border">
            <h3 className="text-2xl sm:text-3xl font-light mb-6 md:mb-8">Contact Information</h3>
            
            <div className="space-y-5 md:space-y-6">
              <div className="flex items-start gap-3 md:gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-sm bg-accent flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 md:w-5 md:h-5 text-accent-foreground" />
                </div>
                <div>
                  <p className="text-xs md:text-sm text-muted-foreground mb-1">Email</p>
                  <a
                    href="mailto:contact@m2indesign.com"
                    className="text-sm md:text-lg hover:text-primary transition-colors break-all"
                  >
                    contact@m2indesign.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 md:gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-sm bg-accent flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 md:w-5 md:h-5 text-accent-foreground" />
                </div>
                <div>
                  <p className="text-xs md:text-sm text-muted-foreground mb-1">Phone</p>
                  <a
                    href="tel:+1234567890"
                    className="text-sm md:text-lg hover:text-primary transition-colors"
                  >
                    +1 (234) 567-890
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 md:gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-sm bg-accent flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 md:w-5 md:h-5 text-accent-foreground" />
                </div>
                <div>
                  <p className="text-xs md:text-sm text-muted-foreground mb-1">Location</p>
                  <p className="text-sm md:text-lg">New York, NY</p>
                </div>
              </div>
            </div>
          </div>

          {/* Let's Connect Card */}
          <div className="bg-card text-card-foreground p-6 sm:p-8 md:p-10 rounded-sm border border-border">
            <h3 className="text-2xl sm:text-3xl font-light mb-4 md:mb-6">Let&apos;s Connect</h3>
            
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-6 md:mb-8">
              As an interior architect specializing in residential and commercial spaces, 
              I bring creative vision and practical expertise to every project. Whether you&apos;re 
              planning a complete renovation or seeking design consultation, I&apos;m here to help 
              create spaces that inspire.
            </p>

            <div className="space-y-3 md:space-y-4">
              <a
                href="mailto:contact@m2indesign.com"
                className="flex items-center justify-center gap-2 md:gap-3 w-full py-2.5 md:py-3 px-4 md:px-6 bg-primary text-primary-foreground rounded-sm hover:opacity-90 transition-opacity text-sm md:text-base"
              >
                <Send className="w-4 h-4 md:w-5 md:h-5" />
                Send Email
              </a>

              <a
                href="tel:+1234567890"
                className="flex items-center justify-center gap-2 md:gap-3 w-full py-2.5 md:py-3 px-4 md:px-6 border-2 border-border rounded-sm hover:bg-accent transition-colors text-sm md:text-base"
              >
                <Calendar className="w-4 h-4 md:w-5 md:h-5" />
                Schedule Consultation
              </a>

              <a
                href="https://www.instagram.com/m2indesign/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 md:gap-3 w-full py-2.5 md:py-3 px-4 md:px-6 border-2 border-border rounded-sm hover:bg-accent transition-colors text-sm md:text-base"
              >
                <Instagram className="w-4 h-4 md:w-5 md:h-5" />
                Connect on Instagram
              </a>
            </div>

            <p className="text-xs md:text-sm text-muted-foreground mt-4 md:mt-6 text-center">
              Available for residential and commercial projects
            </p>
          </div>
        </div>

        {/* Bottom Info Section */}
        <div className="bg-card text-card-foreground p-6 sm:p-8 md:p-10 rounded-sm border border-border text-center">
          <h3 className="text-xl sm:text-2xl font-light mb-3 md:mb-4">Creating Timeless Interiors</h3>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-4xl mx-auto">
            With extensive experience in interior architecture and space planning, I specialize in 
            creating functional, beautiful environments that reflect your unique style. From initial 
            concept through final implementation, every project receives meticulous attention to detail, 
            ensuring spaces that enhance daily living and stand the test of time.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
