import Container from './Container.jsx';

const modules = [
  { label: 'AI', color: 'bg-violet-500' },
  { label: 'Tasks', color: 'bg-blue-500' },
  { label: 'Feedback', color: 'bg-amber-500' },
  { label: 'Meetings', color: 'bg-cyan-500' },
  { label: 'Goals', color: 'bg-rose-500' },
  { label: 'Wiki', color: 'bg-emerald-500' },
  { label: 'Whiteboard', color: 'bg-orange-500' },
  { label: 'Notes', color: 'bg-indigo-500' },
];

const captions = [
  'Stop switching and start getting work done.',
  'Powerful templates ready to go instantly.',
  'Cross-reference every part of your work.',
];

const backers = ['Ventures', 'Kleiner Perkins', 'bonfire'];

export default function Fixes() {
  return (
    <section className="py-20 md:py-32">
      <Container>
        <h2
          data-reveal=""
          className="mx-auto max-w-2xl text-[34px] md:text-[56px] font-medium tracking-[-0.03em] leading-[1.05] text-ink text-center"
        >
          Frame fixes all of that.
        </h2>

        <div
          data-reveal="scale"
          className="relative mt-12 rounded-3xl bg-mist border border-line p-4 md:p-6"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {modules.map((item) => (
              <div
                key={item.label}
                className="flex min-h-[120px] md:min-h-[150px] flex-col justify-between rounded-2xl bg-white border border-line p-4 md:p-5"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`h-5 w-5 rounded-md ${item.color} flex items-center justify-center`}
                  >
                    <span className="h-2 w-2 rounded-xs bg-white/90" />
                  </span>
                  <span className="text-xs md:text-sm font-medium text-ink">
                    {item.label}
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="h-2 w-3/4 rounded-full bg-mist" />
                  <div className="h-2 w-1/2 rounded-full bg-mist" />
                </div>
              </div>
            ))}
          </div>

          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <button
              type="button"
              aria-label="Play video"
              className="pointer-events-auto flex h-16 w-16 items-center justify-center rounded-full bg-white border border-line shadow-lg transition hover:scale-105 cursor-pointer"
            >
              <svg
                viewBox="0 0 16 16"
                fill="currentColor"
                className="ml-0.5 h-5 w-5 text-ink"
                aria-hidden="true"
              >
                <path d="M4.5 3.2a.6.6 0 0 1 .9-.52l7.8 4.8a.6.6 0 0 1 0 1.04l-7.8 4.8a.6.6 0 0 1-.9-.52V3.2Z" />
              </svg>
            </button>
          </div>
        </div>

        <div
          data-reveal=""
          className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 text-center"
        >
          {captions.map((text) => (
            <p
              key={text}
              className="font-mono text-xs leading-relaxed text-muted"
            >
              {text}
            </p>
          ))}
        </div>

        <div
          data-reveal=""
          className="mt-16 md:mt-20 flex flex-col items-center gap-6 text-center"
        >
          <p className="font-mono text-xs leading-relaxed text-muted">
            We&apos;re backed by
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 md:gap-x-16">
            {backers.map((name) => (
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
