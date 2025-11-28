const Footer = () => {
  return <footer className="border-t border-border">
      <div className="container-custom md:px-12 lg:px-24 py-8 px-0">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2025 <a 
              href="https://portfoliosemir.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-foreground hover:text-primary transition-colors underline decoration-muted-foreground hover:decoration-primary"
            >
              SemirKahvedžić
            </a>. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">Interior Architecture & Design</p>
        </div>
      </div>
    </footer>;
};
export default Footer;