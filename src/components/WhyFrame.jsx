import Container from './Container.jsx';
import Pill from './Pill.jsx';

const blocks = [
  'Everyone says that time is the single most valuable resource... but, time without focus is no value at all.',
  "Despite having every productivity tool at our fingertips, we're still swamped toggling between platforms, all while neglecting our most valuable asset... our focus.",
  "It's clear that progress is not hindered by a shortage of solutions, but by the silent enemy of distraction.",
  'Frame changes this. Our mission is to provide a framework for focus.',
];

export default function WhyFrame() {
  return (
    <section className="rounded-t-[40px] bg-graphite py-20 md:py-32 text-white">
      <Container>
        <div className="max-w-4xl">
          <div data-reveal="">
            <Pill icon={<span className="h-2 w-2 rounded-full bg-lime" />}>
              Why Frame?
            </Pill>
          </div>

          <div className="mt-12 space-y-12 md:space-y-16">
            {blocks.map((paragraph, blockIndex) => (
              <p
                key={blockIndex}
                data-words=""
                className="text-2xl md:text-5xl font-medium tracking-[-0.02em] leading-tight text-white"
              >
                {paragraph.split(' ').map((word, wordIndex, arr) => (
                  <span key={wordIndex}>
                    <span data-word="">{word}</span>
                    {wordIndex < arr.length - 1 ? ' ' : ''}
                  </span>
                ))}
              </p>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
