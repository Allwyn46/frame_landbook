import Container from './Container.jsx';

export default function Footer() {
  return (
    <footer className="bg-graphite text-white border-t border-white/10 py-10">
      <Container className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-base font-semibold tracking-tight text-white">
          Frame
        </span>
        <p className="font-mono text-xs leading-relaxed text-white/60">
          (c) 2026 Frame
        </p>
      </Container>
    </footer>
  );
}
