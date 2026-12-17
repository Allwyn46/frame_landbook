import Container from './Container.jsx';
import Pill from './Pill.jsx';

export default function Mission() {
  return (
    <section className="pt-28 pb-20 md:pt-40 md:pb-32">
      <Container className="flex flex-col items-center text-center">
        <div data-reveal="">
          <Pill
            icon={
              <span className="h-2 w-2 rounded-full bg-ink" />
            }
          >
            Our Mission Statement
          </Pill>
        </div>

        <h2
          data-reveal=""
          data-delay="0.1"
          className="mt-6 text-[34px] md:text-[56px] font-medium tracking-[-0.03em] leading-[1.05] text-ink text-center"
        >
          Be focused.
        </h2>
      </Container>
    </section>
  );
}
