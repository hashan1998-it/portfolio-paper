import Link from 'next/link';
export function Footer() {
  return (
    <footer className="endnote">
      <div>
        <p>Hashan Sooriyage</p>
      </div>
      <nav aria-label="More" className="actions">
        <Link href="/resume">Résumés</Link>
        <Link href="/contact">Contact</Link>
        <a
          href="https://github.com/hashan1998-it"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub ↗
        </a>
        <a
          href="https://www.linkedin.com/in/hashan-sooriyage/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn ↗
        </a>
        <Link href="/privacy">Privacy</Link>
      </nav>
    </footer>
  );
}
