import Container from './Container.jsx';
import Pill from './Pill.jsx';
import Window from './Window.jsx';

const toolbarItems = Array.from({ length: 8 });

export default function FeatureWhiteboard() {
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
                  className="h-3.5 w-3.5 text-orange-500"
                  aria-hidden="true"
                >
                  <rect
                    x="2.5"
                    y="3"
                    width="11"
                    height="9"
                    rx="1.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                  <path
                    d="M5.5 13.5h5M8 12v1.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
              }
            >
              Whiteboards
            </Pill>

            <h3 className="mt-5 text-[32px] md:text-[48px] font-medium tracking-[-0.03em] leading-[1.05] text-ink">
              Ideate &amp; Collaborate
            </h3>

            <p className="mt-5 text-base md:text-lg text-muted max-w-[460px]">
              Whiteboards are great brainstorming tools - digital ones are even
              better. Surface solutions, share them easily, and cross reference
              them anywhere.
            </p>
          </div>

          <div data-reveal="" data-delay="0.15">
            <Window title="Brainstorm for Web">
              <div className="flex min-h-[250px] flex-col justify-between bg-[radial-gradient(#E6E6E1_1px,transparent_1px)] [background-size:16px_16px] p-6 md:p-8">
                <div className="relative flex items-center justify-center gap-4 md:gap-6 py-4">
                  <div className="h-24 w-32 rounded-xl border border-amber-300/70 bg-amber-200 p-3 shadow-sm space-y-2">
                    <div className="h-2 w-16 rounded-full bg-amber-900/20" />
                    <div className="h-2 w-20 rounded-full bg-amber-900/15" />
                    <div className="h-2 w-12 rounded-full bg-amber-900/15" />
                  </div>

                  <svg
                    viewBox="0 0 48 16"
                    fill="none"
                    className="h-4 w-10 shrink-0 text-muted"
                    aria-hidden="true"
                  >
                    <circle cx="3" cy="8" r="2" fill="currentColor" />
                    <path
                      d="M5 8h36"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M38 4.5 42 8l-4 3.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                  <div className="h-24 w-32 rounded-xl border border-rose-300/70 bg-rose-200 p-3 shadow-sm space-y-2">
                    <div className="h-2 w-14 rounded-full bg-rose-900/20" />
                    <div className="h-2 w-20 rounded-full bg-rose-900/15" />
                    <div className="h-2 w-10 rounded-full bg-rose-900/15" />
                  </div>
                </div>

                <div className="mx-auto inline-flex items-center gap-1.5 rounded-xl bg-white border border-line px-2.5 py-2 shadow-sm">
                  {toolbarItems.map((_, index) => (
                    <span
                      key={index}
                      className="h-5 w-5 rounded-md bg-mist border border-line"
                    />
                  ))}
                </div>
              </div>
            </Window>
          </div>
        </div>
      </Container>
    </section>
  );
}
