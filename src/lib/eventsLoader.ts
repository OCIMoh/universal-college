import fs from "fs";
import path from "path";
import { CAMPUS_EVENTS_CONFIG, CampusEvent } from "@/data/events.config";

/**
 * Server-side loader that dynamically inspects public/assets/events
 * at build time / request time to attach real photos to event configurations.
 */
export function loadCampusEvents(): CampusEvent[] {
  const baseEventsDir = path.join(process.cwd(), "public/assets/events");
  const folderCache = new Map<string, string[]>();

  if (fs.existsSync(baseEventsDir)) {
    const folders = fs.readdirSync(baseEventsDir);
    for (const folder of folders) {
      const dirPath = path.join(baseEventsDir, folder);
      try {
        if (fs.statSync(dirPath).isDirectory()) {
          const files = fs.readdirSync(dirPath);
          const webpOrImages = files
            .filter((f) => /\.(webp|jpe?g|png)$/i.test(f))
            .sort((a, b) => {
              const a26 = a.includes("2026");
              const b26 = b.includes("2026");
              if (a26 && !b26) return -1;
              if (!a26 && b26) return 1;
              return b.localeCompare(a);
            });
          const encodedFolder = encodeURIComponent(folder);
          const photoUrls = webpOrImages.map(
            (f) => `/assets/events/${encodedFolder}/${encodeURIComponent(f)}`
          );
          folderCache.set(folder, photoUrls);
        }
      } catch {
        // Skip unreadable directories gracefully
      }
    }
  }

  const resolved = CAMPUS_EVENTS_CONFIG.map((config): CampusEvent => {
    const photos = config.folder ? folderCache.get(config.folder) || [] : [];
    const hasPhotos = photos.length > 0;
    const photoCount = photos.length;
    const coverImage = hasPhotos ? photos[0] : "";
    const featured = photoCount >= 3;
    const isPast = new Date(config.isoDate).getTime() < Date.now();
    const status = hasPhotos ? "photos_available" : isPast ? "archived" : "scheduled";

    return {
      ...config,
      id: config.slug,
      date: config.displayDate,
      hasPhotos,
      photoCount,
      coverImage,
      photos,
      featured,
      status,
    };
  });

  // Strict latest-first sort
  return resolved.sort((a, b) => b.isoDate.localeCompare(a.isoDate));
}
