/** The app's seal: a gold star on a forest-green bauble. */
export function Emblem({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden>
      <defs>
        <radialGradient id="emblem-gold" cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#f8efd2" />
          <stop offset="1" stopColor="#c9a227" />
        </radialGradient>
      </defs>
      <rect x="27" y="1" width="10" height="7" rx="2" fill="#c9a227" />
      <circle cx="32" cy="35" r="27" fill="#ae261f" />
      <circle cx="32" cy="35" r="27" fill="none" stroke="url(#emblem-gold)" strokeWidth="3" />
      <path
        d="M32 17l4.6 10.8 11.7 1-8.9 7.7 2.7 11.4L32 41.8l-10.1 6.1 2.7-11.4-8.9-7.7 11.7-1z"
        fill="url(#emblem-gold)"
      />
    </svg>
  );
}
