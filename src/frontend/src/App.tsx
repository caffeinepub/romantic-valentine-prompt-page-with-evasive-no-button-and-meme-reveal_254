import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';

export default function App() {
  const [confirmed, setConfirmed] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [isNoButtonRepositioned, setIsNoButtonRepositioned] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const noButtonRef = useRef<HTMLButtonElement>(null);

  const moveNoButton = () => {
    if (!containerRef.current || !noButtonRef.current) return;

    const container = containerRef.current.getBoundingClientRect();
    const button = noButtonRef.current.getBoundingClientRect();

    // Calculate safe bounds (keep button fully visible)
    const maxX = container.width - button.width - 40;
    const maxY = container.height - button.height - 40;
    const minX = 40;
    const minY = 40;

    // Generate random position within safe bounds
    const newX = Math.random() * (maxX - minX) + minX;
    const newY = Math.random() * (maxY - minY) + minY;

    setNoButtonPosition({ x: newX, y: newY });
    setIsNoButtonRepositioned(true);
  };

  const handleYesClick = () => {
    setConfirmed(true);
  };

  const handleNoHover = () => {
    moveNoButton();
  };

  const handleNoPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    moveNoButton();
  };

  const handleNoTouchStart = (e: React.TouchEvent<HTMLButtonElement>) => {
    e.preventDefault();
    moveNoButton();
  };

  useEffect(() => {
    // Set initial position for No button on mount
    if (containerRef.current && noButtonRef.current && !isNoButtonRepositioned) {
      const container = containerRef.current.getBoundingClientRect();
      setNoButtonPosition({
        x: container.width / 2 + 100,
        y: container.height / 2 - 25
      });
    }
  }, [isNoButtonRepositioned]);

  if (confirmed) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-romantic-light via-romantic-medium to-romantic-accent p-4 overflow-hidden relative">
        {/* Floating hearts background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <Heart
              key={i}
              className="absolute text-romantic-heart opacity-20 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${5 + Math.random() * 5}s`,
                fontSize: `${20 + Math.random() * 30}px`
              }}
              fill="currentColor"
            />
          ))}
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center max-w-2xl w-full space-y-8 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold text-romantic-dark text-center mb-4 drop-shadow-sm">
            Good choice! 💕
          </h1>
          
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-4 shadow-2xl border-4 border-romantic-border">
            <img
              src="/assets/generated/valentine-meme-good-choice.dim_1024x1024.png"
              alt="Good choice meme"
              className="w-full h-auto rounded-2xl"
            />
          </div>

          <p className="text-2xl md:text-3xl text-romantic-dark font-semibold text-center animate-pulse-slow">
            I knew you'd say yes! ❤️
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-romantic-light via-romantic-medium to-romantic-accent p-4 overflow-hidden relative"
    >
      {/* Floating hearts background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-romantic-heart opacity-15 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`,
              fontSize: `${20 + Math.random() * 30}px`
            }}
            fill="currentColor"
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center max-w-3xl w-full space-y-12 animate-fade-in">
        {/* Main question */}
        <div className="text-center space-y-4">
          <Heart className="w-20 h-20 md:w-24 md:h-24 mx-auto text-romantic-heart animate-heartbeat" fill="currentColor" />
          <h1 className="text-5xl md:text-7xl font-bold text-romantic-dark drop-shadow-md leading-tight">
            Will you be my Valentine?
          </h1>
          <p className="text-xl md:text-2xl text-romantic-dark/80 font-medium">
            Choose wisely... 💖
          </p>
        </div>

        {/* Buttons container */}
        <div className="relative w-full h-32 md:h-40">
          {/* Yes button - fixed position */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -ml-28 md:-ml-32">
            <Button
              onClick={handleYesClick}
              size="lg"
              className="text-2xl md:text-3xl px-12 md:px-16 py-6 md:py-8 h-auto bg-romantic-yes hover:bg-romantic-yes-hover text-white font-bold rounded-full shadow-2xl transform transition-all duration-200 hover:scale-110 active:scale-95 border-4 border-white/50"
            >
              Yes! 💕
            </Button>
          </div>

          {/* No button - dynamic position */}
          <button
            ref={noButtonRef}
            onMouseEnter={handleNoHover}
            onPointerDown={handleNoPointerDown}
            onTouchStart={handleNoTouchStart}
            className="absolute text-xl md:text-2xl px-10 md:px-12 py-5 md:py-6 bg-romantic-no hover:bg-romantic-no text-white font-bold rounded-full shadow-xl transition-all duration-300 border-4 border-white/30 cursor-pointer touch-none"
            style={{
              left: isNoButtonRepositioned ? `${noButtonPosition.x}px` : 'auto',
              top: isNoButtonRepositioned ? `${noButtonPosition.y}px` : '50%',
              right: isNoButtonRepositioned ? 'auto' : 'calc(50% - 120px)',
              transform: isNoButtonRepositioned ? 'none' : 'translateY(-50%)',
            }}
          >
            No 😢
          </button>
        </div>

        <p className="text-lg md:text-xl text-romantic-dark/70 text-center italic max-w-md">
          Hint: The "No" button is a bit shy... 😉
        </p>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-4 left-0 right-0 text-center text-romantic-dark/60 text-sm z-10">
        <p>
          © {new Date().getFullYear()} • Built with <Heart className="inline w-4 h-4 text-romantic-heart" fill="currentColor" /> using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-romantic-dark transition-colors underline"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
