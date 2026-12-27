export function AutoFbLogo({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Auto Fb Logo"
    >
      <defs>
        <linearGradient id="autofbRing" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#94A3B8" />
          <stop offset="50%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        <linearGradient id="autofbBg" x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <linearGradient id="autofbCoin" x1="38" y1="36" x2="54" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="32" r="30" fill="url(#autofbBg)" stroke="url(#autofbRing)" strokeWidth="2.5" />
      <path
        d="M32 10L48 16.5V30.5C48 41.2 41.1 49.8 32 53C22.9 49.8 16 41.2 16 30.5V16.5L32 10Z"
        fill="#0B245B"
        stroke="#38BDF8"
        strokeWidth="1.5"
      />
      <path
        d="M35.5 23.5H39V18.5H34.5C30.8 18.5 28.5 20.8 28.5 24.5V27.5H25V32.5H28.5V44.5H33.8V32.5H38L38.8 27.5H33.8V25C33.8 24 34.4 23.5 35.5 23.5Z"
        fill="#FFFFFF"
      />
      <path
        d="M37 22L44 16M44 16H39.5M44 16V20.5"
        stroke="#22C55E"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="45" cy="44" r="7.5" fill="url(#autofbCoin)" stroke="#FEF08A" strokeWidth="1.2" />
      <text
        x="45"
        y="47.2"
        textAnchor="middle"
        fill="#78350F"
        fontSize="9"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        $
      </text>
    </svg>
  );
}
