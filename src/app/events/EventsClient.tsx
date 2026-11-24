"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import Image from "next/image";
import Header from "@/components/navigation/Header";
import Footer from "@/components/home/Footer";
import SubpageHero from "@/components/common/SubpageHero";
import GovernanceModal from "@/components/GovernanceModal";
import AdmissionCtaBanner from "@/components/home/AdmissionCtaBanner";
import AlbumGalleryModal from "@/components/events/AlbumGalleryModal";
import { CampusEvent, EventCategory } from "@/data/events.config";
import type { GovernanceSection } from "@/data/governance";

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

const INITIAL_BATCH_SIZE = 16;
const BATCH_INCREMENT = 8;

interface EventsClientProps {
  events: CampusEvent[];
}

function AlbumCard({
  album,
  idx,
  onClick,
}: {
  album: CampusEvent;
  idx: number;
  onClick: () => void;
}) {
  return (
    <div
      onClick={onClick}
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
            priority={idx < 4}
            loading={idx < 4 ? undefined : "lazy"}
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
  );
}

export default function EventsClient({ events }: EventsClientProps) {
  const [selectedGovernance, setSelectedGovernance] = useState<GovernanceSection | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<"all" | EventCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeAlbum, setActiveAlbum] = useState<CampusEvent | null>(null);
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH_SIZE);
  const sentinelRef = useRef<HTMLDivElement>(null);

  // All events with live photos
  const allGalleryAlbums = useMemo(() => {
    return events.filter((e) => e.hasPhotos);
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

  // Filter gallery albums by category and search query (guaranteed latest-first)
  const filteredAlbums = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return allGalleryAlbums
      .filter((album) => {
        const matchesCategory = selectedCategory === "all" || album.category === selectedCategory;
        const matchesSearch =
          !q ||
          album.title.toLowerCase().includes(q) ||
          album.displayDate.toLowerCase().includes(q) ||
          (album.folder && album.folder.toLowerCase().includes(q));
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => b.isoDate.localeCompare(a.isoDate));
  }, [allGalleryAlbums, selectedCategory, searchQuery]);

  // Reset visible count when filters or search change
  useEffect(() => {
    setVisibleCount(INITIAL_BATCH_SIZE);
  }, [selectedCategory, searchQuery]);

  // Total counts for year breakdown within current filter
  const total2026Count = useMemo(() => {
    return filteredAlbums.filter((a) => a.isoDate.startsWith("2026")).length;
  }, [filteredAlbums]);

  const total2025Count = useMemo(() => {
    return filteredAlbums.filter((a) => !a.isoDate.startsWith("2026")).length;
  }, [filteredAlbums]);

  // Slice to visible count for progressive lazy loading
  const visibleAlbums = useMemo(() => {
    return filteredAlbums.slice(0, visibleCount);
  }, [filteredAlbums, visibleCount]);

  // Split visible albums into editorial year groupings
  const albums2026 = useMemo(() => {
    return visibleAlbums.filter((a) => a.isoDate.startsWith("2026"));
  }, [visibleAlbums]);

  const albums2025 = useMemo(() => {
    return visibleAlbums.filter((a) => !a.isoDate.startsWith("2026"));
  }, [visibleAlbums]);

  const hasMore = visibleCount < filteredAlbums.length;

  // IntersectionObserver sentinel: pre-loads next batch 350px before reaching bottom
  useEffect(() => {
    if (!hasMore) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisibleCount((prev) => Math.min(prev + BATCH_INCREMENT, filteredAlbums.length));
        }
      },
      { rootMargin: "350px" }
    );

    const el = sentinelRef.current;
    if (el) observer.observe(el);

    return () => {
      if (el) observer.unobserve(el);
    };
  }, [hasMore, filteredAlbums.length]);

  return (
    <main className="relative w-full bg-[#f9f9f7] text-[#1a1a1a]">
      {/* Chameleon Navigation Header */}
      <Header />

      {/* Subpage Hero */}
      <SubpageHero
        kicker="Campus Life & Cultural Archives • Official Gallery"
        title="Events & Campus Life"
        subtitle="Explore our photo collections capturing student life, academic achievements, athletic championships, and vibrant Punjabi cultural celebrations at Universal College Patran."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Events & Campus Life" },
        ]}
        backgroundImage="/assets/campus/people-courtyard.webp"
        imageLocationTag="Central Campus Gathering Grounds • Universal College Patran"
      />

      {/* Main Events Section */}
      <section className="relative w-full py-12 md:py-20 px-6 md:px-12 max-w-7xl mx-auto">
        {/* Gallery Control Bar: Category Filters (Left) + Search (Right) */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-8 border-b border-black/10">
            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 scrollbar-none flex-wrap">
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

            {/* Quick Search */}
            <div className="w-full lg:w-72 flex-shrink-0">
              <label htmlFor="search-gallery" className="sr-only">
                Search event albums
              </label>
              <div className="relative">
                <input
                  id="search-gallery"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search albums by name..."
                  className="w-full px-4 py-2 bg-white border border-black/15 rounded-xl text-xs font-mono placeholder:text-neutral-400 focus:outline-none focus:border-black transition-colors shadow-sm"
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

          {/* Results Counter & Order Hint */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-mono text-neutral-500 mb-8 gap-2">
            <span>
              Showing {visibleAlbums.length} of {filteredAlbums.length} collections
              {total2026Count > 0 && total2025Count > 0 && (
                <span className="text-neutral-400">
                  {" "}• ({total2026Count} in 2026 • {total2025Count} in 2025)
                </span>
              )}
            </span>
            <span className="hidden sm:inline text-neutral-400">
              Chronological stream • Auto-loads on scroll
            </span>
          </div>

          {/* Albums Grid Grouped Naturally by Year */}
          {visibleAlbums.length > 0 ? (
            <>
              <div className="space-y-12">
                {/* 2026 Recent Collections */}
                {albums2026.length > 0 && (
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-black/10 gap-2">
                      <div className="flex items-center gap-3">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                        <h3 className="font-serif text-2xl sm:text-3xl font-normal text-neutral-900 tracking-tight">
                          2026 Recent Collections
                        </h3>
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-emerald-50 text-emerald-800 border border-emerald-200 font-medium">
                          Current Academic Year
                        </span>
                      </div>
                      <span className="font-mono text-xs text-neutral-500">
                        Showing {albums2026.length} of {total2026Count} {total2026Count === 1 ? "collection" : "collections"}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 items-stretch">
                      {albums2026.map((album, idx) => (
                        <AlbumCard
                          key={album.slug}
                          album={album}
                          idx={idx}
                          onClick={() => setActiveAlbum(album)}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* 2025 Campus Archive */}
                {albums2025.length > 0 && (
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-black/10 gap-2">
                      <div className="flex items-center gap-3">
                        <span className="w-2.5 h-2.5 rounded-full bg-neutral-400" />
                        <h3 className="font-serif text-2xl sm:text-3xl font-normal text-neutral-900 tracking-tight">
                          2025 Campus Archive
                        </h3>
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-neutral-100 text-neutral-600 border border-neutral-200 font-medium">
                          Retrospective Archive
                        </span>
                      </div>
                      <span className="font-mono text-xs text-neutral-500">
                        Showing {albums2025.length} of {total2025Count} {total2025Count === 1 ? "collection" : "collections"}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 items-stretch">
                      {albums2025.map((album, idx) => (
                        <AlbumCard
                          key={album.slug}
                          album={album}
                          idx={albums2026.length + idx}
                          onClick={() => setActiveAlbum(album)}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Progressive Lazy Loading Sentinel & Load More Trigger */}
              {hasMore ? (
                <div ref={sentinelRef} className="pt-10 flex flex-col items-center justify-center gap-3">
                  <button
                    onClick={() => setVisibleCount((prev) => Math.min(prev + BATCH_INCREMENT, filteredAlbums.length))}
                    className="px-6 py-2.5 rounded-full bg-white hover:bg-neutral-100 text-neutral-800 border border-black/15 font-mono text-xs flex items-center gap-2 shadow-sm transition-all hover:scale-105"
                  >
                    <span>Load More Collections</span>
                    <span className="text-emerald-700 font-semibold">
                      ({filteredAlbums.length - visibleCount} remaining)
                    </span>
                  </button>
                  <span className="text-[11px] font-mono text-neutral-400">
                    Auto-loading as you scroll • Showing {visibleAlbums.length} of {filteredAlbums.length}
                  </span>
                </div>
              ) : (
                filteredAlbums.length > INITIAL_BATCH_SIZE && (
                  <div className="pt-12 text-center">
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-100 text-neutral-600 font-mono text-xs border border-black/5">
                      <span className="text-emerald-600">✓</span>
                      <span>All {filteredAlbums.length} Collections Loaded</span>
                    </span>
                  </div>
                )
              )}
            </>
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
                  setSearchQuery("");
                }}
                className="mt-4 px-4 py-2 bg-neutral-900 text-white font-mono text-xs rounded-full hover:bg-neutral-800"
              >
                Reset Filters
              </button>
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
