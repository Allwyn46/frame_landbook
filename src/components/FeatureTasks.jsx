import Container from './Container.jsx';
import Pill from './Pill.jsx';

const tasks = [
  { checked: true, titleWidth: 'w-40', chipColor: 'bg-blue-500', avatarColor: 'bg-amber-400' },
  { checked: false, titleWidth: 'w-32', chipColor: 'bg-emerald-500', avatarColor: 'bg-violet-400' },
];

export default function FeatureTasks() {
  return (
    <section className="py-16 md:py-28">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div data-reveal="" className="order-2 md:order-1">
            <div className="rounded-3xl bg-graphite bg-[radial-gradient(rgba(255,255,255,0.14)_1px,transparent_1px)] [background-size:16px_16px] p-6 md:p-10 space-y-4">
              {tasks.map((task, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between gap-4 rounded-2xl bg-white border border-line p-4 shadow-md"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                        task.checked
                          ? 'bg-ink border-ink text-white'
                          : 'bg-white border-line'
                      }`}
                    >
                      {task.checked && (
                        <svg
                          viewBox="0 0 12 12"
                          fill="none"
                          className="h-3 w-3"
                          aria-hidden="true"
                        >
                          <path
                            d="M2.5 6.2 5 8.7l4.5-5"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </span>
                    <div className="space-y-1.5">
                      <div className={`h-2.5 ${task.titleWidth} rounded-full bg-line`} />
                      <div className="h-2 w-24 rounded-full bg-mist" />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-mist border border-line px-2.5 py-1">
                      <span className={`h-2 w-2 rounded-full ${task.chipColor}`} />
                      <span className="h-2 w-8 rounded-full bg-line" />
                    </span>
                    <span className={`h-6 w-6 rounded-full ${task.avatarColor}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div data-reveal="" data-delay="0.15" className="order-1 md:order-2">
            <Pill
              icon={
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="h-3.5 w-3.5 text-blue-600"
                  aria-hidden="true"
                >
                  <rect
                    x="2.5"
                    y="2.5"
                    width="11"
                    height="11"
                    rx="2.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                  <path
                    d="M5.5 8.2 7.3 10l3.4-3.8"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              }
            >
              Tasks
            </Pill>

            <h3 className="mt-5 text-[32px] md:text-[48px] font-medium tracking-[-0.03em] leading-[1.05] text-ink">
              Keep Track
            </h3>

            <p className="mt-5 text-base md:text-lg text-muted max-w-[460px]">
              In an ocean of to-do&apos;s, never miss a detail or deadline
              again. Project management made simpler.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
