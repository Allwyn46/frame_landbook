import Container from './Container.jsx';
import Pill from './Pill.jsx';

export default function FeatureGoals() {
  return (
    <section className="py-16 md:py-28">
      <Container>
        <div
          data-reveal=""
          className="relative overflow-hidden rounded-3xl bg-graphite px-6 py-14 md:px-16 md:py-24 text-center text-white"
        >
          <div className="mx-auto flex max-w-xl flex-col items-center">
            <Pill
              icon={
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="h-3.5 w-3.5 text-rose-500"
                  aria-hidden="true"
                >
                  <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.4" />
                  <circle cx="8" cy="8" r="2.2" fill="currentColor" />
                </svg>
              }
            >
              Goals
            </Pill>

            <h3 className="mt-5 text-[32px] md:text-[48px] font-medium tracking-[-0.03em] leading-[1.05] text-white">
              Set Goals
            </h3>

            <p className="mt-5 max-w-[460px] text-base md:text-lg text-white/70">
              Turn warm to-do&apos;s into done. Set, track, and achieve as a
              team.
            </p>

            <p className="mt-3 max-w-[460px] text-base md:text-lg text-white/70">
              Set it and don&apos;t forget it. Smart goal setting has never been
              easier.
            </p>
          </div>

          <div
            data-reveal="scale"
            className="mt-10 mx-auto w-56 rounded-2xl bg-white p-4 text-left text-ink shadow-lg border border-line md:mt-0 md:absolute md:right-8 md:bottom-8"
          >
            <div className="flex items-center justify-between">
              <span className="h-2.5 w-20 rounded-full bg-ink/80" />
              <span className="h-2 w-8 rounded-full bg-lime" />
            </div>
            <div className="mt-3 h-2 w-32 rounded-full bg-mist" />
            <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-mist">
              <div className="h-full w-3/4 rounded-full bg-lime" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
