export function Education() {
  return (
    <section className="timeline" aria-labelledby="education">
      <h2 id="education" tabIndex={-1}>
        <em>Education.</em>
      </h2>
      <article>
        <p className="period">
          <time dateTime="2020-10">October 2020</time> –{' '}
          <time dateTime="2025-04">April 2025</time>
        </p>
        <div className="position">
          <h3>BSc (Hons) in Computing and Information Systems</h3>
          <p className="employer">Sabaragamuwa University of Sri Lanka</p>
          <p className="mt-2 text-[var(--secondary)]">
            Second Class Upper Division{' '}
            <span aria-hidden="true" className="hidden sm:inline">
              ·{' '}
            </span>
            <span className="block whitespace-nowrap tabular-nums sm:inline">
              GPA 3.67/4.00
            </span>
          </p>
        </div>
      </article>
    </section>
  );
}
