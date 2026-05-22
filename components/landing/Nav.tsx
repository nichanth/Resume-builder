import Link from 'next/link';
import { ArrowIcon } from '@/components/shared/Icons';
import { BrandMark } from '@/components/shared/BrandMark';

export function Nav() {
  return (
    <nav className="nav">
      <div className="container nav-inner">
        <Link href="/" className="brand">
          <BrandMark />
          Vellum
        </Link>
        <div className="nav-links">
          <Link href="/templates">Templates</Link>
          <a href="#how">How it works</a>
          <a href="#pricing">Pricing</a>
          <a href="#">Changelog</a>
        </div>
        <div className="nav-cta">
          <a href="#" className="btn btn-sm" style={{ background: 'transparent', color: 'var(--text-2)' }}>Sign in</a>
          <a href="#" className="btn btn-primary btn-sm">Get started <ArrowIcon /></a>
        </div>
      </div>
    </nav>
  );
}
