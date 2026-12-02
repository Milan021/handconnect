type BadgeVariant = "blue" | "cyan" | "orange" | "gray" | "green";

const variants: Record<BadgeVariant, string> = {
  blue: "bg-[#2E6BF0]/[0.08] text-[#2E6BF0] border-[#2E6BF0]/20",
  cyan: "bg-[#0E7490]/[0.08] text-[#0E7490] border-[#0E7490]/20",
  orange: "bg-[#EA580C]/[0.08] text-[#EA580C] border-[#EA580C]/20",
  gray: "bg-[#0B1526]/[0.04] text-[#0B1526]/50 border-[#0B1526]/10",
  green: "bg-[#059669]/[0.08] text-[#059669] border-[#059669]/20",
};

export function Badge({
  children,
  variant = "blue",
}: {
  children: React.ReactNode;
  variant?: BadgeVariant;
}) {
  return (
    <span
      className={`inline-block px-2.5 py-0.5 rounded-full text-[10.5px] font-bold tracking-wide uppercase border ${variants[variant]}`}
    >
      {children}
    </span>
  );
}
