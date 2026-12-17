import Container from './Container.jsx';

const logos = ['Lumen', 'Kinetic', 'dbt', 'Stratus', 'Bolt', 'OneLab'];

export default function TrustedBy() {
  return (
    <section className="py-10 md:py-16">
      <Container>
        <div data-reveal="" className="flex flex-col items-center gap-6 text-center">
          <p className="font-mono text-xs leading-relaxed text-muted">
            Trusted by
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 md:gap-x-14">
            {logos.map((name) => (
              <span
                key={name}
                className="text-base md:text-lg font-semibold tracking-tight text-muted/70 select-none"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
