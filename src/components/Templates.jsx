import Container from './Container.jsx';

const cards = [
  {
    title: 'Start now',
    body: 'No more tangling set up. Pick the best template to suit your needs and start building immediately.',
    shape: (
      <path d="M26 26 L94 94 M94 26 L26 94" strokeLinecap="round" />
    ),
  },
  {
    title: 'Best-in-class methods',
    body: "We've hand-picked the best of way of working in any way from industry leaders.",
    shape: (
      <path d="M24 66 L50 92 L98 34" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    title: 'Department-specific',
    body: 'From Product to Legal, we got templates for every team.',
    shape: (
      <rect x="28" y="28" width="64" height="64" rx="14" transform="rotate(15 60 60)" />
    ),
  },
  {
    title: 'Fully Customizable',
    body: "Find it, change it, save it. It's that simple.",
    shape: (
      <path d="M36 32 H88 V84 H36 Z" strokeLinejoin="round" />
    ),
  },
];

export default function Templates() {
  return (
    <section className="bg-white py-20 md:py-32">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2
            data-reveal=""
            className="text-[34px] md:text-[56px] font-medium tracking-[-0.03em] leading-[1.05] text-ink text-center"
          >
            Start building in seconds with{' '}
            <span className="inline-flex h-9 w-9 md:h-12 md:w-12 items-center justify-center rounded-xl bg-mist border border-line align-middle mx-1">
              <svg
                viewBox="0 0 20 20"
                fill="none"
                className="h-5 w-5 md:h-6 md:w-6 text-ink"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="5.5" height="5.5" rx="1.2" stroke="currentColor" strokeWidth="1.5" />
                <rect x="11.5" y="3" width="5.5" height="5.5" rx="1.2" stroke="currentColor" strokeWidth="1.5" />
                <rect x="3" y="11.5" width="5.5" height="5.5" rx="1.2" stroke="currentColor" strokeWidth="1.5" />
                <rect x="11.5" y="11.5" width="5.5" height="5.5" rx="1.2" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </span>{' '}
            templates
          </h2>

          <p
            data-reveal=""
            data-delay="0.1"
            className="mx-auto mt-5 max-w-[460px] text-base md:text-lg text-muted"
          >
            Don&apos;t start from scratch. Our templates provide a instant
            framework with just a single click.
          </p>
        </div>

        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((card, index) => (
            <div
              key={card.title}
              data-reveal=""
              data-delay={index % 2 === 1 ? '0.1' : '0'}
              className="relative overflow-hidden rounded-3xl bg-mist border border-line p-8 md:p-10 min-h-[240px] flex flex-col justify-between"
            >
              <div className="relative z-10 max-w-sm">
                <h3 className="text-xl md:text-2xl font-medium tracking-tight text-ink">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm md:text-base text-muted leading-relaxed">
                  {card.body}
                </p>
              </div>

              <svg
                viewBox="0 0 120 120"
                fill="none"
                stroke="currentColor"
                strokeWidth="6"
                className="pointer-events-none absolute -right-4 -bottom-4 h-36 w-36 text-lime"
                aria-hidden="true"
              >
                {card.shape}
              </svg>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
