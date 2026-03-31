import { EvidenceLevel } from "@/lib/types";
import { EVIDENCE_GRADES } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface EvidenceBadgeProps {
  level: EvidenceLevel;
  className?: string;
}

export function EvidenceBadge({ level, className }: EvidenceBadgeProps) {
  const grade = EVIDENCE_GRADES[level];
  return (
    <Badge
      variant="secondary"
      className={cn(grade.bgColor, grade.color, "font-medium", className)}
    >
      {grade.label}
    </Badge>
  );
}
