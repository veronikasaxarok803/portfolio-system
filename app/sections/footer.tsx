import { Signature } from "../components/Signature";

export default function Footer() {
  return (
    <footer id="footer" className="footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <Signature href="#hero" />
            <span className="footer-copy font-ui text-label">© 2026 VERONIKA HARAN</span>
          </div>
          <p className="font-ui text-label text-ink-muted">THOUGHTFUL DESIGN. MEANINGFUL CONNECTIONS.</p>
        </div>
      </div>
    </footer>
  );
}
