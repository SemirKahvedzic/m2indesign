import { Instagram, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border">
      <div className="container-custom md:px-12 lg:px-24 py-8 px-0">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2025{" "}
            <a
              href="https://portfoliosemir.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-primary transition-colors underline decoration-muted-foreground hover:decoration-primary"
            >
              SemirKahvedžić
            </a>
            . All rights reserved.
          </p>
          
          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/m2indesign/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/cisicmerima/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:cisicmerima98@gmail.com"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>
          
          <p className="text-sm text-muted-foreground">Interior Design</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;