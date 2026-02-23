const Footer = () => {
  return (
    <footer className="py-8 px-4 border-t border-border">
      <div className="container max-w-6xl mx-auto text-center">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Yamin Qabaha. Built with passion.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
