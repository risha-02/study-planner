function AuthIllustration() {
  return (
    <svg
      viewBox="0 0 560 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="auth-illustration-art"
      role="img"
      aria-label="Illustration of a study desk with a book, calendar and checklist"
    >
      {/* ground shadow */}
      <ellipse cx="280" cy="392" rx="210" ry="14" fill="#0F172A" opacity="0.06" />

      {/* desk */}
      <rect x="40" y="300" width="480" height="20" rx="10" fill="#E2E8F0" />
      <rect x="60" y="320" width="16" height="60" rx="6" fill="#CBD5E1" />
      <rect x="484" y="320" width="16" height="60" rx="6" fill="#CBD5E1" />

      {/* potted plant, left */}
      <g>
        <path d="M92 300 C82 260 100 234 118 300 Z" fill="#34D399" />
        <path d="M100 300 C96 268 116 246 122 300 Z" fill="#10B981" />
        <path d="M108 300 C112 262 132 248 128 300 Z" fill="#059669" />
        <rect x="86" y="298" width="46" height="34" rx="8" fill="#1E293B" />
        <rect x="86" y="298" width="46" height="10" rx="5" fill="#334155" />
      </g>

      {/* coffee mug, right */}
      <g>
        <path d="M448 268 C446 292 452 306 470 306 C488 306 494 292 492 268 Z" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
        <path d="M492 274 C504 274 504 296 492 296" stroke="#E2E8F0" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M453 268 H487" stroke="#10B981" strokeWidth="6" strokeLinecap="round" />
        <path d="M462 250 C458 256 466 260 462 266" stroke="#CBD5E1" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M476 250 C472 256 480 260 476 266" stroke="#CBD5E1" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>

      {/* open book, center */}
      <g>
        <path d="M150 288 L278 268 L278 156 C278 156 220 148 150 168 Z" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
        <path d="M406 288 L278 268 L278 156 C278 156 336 148 406 168 Z" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="2" />
        <path d="M170 190 L254 178" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
        <path d="M170 208 L254 198" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
        <path d="M170 226 L240 218" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
        <path d="M302 178 L386 190" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
        <path d="M302 198 L386 208" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
        <path d="M316 218 L386 226" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
        <path d="M278 156 C278 156 278 268 278 268" stroke="#E2E8F0" strokeWidth="2" />
      </g>

      {/* pencil across the book */}
      <g transform="rotate(-24 246 246)">
        <rect x="196" y="240" width="100" height="14" rx="3" fill="#10B981" />
        <rect x="196" y="240" width="18" height="14" fill="#F8FAFC" />
        <path d="M178 247 L196 240 L196 254 Z" fill="#334155" />
      </g>

      {/* calendar card, top right */}
      <g transform="translate(346 40)">
        <rect x="0" y="0" width="140" height="128" rx="16" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
        <rect x="0" y="0" width="140" height="34" rx="16" fill="#10B981" />
        <rect x="0" y="18" width="140" height="16" fill="#10B981" />
        <rect x="20" y="-8" width="8" height="24" rx="4" fill="#059669" />
        <rect x="112" y="-8" width="8" height="24" rx="4" fill="#059669" />
        {[0, 1, 2, 3].map((row) =>
          [0, 1, 2, 3, 4].map((col) => (
            <circle
              key={`${row}-${col}`}
              cx={18 + col * 26}
              cy={56 + row * 20}
              r="4"
              fill={row === 1 && col === 2 ? "#10B981" : "#E2E8F0"}
            />
          ))
        )}
      </g>

      {/* checklist card, top left, mirrors the calendar card */}
      <g transform="translate(24 54)">
        <rect x="0" y="0" width="150" height="110" rx="16" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
        <rect x="18" y="18" width="114" height="10" rx="5" fill="#1E293B" opacity="0.85" />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(18 ${42 + i * 22})`}>
            <rect width="18" height="18" rx="5" fill={i < 2 ? "#ECFDF5" : "#F1F5F9"} stroke={i < 2 ? "#10B981" : "#CBD5E1"} strokeWidth="2" />
            {i < 2 && (
              <path d="M4 9 L8 13 L14 5" stroke="#10B981" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            )}
            <rect x="28" y="4" width="86" height="10" rx="5" fill="#E2E8F0" />
          </g>
        ))}
      </g>

      {/* floating sparkles */}
      <g fill="#34D399">
        <circle cx="330" cy="60" r="4" opacity="0.8" />
        <circle cx="440" cy="200" r="5" opacity="0.6" />
        <circle cx="150" cy="120" r="4" opacity="0.7" />
      </g>
      <g stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" opacity="0.7">
        <path d="M300 32 v14 M293 39 h14" />
        <path d="M470 232 v12 M464 238 h12" />
      </g>
    </svg>
  );
}

export default AuthIllustration;
