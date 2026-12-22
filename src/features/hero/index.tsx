import Link from 'next/link';
import { Avatar } from './avatar';
export function Hero() {
  return (
    <div className="letter">
      <Avatar />
      <p className="label">
        Frontend Engineer <span>/</span> Full-Stack Engineer
      </p>
      <h1 aria-label="Hashan Sooriyage">
        <span>Hashan</span> <span>Sooriyage</span>
      </h1>
      <div className="statement">
        <p className="headline">
          Simple on the <em>surface.</em>
          <br />
          Solid <em>underneath.</em>
        </p>
        <p className="intro">
          I build accessible interfaces and reliable web applications, bringing
          thoughtful design and maintainable engineering together.
        </p>
      </div>
      <div className="actions">
        <Link href="/resume">View résumés →</Link>
        <Link href="/contact">Get in touch →</Link>
      </div>
    </div>
  );
}
