"use client";

import { MANDATORY_DISCLOSURES } from "@/data/governanceData";
import {
  CheckCircle2,
} from "@/components/common/Icons";

export default function MandatoryDisclosuresVault() {
  return (
    <section id="disclosures" className="relative w-full py-16 px-6 md:px-12 bg-[#f9f9f7] text-[#1a1a1a] border-b border-black/10 overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* ================= REGULATORY ACCREDITATION RECORDS LEDGER ================= */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-black/10 pb-4">
            <h3 className="text-xl sm:text-2xl font-bold font-serif text-neutral-900 tracking-tight flex items-center gap-3">
              <span>Regulatory Affiliations &amp; Statutory Approvals</span>
            </h3>
            <span className="text-xs font-mono text-neutral-500 tracking-wider">
              Official Records
            </span>
          </div>

          <div className="divide-y divide-black/10 border-y border-black/10">
            {MANDATORY_DISCLOSURES.map((rec, idx) => (
              <div
                key={idx}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-start hover:bg-neutral-50/80 transition-colors duration-200"
              >
                <div className="md:col-span-1 text-xs font-mono text-neutral-400">
                  #{String(idx + 1).padStart(2, "0")}
                </div>

                <div className="md:col-span-4 space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-800 font-semibold block">
                    {rec.category}
                  </span>
                  <h4 className="font-serif font-bold text-lg text-neutral-900">
                    {rec.title}
                  </h4>
                  <p className="text-xs font-mono text-neutral-500">
                    Ref: {rec.referenceNo}
                  </p>
                  <p className="text-xs text-neutral-400 font-mono pt-1">
                    Authority: {rec.issuingBody}
                  </p>
                </div>

                <div className="md:col-span-7 space-y-1.5 text-xs text-neutral-600 font-light">
                  {rec.highlights.map((h, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="text-[11px] leading-relaxed">{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
