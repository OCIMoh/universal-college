"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Header from "@/components/navigation/Header";
import Footer from "@/components/home/Footer";
import SubpageHero from "@/components/common/SubpageHero";
import GovernanceModal from "@/components/GovernanceModal";
import AdmissionCtaBanner from "@/components/home/AdmissionCtaBanner";
import AlbumGalleryModal from "@/components/events/AlbumGalleryModal";
import { CampusEvent, EventCategory, CALENDAR_SECTIONS } from "@/data/events.config";
import type { GovernanceSection } from "@/data/governance";

type ActiveTab = "gallery" | "calendar";

interface CategoryFilterOption {
  key: "all" | EventCategory;
  label: string;
}

const CATEGORIES: CategoryFilterOption[] = [
  { key: "all", label: "All" },
  { key: "cultural", label: "Festivals & Cultural" },
  { key: "sports", label: "Sports & Tournaments" },
  { key: "academic", label: "Academic & Career" },
  { key: "community", label: "Social & Community" },
];

interface EventsClientProps {
  events: CampusEvent[];
}

export default function EventsClient({ events }: EventsClientProps) {
  const [activeTab, setActiveTab] = useState<ActiveTab>("gallery");
  const [selectedGovernance, setSelectedGovernance] = useState<GovernanceSection | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<"all" | EventCategory>("all");
  const [selectedYear, setSelectedYear] = useState<"all" | "2026" | "2025">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeAlbum, setActiveAlbum] = useState<CampusEvent | null>(null);

  // Gallery: All events with live photos
  const allGalleryAlbums = useMemo(() => {
    return events.filter((e) => e.hasPhotos);
  }, [events]);

  // Calendar: All events flagged as official calendar milestones
  const allCalendarEvents = useMemo(() => {
    return events.filter((e) => e.isOfficialCalendar);
  }, [events]);

  // Compute counts for category filters (from gallery albums)
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: allGalleryAlbums.length,
      cultural: 0,
      sports: 0,
      academic: 0,
      community: 0,
    };
    for (const a of allGalleryAlbums) {
      if (counts[a.category] !== undefined) {
        counts[a.category]++;
      }
    }
    return counts;
  }, [allGalleryAlbums]);

  // Compute counts for year filters
  const yearCounts = useMemo(() => {
    let y2026 = 0;
    let y2025 = 0;
    for (const a of allGalleryAlbums) {
      if (a.isoDate.startsWith("2026")) y2026++;
      else y2025++;
    }
    return { all: allGalleryAlbums.length, "2026": y2026, "2025": y2025 };
  }, [allGalleryAlbums]);

  // Filter gallery albums by category, year, and search query (guaranteed latest-first)
  const filteredAlbums = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return allGalleryAlbums
      .filter((album) => {
        const matchesCategory = selectedCategory === "all" || album.category === selectedCategory;
        const matchesYear =
          selectedYear === "all" ||
          (selectedYear === "2026" ? album.isoDate.startsWith("2026") : album.isoDate.startsWith("2025"));
        const matchesSearch =
          !q ||
          album.title.toLowerCase().includes(q) ||
          album.displayDate.toLowerCase().includes(q) ||
          (album.folder && album.folder.toLowerCase().includes(q));
        return matchesCategory && matchesYear && matchesSearch;
      })
      .sort((a, b) => b.isoDate.localeCompare(a.isoDate));
  }, [allGalleryAlbums, selectedCategory, selectedYear, searchQuery]);

  // Filter calendar events by search query
  const filteredCalendarEvents = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return allCalendarEvents;
    return allCalendarEvents.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.displayDate.toLowerCase().includes(q) ||
        item.section.toLowerCase().includes(q)
    );
  }, [allCalendarEvents, searchQuery]);

  // Group filtered calendar events by section
  const calendarGrouped = useMemo(() => {
    const groups: { section: string; events: CampusEvent[] }[] = [];
    for (const sec of CALENDAR_SECTIONS) {
      const eventsInSec = filteredCalendarEvents.filter((e) => e.section === sec);
      if (eventsInSec.length > 0) {
        groups.push({ section: sec, events: eventsInSec });
      }
    }
    return groups;
  }, [filteredCalendarEvents]);

  return (
    <main className="relative w-full bg-[#f9f9f7] text-[#1a1a1a]">
      {/* Chameleon Navigation Header */}
      <Header />

      {/* Subpage Hero */}
      <SubpageHero
        kicker="Campus Archives • Official 2025–26 Directory"
        title="Events & Campus Life"
        subtitle="Explore our live photo collections and the complete 2025–26 annual event schedule celebrating academic discovery, athletic championships, and Punjabi cultural heritage."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Events & Campus Life" },
        ]}
        backgroundImage="/assets/campus/people-courtyard.webp"
        imageLocationTag="Central Campus Gathering Grounds • Universal College Patran"
      />

      {/* Main Events Section */}
      <section className="relative w-full py-12 md:py-20 px-6 md:px-12 max-w-7xl mx-auto">
        {/* Sleek Primary Tab Switcher */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 bg-neutral-200/80 rounded-2xl border border-black/10 backdrop-blur-md shadow-inner">
            <button
              onClick={() => {
                setActiveTab("gallery");
                setSearchQuery("");
              }}
              className={`flex items-center gap-2.5 px-6 py-3 rounded-xl font-mono text-xs md:text-sm font-medium transition-all duration-300 ${
                activeTab === "gallery"
                  ? "bg-white text-neutral-900 shadow-md border border-black/5"
                  : "text-neutral-600 hover:text-neutral-900"
              }`}
            >
              <span>📸</span>
              <span>Campus Gallery</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-100 text-emerald-800 font-semibold">
                {allGalleryAlbums.length}
              </span>
            </button>

            <button
              onClick={() => {
                setActiveTab("calendar");
                setSearchQuery("");
              }}
              className={`flex items-center gap-2.5 px-6 py-3 rounded-xl font-mono text-xs md:text-sm font-medium transition-all duration-300 ${
                activeTab === "calendar"
                  ? "bg-white text-neutral-900 shadow-md border border-black/5"
                  : "text-neutral-600 hover:text-neutral-900"
              }`}
            >
              <span>🗓️</span>
              <span>2025–26 Annual Calendar</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-neutral-800 text-white font-semibold">
                {allCalendarEvents.length}
              </span>
            </button>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* TAB 1: CAMPUS GALLERY */}
        {/* ========================================================================= */}
        {activeTab === "gallery" && (
          <div className="animate-in fade-in duration-300">
            {/* Gallery Control Bar: Year Filter + Category Filters + Live Search */}
            <div className="flex flex-col gap-5 pb-8 mb-8 border-b border-black/10">
              {/* Top Row: Year Switcher + Quick Search */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                {/* Year Filter Pill */}
                <div className="inline-flex p-1 bg-neutral-200/70 rounded-full border border-black/10 w-fit">
                  <button
                    onClick={() => setSelectedYear("all")}
                    className={`px-3 py-1 rounded-full font-mono text-xs transition-colors ${
                      selectedYear === "all"
                        ? "bg-white text-neutral-900 shadow-sm font-semibold"
                        : "text-neutral-600 hover:text-black"
                    }`}
                  >
                    All Years ({yearCounts.all})
                  </button>
                  <button
                    onClick={() => setSelectedYear("2026")}
                    className={`px-3 py-1 rounded-full font-mono text-xs transition-colors flex items-center gap-1.5 ${
                      selectedYear === "2026"
                        ? "bg-white text-neutral-900 shadow-sm font-semibold"
                        : "text-neutral-600 hover:text-black"
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                    <span>2026 Recent ({yearCounts["2026"]})</span>
                  </button>
                  <button
                    onClick={() => setSelectedYear("2025")}
                    className={`px-3 py-1 rounded-full font-mono text-xs transition-colors ${
                      selectedYear === "2025"
                        ? "bg-white text-neutral-900 shadow-sm font-semibold"
                        : "text-neutral-600 hover:text-black"
                    }`}
                  >
                    2025 Archive ({yearCounts["2025"]})
                  </button>
                </div>

                {/* Quick Search */}
                <div className="w-full sm:w-72">
                  <label htmlFor="search-gallery" className="sr-only">
                    Search event albums
                  </label>
                  <div className="relative">
                    <input
                      id="search-gallery"
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search albums by name or date..."
                      className="w-full px-4 py-2 bg-white border border-black/15 rounded-xl text-xs font-mono placeholder:text-neutral-400 focus:outline-none focus:border-black transition-colors"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery("")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-neutral-400 hover:text-black"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Category Filter Pills */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none flex-wrap">
                {CATEGORIES.map((cat) => {
                  const isSelected = selectedCategory === cat.key;
                  const count = categoryCounts[cat.key];
                  return (
                    <button
                      key={cat.key}
                      onClick={() => setSelectedCategory(cat.key)}
                      className={`px-3.5 py-1.5 rounded-full font-mono text-xs whitespace-nowrap transition-all duration-200 flex items-center gap-1.5 border ${
                        isSelected
                          ? "bg-neutral-900 text-white border-neutral-900 shadow-sm"
                          : "bg-white text-neutral-600 border-black/10 hover:border-black/30 hover:text-black"
                      }`}
                    >
                      <span>{cat.label}</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                          isSelected ? "bg-white/20 text-white" : "bg-neutral-100 text-neutral-500"
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Results Counter & Order Hint */}
            <div className="flex items-center justify-between text-xs font-mono text-neutral-500 mb-6">
              <span>
                Showing {filteredAlbums.length} of {allGalleryAlbums.length} collections
              </span>
              <span className="hidden sm:inline text-neutral-400">
                Sorted latest first • Featured collections highlighted
              </span>
            </div>

            {/* Albums Grid (Sorted Latest First, Featured Flagged) */}
            {filteredAlbums.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 items-stretch">
                {filteredAlbums.map((album) => (
                  <div
                    key={album.slug}
                    onClick={() => setActiveAlbum(album)}
                    className={`group relative rounded-3xl overflow-hidden bg-white border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                      album.featured
                        ? "border-emerald-700/30 shadow-sm hover:shadow-2xl hover:border-emerald-600 ring-1 ring-emerald-600/10"
                        : "border-black/10 shadow-sm hover:shadow-xl hover:border-neutral-400"
                    }`}
                  >
                    {/* Album Cover Photo */}
                    <div className="relative w-full aspect-[4/3] bg-neutral-100 overflow-hidden">
                      {album.coverImage && (
                        <Image
                          src={album.coverImage}
                          alt={album.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                      {/* Dark gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                      {/* Bottom Title on Image */}
                      <div className="absolute bottom-3 left-3 right-3 text-white">
                        <h3 className="font-serif text-lg font-normal leading-snug drop-shadow-sm group-hover:text-emerald-300 transition-colors">
                          {album.title}
                        </h3>
                      </div>
                    </div>

                    {/* Card Action Footer */}
                    <div className="p-4 bg-white flex items-center justify-between text-xs font-mono border-t border-black/5">
                      <span className="text-neutral-500 text-[11px] font-sans">
                        {album.category === "cultural"
                          ? "Cultural & Festivals"
                          : album.category === "sports"
                          ? "Sports & Tournaments"
                          : album.category === "academic"
                          ? "Academic & Career"
                          : "Social & Community"}
                      </span>
                      <span className="text-emerald-800 font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                        <span>{album.photoCount === 1 ? "View Photo" : "View Gallery"}</span>
                        <span>→</span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-3xl border border-black/10 p-8">
                <span className="text-3xl block mb-2">🔍</span>
                <h4 className="text-lg font-serif text-neutral-900">No albums matched your criteria</h4>
                <p className="text-xs font-mono text-neutral-500 mt-1">
                  Try clearing your search or switching category filters.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory("all");
                    setSelectedYear("all");
                    setSearchQuery("");
                  }}
                  className="mt-4 px-4 py-2 bg-neutral-900 text-white font-mono text-xs rounded-full hover:bg-neutral-800"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 2: 2025–26 ANNUAL CALENDAR TIMELINE */}
        {/* ========================================================================= */}
        {activeTab === "calendar" && (
          <div className="animate-in fade-in duration-300 max-w-5xl mx-auto">
            {/* Calendar Overview Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-10 border-b border-black/10 gap-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-950/5 border border-emerald-900/15 text-emerald-900 font-mono text-xs uppercase tracking-widest mb-3">
                  <span>Official Calendar</span>
                  <span className="text-black/20">•</span>
                  <span>Session 2025–2026</span>
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal text-neutral-900 tracking-tight">
                  Academic & Campus Calendar
                </h2>
                <p className="text-xs sm:text-sm text-neutral-600 font-sans mt-2 max-w-xl">
                  Chronological schedule of official institutional milestones, celebrations, athletic meets, and academic seminars. Events with live photo archives feature a direct gallery link.
                </p>
              </div>

              {/* Calendar Search */}
              <div className="w-full md:w-72">
                <label htmlFor="search-calendar" className="sr-only">
                  Search calendar events
                </label>
                <div className="relative">
                  <input
                    id="search-calendar"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by event or date..."
                    className="w-full px-4 py-2.5 bg-white border border-black/15 rounded-xl text-xs font-mono placeholder:text-neutral-400 focus:outline-none focus:border-black transition-colors"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-neutral-400 hover:text-black"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Calendar Sections Timeline */}
            {calendarGrouped.length > 0 ? (
              <div className="space-y-12">
                {calendarGrouped.map((grp) => (
                  <div key={grp.section} className="relative">
                    {/* Section Header Banner */}
                    <div className="sticky top-20 z-20 bg-[#f9f9f7]/95 backdrop-blur-md py-3 mb-6 border-b border-black/10 flex items-center justify-between">
                      <h3 className="font-serif text-xl sm:text-2xl text-neutral-900">
                        {grp.section}
                      </h3>
                      <span className="font-mono text-xs text-neutral-500">
                        {grp.events.length} Events Scheduled
                      </span>
                    </div>

                    {/* Events Table / List */}
                    <div className="bg-white rounded-3xl border border-black/10 overflow-hidden shadow-sm divide-y divide-black/5">
                      {grp.events.map((evt) => (
                        <div
                          key={evt.slug}
                          className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-neutral-50/80 transition-colors"
                        >
                          {/* Left: Date + Event Details */}
                          <div className="flex items-start sm:items-center gap-4">
                            {/* Date Badge */}
                            <div className="w-28 flex-shrink-0 px-3 py-1.5 rounded-xl bg-neutral-100 text-neutral-900 font-mono text-xs font-medium text-center border border-black/5">
                              {evt.displayDate}
                            </div>

                            {/* Title */}
                            <div>
                              <h4 className="font-serif text-base sm:text-lg text-neutral-900 font-normal leading-snug">
                                {evt.title}
                              </h4>
                              <p className="font-mono text-[11px] text-neutral-400 mt-0.5">
                                Universal College Patran • {grp.section}
                              </p>
                            </div>
                          </div>

                          {/* Right: Interactive Badge or Status */}
                          <div className="flex items-center gap-3 self-end sm:self-center">
                            {evt.hasPhotos ? (
                              <button
                                onClick={() => setActiveAlbum(evt)}
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300/60 font-mono text-xs font-semibold shadow-sm transition-all hover:scale-105"
                              >
                                <span>📷</span>
                                <span>View Photos</span>
                                <span>→</span>
                              </button>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-neutral-100 text-neutral-500 font-mono text-[11px] border border-black/5">
                                <span className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
                                <span>
                                  {evt.status === "scheduled" ? "Scheduled" : "Archived"}
                                </span>
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-3xl border border-black/10 p-8">
                <span className="text-3xl block mb-2">🔍</span>
                <h4 className="text-lg font-serif text-neutral-900">
                  No calendar events matched &quot;{searchQuery}&quot;
                </h4>
                <p className="text-xs font-mono text-neutral-500 mt-1">
                  Try searching for &quot;Workshop&quot;, &quot;Kabaddi&quot;, &quot;Shivratri&quot;, or a date like &quot;Mar 2026&quot;.
                </p>
                <button
                  onClick={() => setSearchQuery("")}
                  className="mt-4 px-4 py-2 bg-neutral-900 text-white font-mono text-xs rounded-full hover:bg-neutral-800"
                >
                  Clear Search
                </button>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Admission CTA Banner */}
      <AdmissionCtaBanner />

      {/* Footer */}
      <Footer onSelectGovernance={(sec: GovernanceSection) => setSelectedGovernance(sec)} />

      {/* The Gallery Modal (Directly displays the selected CampusEvent) */}
      <AlbumGalleryModal
        album={activeAlbum}
        onClose={() => setActiveAlbum(null)}
      />

      {/* Governance Modal */}
      <GovernanceModal
        data={selectedGovernance}
        onClose={() => setSelectedGovernance(null)}
      />
    </main>
  );
}
