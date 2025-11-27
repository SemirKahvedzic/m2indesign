import { Mail, Phone, MapPin, Instagram, Send, Calendar } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-primary text-primary-foreground">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-light mb-6">Get In Touch</h2>
          <p className="text-xl text-primary-foreground/80 max-w-3xl mx-auto">
            Ready to transform your space? Let&apos;s discuss how my interior architecture expertise can bring your vision to life.
          </p>
        </div>

        {/* Two Column Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Contact Information Card */}
          <div className="bg-card text-card-foreground p-10 rounded-sm border border-border">
            <h3 className="text-3xl font-light mb-8">Contact Information</h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-sm bg-accent flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-accent-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Email</p>
                  <a
                    href="mailto:contact@m2indesign.com"
                    className="text-lg hover:text-primary transition-colors"
                  >
                    contact@m2indesign.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-sm bg-accent flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-accent-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Phone</p>
                  <a
                    href="tel:+1234567890"
                    className="text-lg hover:text-primary transition-colors"
                  >
                    +1 (234) 567-890
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-sm bg-accent flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-accent-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Location</p>
                  <p className="text-lg">New York, NY</p>
                </div>
              </div>
            </div>
          </div>

          {/* Let's Connect Card */}
          <div className="bg-card text-card-foreground p-10 rounded-sm border border-border">
            <h3 className="text-3xl font-light mb-6">Let&apos;s Connect</h3>
            
            <p className="text-muted-foreground leading-relaxed mb-8">
              As an interior architect specializing in residential and commercial spaces, 
              I bring creative vision and practical expertise to every project. Whether you&apos;re 
              planning a complete renovation or seeking design consultation, I&apos;m here to help 
              create spaces that inspire.
            </p>

            <div className="space-y-4">
              <a
                href="mailto:contact@m2indesign.com"
                className="flex items-center justify-center gap-3 w-full py-3 px-6 bg-primary text-primary-foreground rounded-sm hover:opacity-90 transition-opacity"
              >
                <Send className="w-5 h-5" />
                Send Email
              </a>

              <a
                href="tel:+1234567890"
                className="flex items-center justify-center gap-3 w-full py-3 px-6 border-2 border-border rounded-sm hover:bg-accent transition-colors"
              >
                <Calendar className="w-5 h-5" />
                Schedule Consultation
              </a>

              <a
                href="https://www.instagram.com/m2indesign/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full py-3 px-6 border-2 border-border rounded-sm hover:bg-accent transition-colors"
              >
                <Instagram className="w-5 h-5" />
                Connect on Instagram
              </a>
            </div>

            <p className="text-sm text-muted-foreground mt-6 text-center">
              Available for residential and commercial projects
            </p>
          </div>
        </div>

        {/* Bottom Info Section */}
        <div className="bg-card text-card-foreground p-10 rounded-sm border border-border text-center">
          <h3 className="text-2xl font-light mb-4">Creating Timeless Interiors</h3>
          <p className="text-muted-foreground leading-relaxed max-w-4xl mx-auto">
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
