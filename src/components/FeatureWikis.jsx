import Container from './Container.jsx';
import Pill from './Pill.jsx';
import Window from './Window.jsx';

const sidebarRows = ['w-16', 'w-20', 'w-14', 'w-18'];

export default function FeatureWikis() {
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
                  className="h-3.5 w-3.5 text-emerald-600"
                  aria-hidden="true"
                >
                  <path
                    d="M3 3.5A1.5 1.5 0 0 1 4.5 2H13v11.5H4.5A1.5 1.5 0 0 1 3 12V3.5Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                  <path
                    d="M6 5.5h4.5M6 8h3.5"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                  />
                </svg>
              }
            >
              Wikis
            </Pill>

            <h3 className="mt-5 text-[32px] md:text-[48px] font-medium tracking-[-0.03em] leading-[1.05] text-ink">
              Share Knowledge
            </h3>

            <p className="mt-5 text-base md:text-lg text-muted max-w-[460px]">
              Documentation here, a note there, important where? Create a
              unified knowledge center where everyone can share, learn, and find
              what matters fast.
            </p>
          </div>

          <div data-reveal="" data-delay="0.15">
            <Window>
              <div className="grid grid-cols-12 min-h-[240px]">
                <div className="col-span-4 border-r border-line bg-mist/60 p-4 space-y-3">
                  {sidebarRows.map((width, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <span className="h-3 w-3 shrink-0 rounded-xs bg-line" />
                      <span className={`h-2 ${width} rounded-full bg-line`} />
                    </div>
                  ))}
                </div>

                <div className="col-span-8 relative p-5">
                  <p className="text-sm font-semibold text-ink">
                    Design System 2.0
                  </p>
                  <div className="mt-4 space-y-2.5">
                    <div className="h-2.5 w-full rounded-full bg-mist" />
                    <div className="h-2.5 w-5/6 rounded-full bg-mist" />
                    <div className="h-2.5 w-4/6 rounded-full bg-mist" />
                    <div className="h-2.5 w-3/4 rounded-full bg-mist" />
                  </div>

                  <div className="absolute right-4 bottom-4 w-40 rounded-xl bg-white border border-line shadow-lg p-2.5 space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-ink">
                      <span className="flex h-4 w-4 items-center justify-center rounded bg-ink text-white text-[10px]">
                        +
                      </span>
                      <span>Create Space</span>
                    </div>
                    <div className="h-2 w-24 rounded-full bg-mist" />
                    <div className="h-2 w-20 rounded-full bg-mist" />
                  </div>
                </div>
              </div>
            </Window>
          </div>
        </div>
      </Container>
    </section>
  );
}
