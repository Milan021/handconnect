import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { formatDate, type Annonce } from "@/lib/data";

export function AnnonceCard({ annonce }: { annonce: Annonce }) {
  return (
    <Link
      href={`/emploi/${annonce.id}`}
      className="block bg-white border border-[#0B1526]/[0.08] rounded-2xl overflow-hidden shadow-[0_1px_2px_rgba(11,21,38,.04)] hover:border-[#2E6BF0]/25 hover:shadow-[0_16px_40px_-24px_rgba(11,21,38,.25)] hover:-translate-y-0.5 transition-all"
    >
      {/* Header */}
      <div className="px-5 pt-4 pb-3">
        <div className="flex gap-1.5 flex-wrap mb-2">
          <Badge variant="blue">{annonce.postType}</Badge>
          <Badge variant="cyan">{annonce.contractType}</Badge>
          {annonce.level && <Badge variant="gray">{annonce.level}</Badge>}
        </div>
        <h3 className="text-base font-bold leading-snug">{annonce.title}</h3>
        <p className="text-[13.5px] text-[#0B1526]/55 font-medium">
          {annonce.club} — {annonce.deptName} ({annonce.dept})
        </p>
      </div>

      {/* Description */}
      <div className="px-5 pb-3">
        <p className="text-[13px] text-[#0B1526]/50 leading-relaxed line-clamp-2">
          {annonce.description}
        </p>
      </div>

      {/* Footer */}
      <div className="px-5 py-2.5 bg-[#F6F8FB] border-t border-[#0B1526]/[0.06] flex justify-between items-center">
        <span className="text-[11.5px] text-[#0B1526]/40">
          📅 {formatDate(annonce.date)}
        </span>
        {annonce.contactEmail && (
          <span className="text-[12px] text-hc-blue font-semibold">
            ✉ Postuler →
          </span>
        )}
      </div>
    </Link>
  );
}
