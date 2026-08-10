import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { ShinyText } from './components/ShinyText';

const navLinks = [
  { label: 'Home', href: '#' },
  { label: 'About Us', href: '#about' },
  { label: 'Courses', href: '#courses' },
  { label: 'Instructors', href: '#instructors' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact us', href: '#contact' },
];

function Logo() {
  return (
    <a href="#" className="flex items-center gap-3 group">
      <span className="relative flex items-center justify-center w-10 h-10 rounded-full border-2 border-white">
        <span className="w-3 h-3 rounded-full bg-white" />
      </span>
      <span className="text-white font-medium text-lg tracking-tight">
        DesignPro
      </span>
    </a>
  );
}

function NavPill() {
  return (
    <nav className="hidden lg:flex items-center rounded-full border border-gray-700 px-2 py-1.5">
      {navLinks.map((link) => (
        <a
          key={link.label}
          href={link.href}
          className="flex items-center gap-1 px-4 py-2 text-sm text-white/80 hover:text-white transition-colors duration-200"
        >
          {link.label}
          {link.label === 'Contact us' && (
            <ArrowRight className="w-3.5 h-3.5" />
          )}
        </a>
      ))}
    </nav>
  );
}

function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="text-white/80 hover:text-white transition-colors duration-200 p-2"
        aria-label={open ? 'Close menu' : 'Open menu'}
      >
        {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {open && (
        <div className="absolute top-full right-0 left-0 mt-4 px-4">
          <nav className="flex flex-col rounded-2xl border border-gray-700 bg-black/95 backdrop-blur-sm p-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="flex items-center justify-between px-4 py-3 text-sm text-white/80 hover:text-white transition-colors duration-200"
                onClick={() => setOpen(false)}
              >
                {link.label}
                {link.label === 'Contact us' && (
                  <ArrowRight className="w-3.5 h-3.5" />
                )}
              </a>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}

function Header() {
  return (
    <header className="relative z-20 w-full">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-5">
          <Logo />
          <NavPill />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

function TopSection() {
  return (
    <div className="relative z-20 w-full pt-6 md:pt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12">
          <p className="text-sm md:text-base text-white/80 leading-relaxed">
            We deliver transformative programs that empower emerging product
            designers with cutting-edge expertise and vision to thrive globally.
          </p>
          <p className="text-sm md:text-base text-white/80 leading-relaxed lg:text-right">
            8000+ Talented Designers Launched !
          </p>
        </div>
      </div>
    </div>
  );
}

function HeroContent() {
  return (
    <div className="relative z-20 flex flex-1 flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 py-12">
      <p className="text-xs sm:text-sm text-white/80 uppercase tracking-tight mb-4">
        Seats for Next Program Opening Soon
      </p>

      <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-medium tracking-tighter text-white leading-[0.85] mb-8">
        <span className="block">Become</span>
        <span className="block">
          <ShinyText>Product Leader.</ShinyText>
        </span>
      </h1>

      <a
        href="#apply"
        className="group inline-flex items-center gap-3 rounded-full bg-black hover:bg-gray-900 text-white px-6 md:px-8 py-3 md:py-4 text-sm md:text-base font-medium transition-colors duration-200"
      >
        Apply for Next Enrollment
        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
      </a>
    </div>
  );
}

function VideoBackground() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-black">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
        poster=""
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_105406_16f4600d-7a92-4292-b96e-b19156c7830a.mp4"
          type="video/mp4"
        />
      </video>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col bg-black">
      <VideoBackground />
      <Header />
      <TopSection />
      <HeroContent />
    </section>
  );
}

function App() {
  return <Hero />;
}

export default App;
