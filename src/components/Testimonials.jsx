import Container from './Container.jsx';
import Button from './Button.jsx';

const testimonials = [
  {
    name: 'Hector Mason',
    role: 'Product Lead',
    quote:
      'Frame is a game-changer for focused work. Its simple and intuitive interface is a delight for information-heavy teams.',
  },
  {
    name: 'Sarah Chen',
    role: 'Engineering Manager',
    quote:
      'From start-ups to large companies, success hinges on seamless teamwork - and Frame delivers the edge you need.',
  },
  {
    name: 'Giorgio Turner',
    role: 'Founder',
    quote:
      "I love Frame's vision to eliminate the chaos created by too many disconnected productivity tools.",
  },
  {
    name: 'Carolyn Singh',
    role: 'Operations',
    quote:
      'Frame is the culmination of ideas, with all the power of focus behind it.',
  },
  {
    name: 'Reason Roman',
    role: 'Designer',
    quote:
      'What I love Frame is the ability to standardize my workflows and keep everything in one place.',
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 md:py-32">
      <Container>
        <h2
          data-reveal=""
          className="mx-auto max-w-2xl text-[34px] md:text-[56px] font-medium tracking-[-0.03em] leading-[1.05] text-ink text-center"
        >
          What people are saying about Frame
        </h2>

        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item, index) => (
            <div
              key={item.name}
              data-reveal=""
              data-delay={String((index % 3) * 0.1)}
              className="flex flex-col gap-5 rounded-3xl bg-mist border border-line p-6 md:p-8"
            >
              <div className="flex items-center gap-3">
                <span className="h-10 w-10 shrink-0 rounded-full bg-line" />
                <div>
                  <p className="text-sm font-semibold text-ink">{item.name}</p>
                  <p className="font-mono text-xs leading-relaxed text-muted">
                    {item.role}
                  </p>
                </div>
              </div>
              <p className="text-sm md:text-base text-ink/85 leading-relaxed">
                {item.quote}
              </p>
            </div>
          ))}
        </div>

        <div data-reveal="" className="mt-10 flex justify-center">
          <Button variant="light">Read more</Button>
        </div>
      </Container>
    </section>
  );
}
