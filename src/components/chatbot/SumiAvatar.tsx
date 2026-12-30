/** Sumi: an original ink-drop assistant. Set thinking while a reply loads. */
export function SumiAvatar({ thinking = false, size = 40 }: { thinking?: boolean; size?: number }) {
  return (
    <svg className="sumi-avatar" width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={thinking ? "Sumi is thinking" : "Sumi"}>
      {/* ink-drop body with a swept tuft */}
      <path d="M52 6C55 18 70 24 80 38C94 60 84 92 50 93C16 93 6 62 19 40C27 27 44 24 40 10C45 11 50 8 52 6Z" fill="#0a0a0a" stroke="#f7f5f0" strokeWidth="4" strokeLinejoin="round" />
      <ellipse cx="50" cy="62" rx="28" ry="22" fill="#f7f5f0" />
      {thinking ? (
        <path d="M31 58H44M56 58H69" stroke="#0a0a0a" strokeWidth="5" strokeLinecap="round" />
      ) : (
        <>
          <ellipse cx="38" cy="58" rx="5" ry="8" fill="#0a0a0a" />
          <ellipse cx="62" cy="58" rx="5" ry="8" fill="#0a0a0a" />
          <circle cx="40" cy="55" r="2" fill="#fff" />
          <circle cx="64" cy="55" r="2" fill="#fff" />
        </>
      )}
      <path d={thinking ? "M45 74H55" : "M43 72Q50 79 57 72"} fill="none" stroke="#0a0a0a" strokeWidth="3.5" strokeLinecap="round" />
      {/* red headband */}
      <path d="M22 40Q50 30 78 40" fill="none" stroke="#e5322d" strokeWidth="7" strokeLinecap="round" />
      {thinking && (
        <g fill="#e5322d">
          {[78, 87, 96].map((x, i) => (
            <circle key={x} cx={x - 2} cy={18 - i * 5} r={3 + i}>
              <animate attributeName="opacity" values="0.2;1;0.2" dur="1.2s" begin={`${i * 0.2}s`} repeatCount="indefinite" />
            </circle>
          ))}
        </g>
      )}
    </svg>
  );
}
