import { useMemo } from "react";

export default function FloatingHearts() {
  const hearts = useMemo(
    () =>
      Array.from({ length: 16 }, (_, index) => ({
        id: index,
        left: `${(index * 17 + 7) % 96}%`,
        delay: `${(index * 0.83) % 8}s`,
        duration: `${9 + (index % 6)}s`,
        size: `${10 + (index % 4) * 4}px`,
      })),
    []
  );

  return (
    <div className="floating-hearts" aria-hidden="true">
      {hearts.map((heart) => (
        <span
          key={heart.id}
          style={{
            left: heart.left,
            animationDelay: heart.delay,
            animationDuration: heart.duration,
            fontSize: heart.size,
          }}
        >
          ♡
        </span>
      ))}
    </div>
  );
}
