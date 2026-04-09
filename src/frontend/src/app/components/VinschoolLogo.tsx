// Vinschool Logo SVG component - recreated to match the official Vinschool branding
export function VinschoolLogo({ size = 40, showText = true }: { size?: number; showText?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Shield/book shape background */}
        <rect x="5" y="5" width="90" height="90" rx="12" fill="#1a237e" />
        {/* V letter */}
        <path d="M30 25 L50 72 L70 25" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {/* Underline accent */}
        <path d="M28 80 L72 80" stroke="#ffc107" strokeWidth="4" strokeLinecap="round" />
      </svg>
      {showText && (
        <div className="flex flex-col leading-none">
          <span className="text-white tracking-widest" style={{ fontSize: "13px", fontWeight: 700 }}>VINSCHOOL</span>
          <span className="text-blue-300 tracking-wider" style={{ fontSize: "8px", fontWeight: 500 }}>LEARNING MANAGEMENT</span>
        </div>
      )}
    </div>
  );
}

// Small Vinschool "V" icon for favicon-like usage
export function VinschoolIcon({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="5" y="5" width="90" height="90" rx="12" fill="#1a237e" />
      <path d="M30 25 L50 72 L70 25" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M28 80 L72 80" stroke="#ffc107" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
