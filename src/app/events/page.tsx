import type { Metadata } from "next";
import EventsClient from "./EventsClient";
import { loadCampusEvents } from "@/lib/eventsLoader";

export const metadata: Metadata = {
  title: "Campus Events & Student Life | Universal College Patran",
  description:
    "Discover vibrant campus life at Universal College Patran: cultural festivals, sports tournaments, technical workshops, NSS/NCC camps, and community drives.",
  openGraph: {
    title: "Campus Events & Student Life | Universal College Patran",
    description:
      "Vibrant campus life, academic workshops, cultural celebrations, and athletic tournaments in Patran, Punjab.",
    images: [
      {
        url: "/assets/campus/people-courtyard.webp",
        width: 1200,
        height: 630,
        alt: "Campus Events & Student Life at Universal College Patran",
      },
    ],
  },
};

export default function EventsPage() {
  const events = loadCampusEvents();
  return <EventsClient events={events} />;
}
