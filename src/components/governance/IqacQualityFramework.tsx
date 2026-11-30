"use client";

import { useState } from "react";
import Link from "next/link";
import { NAAC_CRITERIA, IQAC_MEETINGS } from "@/data/governanceData";
import { FileText, ExternalLink } from "@/components/common/Icons";

export default function IqacQualityFramework() {
  const [selectedYear, setSelectedYear] = useState<string>("IQAC 2023");
  const activeGroup = IQAC_MEETINGS.find((g) => g.year === selectedYear) || IQAC_MEETINGS[0];
  return (
    <section id="iqac" className="relative w-full py-20 px-6 md:px-12 bg-white text-[#1a1a1a] border-b border-black/10 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        {/* ================= SECTION HEADER ================= */}
        <div className="pb-10 border-b border-black/10">
          <div className="max-w-4xl space-y-5">
            <h2 className="text-editorial text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-neutral-950 leading-[1.06]">
              IQAC &amp; Quality Criteria.
            </h2>
            <p className="text-base sm:text-lg text-neutral-600 font-light leading-relaxed max-w-4xl">
              In pursuance of its Action Plan for performance evaluation, assessment and accreditation and quality up-gradation of institutions of higher education, the National Assessment and Accreditation Council (NAAC), Bangalore suggested that every accredited institution should establish an Internal Quality Assurance Cell (IQAC) as a quality sustenance measure. Since quality enhancement is a continuous process, the IQAC will become a part of the institution&rsquo;s system and work towards realisation of the goals of quality enhancement and sustenance. The prime task of the IQAC is to develop a system for conscious, consistent and catalytic improvement in the overall performance of institutions. For this, during the post-accreditation period, it will channelize all efforts and measures of the Institution towards promoting its holistic academic excellence. The Universal College have established the IQAC cell in keeping up with NAAC guidelines, for continuous improvements in different domains.
            </p>
            <div className="pt-1">
              <Link
                href="/docs/iqac/about-iqac.pdf"
                target="_blank"
                rel="noopener noreferrer"
                prefetch={false}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-black/15 bg-[#f9f9f7] hover:bg-neutral-950 hover:text-white hover:border-neutral-950 text-neutral-800 font-mono text-xs transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>About IQAC (PDF)</span>
                <ExternalLink className="w-3 h-3 opacity-60" />
              </Link>
            </div>
          </div>
        </div>

        {/* ================= 7 NAAC CRITERIA ARCHITECTURAL LEDGER ================= */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-black/10 pb-4">
            <h3 className="text-xl sm:text-2xl font-bold font-serif text-neutral-950 tracking-tight flex items-center gap-3">
              <span>The Seven Institutional Quality Criteria</span>
            </h3>
            <span className="text-xs font-mono text-neutral-500 tracking-wider">
              NAAC / UGC Quality Benchmarks
            </span>
          </div>

          <div className="divide-y divide-black/10 border-y border-black/10">
            {NAAC_CRITERIA.map((criterion) => (
              <div
                key={criterion.number}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-start hover:bg-white/80 transition-colors duration-200"
              >
                <div className="md:col-span-1 text-2xl font-mono font-bold text-neutral-300">
                  {criterion.number}
                </div>

                <div className="md:col-span-4 space-y-1">
                  <h4 className="font-serif font-bold text-lg text-neutral-950">
                    {criterion.title}
                  </h4>
                  <p className="text-xs font-mono text-emerald-800">
                    {criterion.tagline}
                  </p>
                </div>

                <div className="md:col-span-7 text-xs sm:text-sm text-neutral-600 leading-relaxed font-light">
                  {criterion.institutionalPractice}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================= MEETINGS OF IQAC (2018–2024) ================= */}
        <div className="space-y-6 pt-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-black/10 pb-4">
            <h3 className="text-xl sm:text-2xl font-bold font-serif text-neutral-950 tracking-tight">
              Meetings of IQAC
            </h3>
            <Link
              href="/docs/iqac/all-meetings.pdf"
              target="_blank"
              rel="noopener noreferrer"
              prefetch={false}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-black/15 bg-[#f9f9f7] hover:bg-neutral-950 hover:text-white hover:border-neutral-950 text-neutral-800 font-mono text-xs transition-colors w-fit"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>All Meetings Combined (PDF &bull; 32 MB)</span>
              <ExternalLink className="w-3 h-3 opacity-60" />
            </Link>
          </div>

          <div className="rounded-2xl border border-black/10 bg-[#f9f9f7] p-6 md:p-8 space-y-6">
            {/* Year Selector Pills */}
            <div className="flex flex-wrap items-center gap-2 border-b border-black/10 pb-4">
              {IQAC_MEETINGS.map((group) => {
                const isActive = group.year === activeGroup.year;
                return (
                  <button
                    key={group.year}
                    type="button"
                    onClick={() => setSelectedYear(group.year)}
                    className={`px-3.5 py-1.5 rounded-lg font-mono text-xs transition-all cursor-pointer ${isActive
                        ? "bg-neutral-950 text-white font-semibold shadow-sm"
                        : "bg-white text-neutral-600 border border-black/10 hover:text-neutral-950 hover:border-black/25"
                      }`}
                  >
                    {group.year}
                  </button>
                );
              })}
            </div>

            {/* Selected Year Meetings List */}
            {activeGroup.meetings.length > 0 ? (
              <div className="divide-y divide-black/10">
                {activeGroup.meetings.map((m) => (
                  <Link
                    key={m.pdfUrl}
                    href={m.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    prefetch={false}
                    className="group py-3.5 flex items-center justify-between gap-4 text-xs sm:text-sm font-mono text-neutral-700 hover:text-emerald-800 transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <FileText className="w-4 h-4 text-emerald-700 shrink-0" />
                      <span className="font-semibold text-neutral-900 group-hover:text-emerald-800">
                        {m.label}
                      </span>
                      <span className="text-neutral-400">&ndash;</span>
                      <span>{m.date}</span>
                    </span>
                    <span className="flex items-center gap-1.5 text-[11px] text-neutral-500 group-hover:text-emerald-800 shrink-0">
                      <span>View PDF</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="py-4 text-xs sm:text-sm font-mono text-neutral-400 italic">
                {activeGroup.note || "Will be updated soon."}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
