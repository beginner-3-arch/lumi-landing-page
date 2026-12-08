// Lumi mascot: a warm golden orb with two expressive dark eyes.
export function Mascot({ size = 28, mood = "awake", className = "" }) {
  const cxLeft = mood === "look" ? 16.2 : 15;
  const cxRight = mood === "look" ? 26.2 : 25;
  const cy = mood === "look" ? 18 : 19;
  const eyes =
    mood === "sleepy" ? (
      <g stroke="#15110d" strokeWidth="2.2" strokeLinecap="round" fill="none">
        <path d="M12.5 19.5q2.5 2.2 5 0" />
        <path d="M22.5 19.5q2.5 2.2 5 0" />
      </g>
    ) : (
      <g>
        <ellipse cx={cxLeft} cy={cy} rx="2.1" ry="3.2" fill="#15110d" />
        <ellipse cx={cxRight} cy={cy} rx="2.1" ry="3.2" fill="#15110d" />
      </g>
    );
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className={className}>
      <circle cx="20" cy="20" r="16" fill="#f5be4f" />
      <path d="M11 11.5c2.6-2.4 5.6-3.4 9-3.4" stroke="#fff" strokeOpacity=".45" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      {eyes}
      {mood === "alert" && (
        <g stroke="#15110d" strokeWidth="1.6" strokeLinecap="round">
          <path d="M34 6l2.5-2.5M36 11h3M31.5 3.5l.8-3" />
        </g>
      )}
    </svg>
  );
}

export function Logo({ size = 28, text = "text-2xl" }) {
  return (
    <>
      <Mascot size={size} />
      <span className={`font-display ${text} leading-none`}>Lumi</span>
    </>
  );
}

export function Arrow({ className = "size-4" }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

export function Check({ className = "size-2.5" }) {
  return (
    <svg viewBox="0 0 12 12" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2.5 6.2l2.3 2.3L9.5 3.8" />
    </svg>
  );
}
