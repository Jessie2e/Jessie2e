export default function StudioFooter() {
  return <footer className="studio-footer">
    <div className="studio-footer-inner">
      <div className="studio-footer-brand"><a href="/" className="studio-footer-logo"><img src="/2elogo.svg" alt="" /><span>2e Studio</span></a><p>Thoughtful websites and practical digital tools for people doing good work.</p></div>
      <nav className="studio-footer-actions" aria-label="Footer navigation"><strong>Explore</strong><a href="/#portfolio">Work</a><a href="/#contact">Services & pricing</a><a href="/business-solutions/">Business Solutions</a><a href="/website-care/">Website care</a><a href="/resources/">Resources</a><a href="/alabama-website-design/">Alabama Web Design</a><a href="/no-fuss-websites/">No-Fuss Websites</a></nav>
      <nav className="studio-footer-social" aria-label="Connect with 2e Studio"><strong>Connect</strong><a href="https://www.linkedin.com/company/2e-studio/" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://www.facebook.com/profile.php?id=61595861493313" target="_blank" rel="noreferrer">Facebook</a><a href="https://github.com/Jessie2e" target="_blank" rel="noreferrer">GitHub</a><a href="mailto:jessietowey@gmail.com">Email</a></nav>
      <p className="studio-footer-notice">© {new Date().getFullYear()} 2e Studio by Jessie Towey. All rights reserved.</p>
    </div>
  </footer>;
}
