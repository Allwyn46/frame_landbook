import Container from './Container.jsx';
import Pill from './Pill.jsx';

export default function FeaturesIntro() {
  return (
    <section className="py-16 md:py-24">
      <Container className="flex flex-col items-center text-center">
        <div data-reveal="">
          <Pill
            icon={
              <svg
                viewBox="0 0 16 16"
                fill="none"
                className="h-3.5 w-3.5 text-ink"
                aria-hidden="true"
              >
                <path
                  d="M6.5 9.5l3-3M5 7l-1.5 1.5a2.12 2.12 0 0 0 3 3L8 10M11 9l1.5-1.5a2.12 2.12 0 0 0-3-3L8 6"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            }
          >
            Cross-reference everything
          </Pill>
        </div>

        <h2
          data-reveal=""
          data-delay="0.1"
          className="mt-6 max-w-2xl text-[34px] md:text-[56px] font-medium tracking-[-0.03em] leading-[1.05] text-ink text-center"
        >
          Every feature, connected
        </h2>
      </Container>
    </section>
  );
}
