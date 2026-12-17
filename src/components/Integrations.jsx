import Container from './Container.jsx';
import AppTile from './AppTile.jsx';
import Button from './Button.jsx';

const appTiles = [
  { letter: 'G', color: 'bg-blue-500' },
  { letter: 'S', color: 'bg-purple-600' },
  { letter: 'F', color: 'bg-rose-500' },
  { letter: 'N', color: 'bg-ink' },
  { letter: 'L', color: 'bg-indigo-500' },
  { letter: 'Z', color: 'bg-sky-500' },
  { letter: 'A', color: 'bg-amber-500' },
  { letter: 'D', color: 'bg-emerald-500' },
  { letter: 'M', color: 'bg-teal-500' },
  { letter: 'T', color: 'bg-orange-500' },
];

export default function Integrations() {
  return (
    <section className="py-20 md:py-32">
      <Container className="flex flex-col items-center text-center">
        <h3
          data-reveal=""
          className="max-w-xl text-[32px] md:text-[48px] font-medium tracking-[-0.03em] leading-[1.05] text-ink text-center"
        >
          And connect all of your favorite apps
        </h3>

        <p
          data-reveal=""
          data-delay="0.1"
          className="mt-4 font-mono text-xs leading-relaxed text-muted tracking-wider"
        >
          COMING SOON
        </p>

        <div
          data-reveal=""
          data-delay="0.15"
          className="mt-10 flex flex-wrap items-center justify-center gap-3 md:gap-4"
        >
          {appTiles.map((tile, index) => (
            <AppTile
              key={`${tile.letter}-${index}`}
              letter={tile.letter}
              color={tile.color}
            />
          ))}
        </div>

        <div data-reveal="" data-delay="0.2" className="mt-10">
          <Button variant="dark">Get Started Free</Button>
        </div>
      </Container>
    </section>
  );
}
