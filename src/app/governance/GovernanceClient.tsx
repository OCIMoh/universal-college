"use client";

import { useState } from "react";
import Header from "@/components/navigation/Header";
import Footer from "@/components/home/Footer";
import SubpageHero from "@/components/common/SubpageHero";
import CampusTourOverlay from "@/components/home/CampusTourOverlay";
import GovernanceModal from "@/components/GovernanceModal";
import AdmissionCtaBanner from "@/components/home/AdmissionCtaBanner";
import GoverningBodySection from "@/components/governance/GoverningBodySection";
import StatutoryCommitteesDirectory from "@/components/governance/StatutoryCommitteesDirectory";
import GrievanceRedressalPortal from "@/components/governance/GrievanceRedressalPortal";
import IqacQualityFramework from "@/components/governance/IqacQualityFramework";
import MandatoryDisclosuresVault from "@/components/governance/MandatoryDisclosuresVault";
import type { GovernanceSection } from "@/data/governance";

export default function GovernanceClient() {
  const [selectedGovernance, setSelectedGovernance] = useState<GovernanceSection | null>(null);
  const [isTourOpen, setIsTourOpen] = useState(false);
  const [grievanceTargetCommitteeId, setGrievanceTargetCommitteeId] = useState<string>("grievance-redressal");

  return (
    <main className="relative w-full bg-[#f9f9f7] text-[#1a1a1a]">
      {/* Floating Header */}
      <Header
        onOpenTour={() => setIsTourOpen(true)}
        isTourOpen={isTourOpen}
      />

      {/* Subpage Hero with Authentic Campus Architecture Corridor */}
      <SubpageHero
        title="IQAC & Governance"
        subtitle="Board of Governors, statutory committees, grievance redressal, NAAC quality criteria, and mandatory public disclosures for Universal College Patran."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "IQAC" },
        ]}
        backgroundImage="/assets/campus/corridor.jpg"
      />

      {/* 1. Apex Board of Governors & Institutional Organogram */}
      <GoverningBodySection />

      {/* 2. 9 Statutory & Student Support Committees with Full Verbatim Rosters */}
      <StatutoryCommitteesDirectory
        onSelectCommitteeForGrievance={(id) => setGrievanceTargetCommitteeId(id)}
      />

      {/* 3. Formal Online Grievance Redressal & Student Feedback Desk */}
      <GrievanceRedressalPortal
        initialCommitteeId={grievanceTargetCommitteeId}
      />

      {/* 4. Internal Quality Assurance Cell (IQAC) & 7 NAAC Quality Criteria */}
      <IqacQualityFramework />

      {/* 5. Mandatory Public Disclosures, Regulatory Approvals & RTI Roster */}
      <MandatoryDisclosuresVault />

      {/* 6. Admission CTA Banner */}
      <AdmissionCtaBanner />

      {/* 7. Institutional Footer */}
      <Footer
        onSelectGovernance={(sec: GovernanceSection) => setSelectedGovernance(sec)}
        onNavigateToTour={() => setIsTourOpen(true)}
      />

      {/* 360° Virtual Campus Tour Overlay */}
      <CampusTourOverlay
        isOpen={isTourOpen}
        onClose={() => setIsTourOpen(false)}
      />

      {/* Regulatory Governance Policy Modal */}
      <GovernanceModal
        data={selectedGovernance}
        onClose={() => setSelectedGovernance(null)}
      />
    </main>
  );
}
