import Container from './Container.jsx';

const contacts = [
  { color: 'bg-blue-500', width: 'w-20' },
  { color: 'bg-amber-500', width: 'w-24' },
  { color: 'bg-emerald-500', width: 'w-16' },
];

export default function NextGen() {
  return (
    <section className="bg-lime rounded-t-[40px] pt-20 pb-10 md:pt-32 md:pb-14">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2
            data-reveal=""
            className="text-[34px] md:text-[56px] font-medium tracking-[-0.03em] leading-[1.05] text-ink text-center"
          >
            Frame is the next gen of doing{' '}
            <svg
              viewBox="0 0 32 20"
              fill="none"
              className="inline-block h-7 w-9 md:h-11 md:w-12 align-middle mx-1"
              aria-hidden="true"
            >
              <path
                d="M2 10h26M21 3l7 7-7 7"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>{' '}
            done
          </h2>

          <p
            data-reveal=""
            data-delay="0.1"
            className="mx-auto mt-5 max-w-[460px] text-base md:text-lg text-ink/75"
          >
            Not only does Frame make it easier to accomplish your goals, it
            connects everything seamlessly across your work.
          </p>
        </div>

        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-5">
          <div
            data-reveal=""
            className="md:col-span-3 rounded-3xl bg-white border border-line p-6 md:p-8 flex flex-col justify-between gap-8"
          >
            <div>
              <h3 className="text-xl font-medium tracking-tight text-ink">
                Feedback
              </h3>
              <p className="mt-2 max-w-md text-sm text-muted leading-relaxed">
                Streamline communication amongst teams and insights on
                suggestions and insights can captured and put into action.
              </p>
            </div>
            <div className="flex items-end gap-3">
              <div className="rounded-2xl rounded-bl-sm bg-mist border border-line px-4 py-3.5 w-60 space-y-2">
                <div className="h-2.5 w-40 rounded-full bg-line" />
                <div className="h-2 w-28 rounded-full bg-line/70" />
              </div>
            </div>
          </div>

          <div
            data-reveal=""
            data-delay="0.1"
            className="md:col-span-2 rounded-3xl bg-white border border-line p-6 md:p-8 flex flex-col justify-between gap-8"
          >
            <div>
              <h3 className="text-xl font-medium tracking-tight text-ink">
                Fast Nav
              </h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                Switch quickly and seamlessly between apps with simple
                keystrokes and a few taps.
              </p>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-graphite px-4 py-3">
              <div className="flex items-center gap-2.5">
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="h-3.5 w-3.5 text-white/60"
                  aria-hidden="true"
                >
                  <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.4" />
                  <path d="M10.5 10.5 13.5 13.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
                <span className="h-2 w-24 rounded-full bg-white/25" />
              </div>
              <span className="h-4 w-7 rounded bg-white/15" />
            </div>
          </div>

          <div
            data-reveal=""
            className="md:col-span-3 rounded-3xl bg-white border border-line p-6 md:p-8 flex flex-col justify-between gap-8"
          >
            <div>
              <h3 className="text-xl font-medium tracking-tight text-ink">
                Frame AI
              </h3>
              <p className="mt-2 max-w-md text-sm text-muted leading-relaxed">
                Empower your team with intelligent suggestions that generate
                powerful results, all without leaving the page.
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-graphite px-4 py-3">
              <svg
                viewBox="0 0 16 16"
                fill="currentColor"
                className="h-4 w-4 shrink-0 text-lime"
                aria-hidden="true"
              >
                <path d="M8 1.5 9.4 6.6 14.5 8 9.4 9.4 8 14.5 6.6 9.4 1.5 8l5.1-1.4L8 1.5Z" />
              </svg>
              <span className="h-2 w-40 rounded-full bg-white/25" />
            </div>
          </div>

          <div
            data-reveal=""
            data-delay="0.1"
            className="md:col-span-2 rounded-3xl bg-white border border-line p-6 md:p-8 flex flex-col justify-between gap-8"
          >
            <div>
              <h3 className="text-xl font-medium tracking-tight text-ink">
                Contacts
              </h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                Intelligently categorize and sort in contacts relevant to
                project requirements, tags, and interactions.
              </p>
            </div>
            <div className="rounded-2xl bg-mist border border-line p-4 space-y-2.5">
              <p className="text-xs font-semibold text-ink">Design Team</p>
              {contacts.map((person, index) => (
                <div key={index} className="flex items-center gap-2.5">
                  <span className={`h-5 w-5 rounded-full ${person.color}`} />
                  <span className={`h-2 ${person.width} rounded-full bg-line`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
