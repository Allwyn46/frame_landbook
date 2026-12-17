import Container from './Container.jsx';
import Pill from './Pill.jsx';
import Window from './Window.jsx';

export default function FeatureNotes() {
  return (
    <section className="py-16 md:py-28">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div data-reveal="">
            <Pill
              icon={
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="h-3.5 w-3.5 text-violet-600"
                  aria-hidden="true"
                >
                  <rect
                    x="3"
                    y="2.5"
                    width="10"
                    height="11"
                    rx="1.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                  <path
                    d="M5.5 6h5M5.5 8.5h5M5.5 11h3"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                  />
                </svg>
              }
            >
              Notes
            </Pill>

            <h3 className="mt-5 text-[32px] md:text-[48px] font-medium tracking-[-0.03em] leading-[1.05] text-ink">
              Smarter Notes
            </h3>

            <p className="mt-5 text-base md:text-lg text-muted max-w-[460px]">
              With Frame, your notes are more than just thoughts - they&apos;re
              the starting point of collaboration with team members just an @
              or tag away.
            </p>

            <p className="mt-4 text-sm font-medium text-ink">
              It&apos;s your second brain, but better.
            </p>
          </div>

          <div data-reveal="" data-delay="0.15">
            <Window title="Meeting notes">
              <div className="bg-graphite px-5 py-4 flex items-center justify-between">
                <div className="h-2.5 w-32 rounded-full bg-white/25" />
                <div className="flex items-center gap-2">
                  <span className="h-5 w-5 rounded-full bg-white/15" />
                  <span className="h-5 w-5 rounded-full bg-lime/80" />
                </div>
              </div>

              <div className="relative p-5 md:p-6 space-y-5">
                <p className="text-sm text-ink leading-relaxed">
                  Here is the{' '}
                  <span className="inline-flex items-center rounded-md bg-mist border border-line px-1.5 py-0.5 text-xs font-medium text-ink">
                    @Month Doc
                  </span>{' '}
                  for our company
                </p>

                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-mist border border-line px-3 py-1.5">
                    <span className="h-2 w-2 rounded-full bg-violet-500" />
                    <span className="h-2 w-10 rounded-full bg-line" />
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-mist border border-line px-3 py-1.5">
                    <span className="h-2 w-2 rounded-full bg-lime" />
                    <span className="h-2 w-12 rounded-full bg-line" />
                  </span>
                </div>

                <div className="space-y-2.5 pt-1">
                  <div className="h-2.5 w-full rounded-full bg-mist" />
                  <div className="h-2.5 w-5/6 rounded-full bg-mist" />
                  <div className="h-2.5 w-2/3 rounded-full bg-mist" />
                </div>

                <svg
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="absolute right-6 bottom-6 h-5 w-5 text-ink drop-shadow-sm"
                  aria-hidden="true"
                >
                  <path d="M4 2.5v13l3.6-3.4 2.2 4.6 1.8-.9-2.2-4.5 4.9-.3L4 2.5Z" />
                </svg>
              </div>
            </Window>
          </div>
        </div>
      </Container>
    </section>
  );
}
