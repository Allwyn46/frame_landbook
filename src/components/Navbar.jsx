import Container from './Container.jsx';
import Button from './Button.jsx';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 h-14 bg-white/85 backdrop-blur-md border-b border-line/60">
      <Container className="flex h-full items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-ink">
            <svg
              viewBox="0 0 16 16"
              fill="none"
              className="h-3.5 w-3.5 text-white"
              aria-hidden="true"
            >
              <rect
                x="2.5"
                y="2.5"
                width="11"
                height="11"
                rx="2"
                stroke="currentColor"
                strokeWidth="1.75"
              />
              <path
                d="M5.5 6.5h5M5.5 9.5h3.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="text-base font-semibold tracking-tight text-ink">
            Frame
          </span>
        </a>

        <div className="flex items-center gap-5">
          <a
            href="#login"
            className="text-sm font-medium text-muted hover:text-ink transition"
          >
            Login
          </a>
          <Button variant="dark" className="py-1.5 px-4 text-xs">
            Get Started
          </Button>
        </div>
      </Container>
    </header>
  );
}
