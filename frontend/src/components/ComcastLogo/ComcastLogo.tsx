interface ComcastLogoProps {
  size?: number
  className?: string
}

/** Simplified Xfinity mark using the purple brand scale. */
export function ComcastLogo({ size = 28, className }: ComcastLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="16" cy="18" r="3" fill="#1A1A1A" />
      <path d="M16 15C12 11 8 10 6 12" stroke="#A888D8" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M16 15C13 9 10 7 7 8" stroke="#7840E0" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M16 15C14 8 12 5 9 5" stroke="#6838C0" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M16 15C16 8 16 4 14 3" stroke="#6838C0" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M16 15C18 8 20 4 22 3" stroke="#7840E0" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M16 15C19 9 22 7 25 8" stroke="#A888D8" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}
