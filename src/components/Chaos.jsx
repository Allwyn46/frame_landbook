import Container from './Container.jsx';
import AppTile from './AppTile.jsx';

const captions = [
  'No more minutes lost switching tabs.',
  'Constant multitasking leads to burnout.',
  '1.2 months a year wasted switching channels.',
];

const floatingApps = [
  { letter: '31', color: 'bg-blue-500', badge: 12, pos: 'top-4 left-4 md:top-10 md:left-16', mobile: true },
  { letter: 'D', color: 'bg-emerald-500', pos: 'top-6 left-[30%]', mobile: false },
  { letter: 'S', color: 'bg-purple-600', pos: 'top-4 right-5 md:top-8 md:right-[26%]', mobile: true },
  { letter: 'N', color: 'bg-white', className: 'border border-ink text-ink', pos: 'top-20 right-10', mobile: false },
  { letter: 'M', color: 'bg-green-500', badge: 3, pos: 'bottom-4 right-6 md:bottom-12 md:right-20', mobile: true },
  { letter: 'S', color: 'bg-emerald-600', pos: 'bottom-10 left-[26%]', mobile: false },
  { letter: 'M', color: 'bg-rose-500', pos: 'bottom-24 left-8', mobile: false },
];

export default function Chaos() {
  return (
    <section className="py-20 md:py-32 overflow-hidden">
      <Container>
        <div className="relative py-20 md:py-32">
          {floatingApps.map((app, index) => (
            <div
              key={`${app.letter}-${index}`}
              data-float=""
              className={`absolute z-0 ${app.pos} ${app.mobile ? '' : 'hidden md:block'}`}
            >
              <AppTile
                letter={app.letter}
                color={app.color}
                badge={app.badge}
                className={app.className}
              />
            </div>
          ))}

          <div className="relative z-10 flex flex-col items-center text-center">
            <h2
              data-reveal=""
              className="max-w-2xl text-[34px] md:text-[56px] font-medium tracking-[-0.03em] leading-[1.05] text-ink text-center"
            >
              The current way we work is chaotic.
            </h2>

            <div
              data-reveal=""
              data-delay="0.15"
              className="mt-12 grid w-full max-w-3xl grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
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
          </div>
        </div>
      </Container>
    </section>
  );
}
