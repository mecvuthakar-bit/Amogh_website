export function HeartIcon({ filled = false }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21.2l7.8-7.7a5.5 5.5 0 0 0 1-8.9Z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

export function MusicIcon({ playing }) {
  return playing ? <span aria-hidden="true">Ⅱ</span> : <span aria-hidden="true">♪</span>;
}

export function ArrowIcon() {
  return <span aria-hidden="true">↓</span>;
}
