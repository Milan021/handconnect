export function LogoMark({
  size = 40,
  color = "#0B1526",
}: {
  size?: number;
  color?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden>
      {/* anneau */}
      <circle cx="21.5" cy="24" r="16.5" stroke={color} strokeWidth="3" />
      {/* silhouette du tireur (pleine) */}
      <path d="M25 15.5 C27.5 18 26.5 22.5 22.5 25.5" stroke={color} strokeWidth="7" strokeLinecap="round" />
      <path d="M25 16.5 L33 8.5" stroke={color} strokeWidth="3.6" strokeLinecap="round" />
      <path d="M24 17.5 L13.5 15" stroke={color} strokeWidth="3.4" strokeLinecap="round" />
      <path d="M22.5 25.5 L11 32.5" stroke={color} strokeWidth="4.6" strokeLinecap="round" />
      <path d="M22.5 25.5 L29 28.5 L26.5 37.5" stroke={color} strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="26.5" cy="10.5" r="3.9" fill={color} />
      {/* la balle à couture */}
      <circle cx="38" cy="16" r="7" fill="#EA580C" />
      <path d="M32.5 13 Q38 17.5 43.5 13" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function LogoFull({
  size = 32,
  tone = "light",
}: {
  size?: number;
  /** "light" = silhouette blanche (fond sombre) · "dark" = silhouette navy (fond clair) */
  tone?: "light" | "dark";
}) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark size={size} color={tone === "light" ? "#fff" : "#0B1526"} />
      <span
        className="font-display leading-none tracking-[0.03em]"
        style={{
          fontSize: size * 0.58,
          color: tone === "light" ? "#fff" : "#0B1526",
        }}
      >
        HANDBALLCONNECT
      </span>
    </span>
  );
}
