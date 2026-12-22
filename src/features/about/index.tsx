export function About({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? 'h1' : 'h2';
  return (
    <section id="about" tabIndex={-1} className="about" aria-label="About me">
      <div>
        <p className="label">About me</p>
        <Heading>
          Thoughtful design. <em>Reliable engineering.</em>
        </Heading>
      </div>
      <div className="biography">
        <p>
          I&apos;m Hashan Sooriyage, a Frontend and Full-Stack Engineer who
          enjoys turning complex problems into simple, meaningful digital
          experiences.
        </p>
        <p>
          I care about how software feels on the surface and how it works
          underneath. From accessible interfaces to backend systems, I approach
          development with clarity, purpose and attention to detail.
        </p>
        <p>
          I also explore modern engineering practices, including
          specification-driven development, automated testing and AI-assisted
          workflows with human oversight.
        </p>
        <p>
          My goal is to build software that people enjoy using and engineers
          enjoy maintaining.
        </p>
      </div>
    </section>
  );
}
