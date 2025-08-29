import { Link } from "react-router-dom";
import { useMemo, useState } from "react";

export default function AuthLayout({ title, subtitle, children }) {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const starSpecs = useMemo(() =>
    Array.from({ length: 28 }, (_, i) => ({
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: 2 + Math.random() * 3,
      duration: 8 + Math.random() * 10,
      delay: Math.random() * 6,
      strength: 8 + Math.random() * 28,
    })),
  []);

  function handleMouseMove(e) {
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    setMouse({ x: nx, y: ny });
  }

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      {/* Left side image (hidden on mobile) */}
      <div className="hidden lg:block relative min-h-screen">
        <img src="./src/assets/auth-left.jpg" alt="PG room" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* Right side auth area */}
      <div
        className="relative bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-600 flex items-start lg:items-center justify-center px-4 sm:px-6 pt-20 pb-12 lg:py-16"
        onMouseMove={handleMouseMove}
      >
        {/* Neon rising stars layer */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{ transform: `translate3d(${mouse.x * 12}px, ${mouse.y * 12}px, 0)`, transition: "transform 80ms linear" }}
        >
          {starSpecs.map(star => (
            <span
              key={star.id}
              className="neon-star star-rise"
              style={{
                top: `${star.top}%`,
                left: `${star.left}%`,
                width: `${star.size}px`,
                height: `${star.size}px`,
                animationDuration: `${star.duration}s`,
                animationDelay: `${star.delay}s`
              }}
            />
          ))}
        </div>

        <div className="relative w-full max-w-md flex flex-col items-center">
          {/* Title and subtitle */}
          <div className="text-center mb-6 lg:mb-8">
            <Link
              to="/"
              className="block mb-3 text-lg font-semibold text-white hover:text-blue-200 transition-colors"
            >
              PG Finder
            </Link>
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-2">{title}</h2>
            {subtitle && <p className="text-white/80 text-sm lg:text-base">{subtitle}</p>}
          </div>

          {/* Glass card with form */}
          <div
            className="w-full"
            style={{ transform: `translate3d(${mouse.x * 10}px, ${mouse.y * 10}px, 0)`, transition: "transform 60ms linear" }}
          >
            <div className="glass-card p-6 sm:p-8 rounded-2xl shadow-2xl w-full animate-float">
              <div className="space-y-4">{children}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
