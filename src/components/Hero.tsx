import { useEffect, useState } from 'react';

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const opacity = Math.max(0, 1 - scrollY / 600);
  const scrollProgress = Math.min(scrollY / 400, 1);

  const getScrollTransform = (index: number) => {
    const transforms = {
      0: { x: -100 * scrollProgress, y: -80 * scrollProgress },
      1: { x: window.innerWidth * 0.5 * scrollProgress, y: window.innerHeight * 0.5 * scrollProgress },
      2: { x: 0, y: 0 },
      3: { x: -100 * scrollProgress, y: 80 * scrollProgress },
      4: { x: 100 * scrollProgress, y: 80 * scrollProgress },
    };

    const transform = transforms[index as keyof typeof transforms] || { x: 0, y: 0 };
    return `translate(${transform.x}px, ${transform.y}px)`;
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{ opacity }}
      >
        {/* Sky background - scrolls with container */}
        <div className="absolute inset-0">
          <img
            src="https://cdn.prod.website-files.com/68efa4b2fe2182875693787f/68efa4b3fe2182875693795b_hero-bg-sky.webp"
            alt="Sky Background"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Middle ground - trees/landscape */}
        <div className="fixed inset-0 pointer-events-none">
          <img
            src="https://cdn.prod.website-files.com/68efa4b2fe2182875693787f/68efa4b3fe2182875693795d_hero-mg.webp"
            alt="Landscape Middle Ground"
            className="w-full h-full object-cover"
            style={{ transform: 'translate(-50%, -50%)' }}
          />
        </div>

        {/* House foreground - fixed position */}
        <div className="fixed inset-0 pointer-events-none">
          <img
            src="https://cdn.prod.website-files.com/68efa4b2fe2182875693787f/68efa4b3fe2182875693795f_hero-fg.webp"
            alt="House"
            className="w-full h-full object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
