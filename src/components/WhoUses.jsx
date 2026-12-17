import Container from './Container.jsx';
import Pill from './Pill.jsx';

const cards = [
  {
    title: 'Project Managers',
    delay: '0',
    icon: (
      <svg
        viewBox="0 0 32 32"
        fill="none"
        className="h-9 w-9 text-ink/80"
        aria-hidden="true"
      >
        <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="1.75" />
        <path
          d="M11 16.5 14.2 19.8 21 13"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: 'Business Owners',
    delay: '0.15',
    icon: (
      <svg
        viewBox="0 0 32 32"
        fill="none"
        className="h-9 w-9 text-ink/80"
        aria-hidden="true"
      >
        <path
          d="M8 5v19l5.2-4.8 3.2 6.8 2.6-1.2-3.2-6.7 7.2-.5L8 5Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: 'Teams',
    delay: '0.3',
    icon: (
      <svg
        viewBox="0 0 32 32"
        fill="none"
        className="h-9 w-9 text-ink/80"
        aria-hidden="true"
      >
        <circle cx="16" cy="10" r="3" stroke="currentColor" strokeWidth="1.75" />
        <circle cx="9" cy="20" r="3" stroke="currentColor" strokeWidth="1.75" />
        <circle cx="23" cy="20" r="3" stroke="currentColor" strokeWidth="1.75" />
      </svg>
    ),
  },
];

export default function WhoUses() {
  return (
    <section className="py-20 md:py-32">
      <Container>
        <div className="flex flex-col items-center text-center">
          <div data-reveal="">
            <Pill
              icon={<span className="h-2 w-2 rounded-full bg-lime border border-ink/20" />}
            >
              The place for your team&apos;s best work
            </Pill>
          </div>

          <h2
            data-reveal=""
            data-delay="0.1"
            className="mt-6 text-[34px] md:text-[56px] font-medium tracking-[-0.03em] leading-[1.05] text-ink text-center"
          >
            Who uses Frame?
          </h2>
        </div>

        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card) => (
            <div
              key={card.title}
              data-reveal=""
              data-delay={card.delay}
              className="flex min-h-[420px] flex-col justify-between rounded-3xl bg-white border border-line p-8"
            >
              <h3 className="text-xl md:text-2xl font-medium tracking-tight text-ink">
                {card.title}
              </h3>
              <div className="self-end">{card.icon}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
