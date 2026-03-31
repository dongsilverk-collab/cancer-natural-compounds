import { MEDICAL_DISCLAIMER } from "@/lib/constants";
import { AlertTriangle } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-gray-50 mt-auto">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-lg mb-4">
          <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-amber-800">{MEDICAL_DISCLAIMER}</p>
        </div>
        <p className="text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} NatureCure. 교육 및 연구 목적 전용.
        </p>
      </div>
    </footer>
  );
}
