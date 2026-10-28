import type { Metadata } from "next";
import FacultyClient from "./FacultyClient";

export const metadata: Metadata = {
  title: "Faculty & Staff Directory (55-Member Roster)",
  description:
    "Meet the 55 distinguished educators, technical instructors, and administrative leaders across 8 academic wings at Universal College Patran, Punjab.",
  openGraph: {
    title: "Faculty & Staff Directory | Universal College Patran",
    description:
      "Profiles, qualifications, and department rosters for 55 faculty and staff members at Universal College Patran.",
  },
};

export default function FacultyPage() {
  return <FacultyClient />;
}
