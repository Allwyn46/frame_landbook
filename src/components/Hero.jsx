import Container from './Container.jsx';
import Pill from './Pill.jsx';
import Button from './Button.jsx';

const chips = [
  { label: 'Tasks', color: 'bg-blue-500' },
  { label: 'Wikis', color: 'bg-amber-500' },
  { label: 'Whiteboards', color: 'bg-emerald-500' },
  { label: 'Goals', color: 'bg-rose-500' },
  { label: 'Notes', color: 'bg-violet-500' },
  { label: 'Meetings', color: 'bg-cyan-500' },
];

function Chip({ label, color }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md bg-mist border border-line px-2 py-0.5 text-sm font-medium text-ink align-middle mx-0.5">
      <span className={`h-2.5 w-2.5 rounded-[3px] ${color}`} />
      <span>{label}</span>
    </span>
  );
}

export default function Hero() {
  return (
    <section className="pt-16 pb-12 md:pt-24 md:pb-16 text-center">
      <Container className="flex flex-col items-center">
        <div data-reveal="" data-delay="0">
          <Pill icon={<span className="h-2 w-2 rounded-full bg-orange-500" />}>
            Product Hunt
          </Pill>
        </div>

        <h1
          data-reveal=""
          data-delay="0.1"
          className="mt-6 max-w-4xl text-[40px] md:text-[72px] font-medium tracking-[-0.03em] leading-[1.05] text-ink text-center"
        >
          The future of work is focused.
        </h1>

        <p
          data-reveal=""
          data-delay="0.2"
          className="mt-6 max-w-[460px] text-base md:text-lg text-muted leading-relaxed"
        >
          Imagine all of your <Chip {...chips[0]} /> <Chip {...chips[1]} />{' '}
          <Chip {...chips[2]} /> <Chip {...chips[3]} /> <Chip {...chips[4]} />{' '}
          and <Chip {...chips[5]} /> in one connected place.
        </p>

        <div
          data-reveal=""
          data-delay="0.3"
          className="mt-8 flex flex-col items-center gap-3"
        >
          <Button variant="dark">Get Started Free</Button>
          <p className="font-mono text-xs leading-relaxed text-muted">
            No credit card required
          </p>
        </div>
      </Container>
    </section>
  );
}
