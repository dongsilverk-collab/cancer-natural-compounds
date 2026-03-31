"use client";

import { useState } from "react";
import { MEDICAL_DISCLAIMER } from "@/lib/constants";
import { AlertTriangle, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface MedicalDisclaimerProps {
  variant: "banner" | "prominent";
}

export function MedicalDisclaimer({ variant }: MedicalDisclaimerProps) {
  const [dismissed, setDismissed] = useState(false);

  if (variant === "banner" && dismissed) return null;

  if (variant === "banner") {
    return (
      <div className="bg-amber-50 border-b border-amber-200 px-4 py-2">
        <div className="container mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-600 flex-shrink-0" />
            <p className="text-xs text-amber-800">{MEDICAL_DISCLAIMER}</p>
          </div>
          <button
            onClick={() => setDismissed(true)}
            className="text-amber-600 hover:text-amber-800 flex-shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "border-2 border-red-300 bg-red-50 rounded-lg p-6",
        "flex items-start gap-4"
      )}
    >
      <AlertTriangle className="h-6 w-6 text-red-600 flex-shrink-0 mt-0.5" />
      <div>
        <h3 className="font-semibold text-red-800 mb-1">의료 면책사항</h3>
        <p className="text-sm text-red-700">{MEDICAL_DISCLAIMER}</p>
      </div>
    </div>
  );
}
