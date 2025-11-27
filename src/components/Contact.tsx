import { Mail, Phone, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-card">
      <div className="container-custom">
        <h2 className="text-5xl md:text-6xl font-light text-center mb-16">Contact</h2>
        <div className="max-w-2xl mx-auto">
          <p className="text-lg text-muted-foreground text-center mb-12">
            Ready to transform your space? Get in touch to discuss your project.
          </p>
          <div className="space-y-6">
            <div className="flex items-center gap-4 p-6 bg-background rounded-sm hover:shadow-md transition-shadow">
              <Mail className="w-6 h-6 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground mb-1">Email</p>
                <a
                  href="mailto:contact@m2indesign.com"
                  className="text-lg hover:text-muted-foreground transition-colors"
                >
                  contact@m2indesign.com
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4 p-6 bg-background rounded-sm hover:shadow-md transition-shadow">
              <Phone className="w-6 h-6 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground mb-1">Phone</p>
                <a
                  href="tel:+1234567890"
                  className="text-lg hover:text-muted-foreground transition-colors"
                >
                  +1 (234) 567-890
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4 p-6 bg-background rounded-sm hover:shadow-md transition-shadow">
              <MapPin className="w-6 h-6 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground mb-1">Location</p>
                <p className="text-lg">New York, NY</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
