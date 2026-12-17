import Container from './Container.jsx';
import Button from './Button.jsx';

const companies = [
  'pilot',
  'Acme',
  'Orbit',
  'Nimbus',
  'Atlas',
  'Vertex',
  'Halo',
  'Lumen',
  'Kinetic',
  'Stratus',
  'Bolt',
  'OneLab',
  'Nova',
  'Pulse',
  'Quill',
  'Reboot',
  'Union',
  'Vale',
  'Wren',
  'Zephyr',
  'Udemy',
];

export default function Companies() {
  return (
    <section className="bg-lime pt-12 pb-20 md:pt-16 md:pb-32">
      <Container className="flex flex-col items-center text-center">
        <h3
          data-reveal=""
          className="max-w-2xl text-[32px] md:text-[48px] font-medium tracking-[-0.03em] leading-[1.05] text-ink text-center"
        >
          2000+ companies are already using Frame.
        </h3>

        <div
          data-reveal=""
          data-delay="0.1"
          className="mt-12 grid w-full grid-cols-2 md:grid-cols-7 gap-x-6 gap-y-6 items-center"
        >
          {companies.map((name) => (
            <span
              key={name}
              className="text-sm md:text-base font-semibold tracking-tight text-ink/55 select-none"
            >
              {name}
            </span>
          ))}
        </div>

        <div data-reveal="" data-delay="0.2" className="mt-12">
          <Button variant="dark">Get Started Free</Button>
        </div>
      </Container>
    </section>
  );
}
