import { BrandMark } from '@/components/shared/BrandMark';

export function Footer() {
  return (
    <footer>
      <div className="container footer-inner">
        <div className="brand">
          <BrandMark />
          Vellum
        </div>
        <div className="footer-links">
          <a href="#">Templates</a>
          <a href="#">Examples</a>
          <a href="#">Guides</a>
          <a href="#">Changelog</a>
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </div>
        <div className="footer-copy">© 2026 Vellum Labs, Inc.</div>
      </div>
    </footer>
  );
}
