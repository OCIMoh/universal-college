// Single Source of Truth for all Universal College Patran Events
export type EventCategory = 'cultural' | 'sports' | 'academic' | 'community';

export interface EventConfig {
  slug: string;
  title: string;
  isoDate: string; // ISO standard YYYY-MM-DD
  displayDate: string; // Formatted date string
  section: string; // Calendar semester / term grouping
  category: EventCategory;
  folder?: string; // Matching asset directory under public/assets/events
  isOfficialCalendar: boolean; // Flagged true if featured on official academic calendar
}

export interface CampusEvent extends EventConfig {
  id: string; // Compatibility with legacy id
  date: string; // Compatibility with legacy date
  hasPhotos: boolean;
  photoCount: number;
  coverImage: string;
  photos: string[];
  featured: boolean; // photoCount >= 3
  status: 'photos_available' | 'scheduled' | 'archived';
}

export const CALENDAR_SECTIONS = [
  "2026 Events (Latest)",
  "Late 2025 Events",
  "August–September 2025 Events",
  "April–June 2025 Events",
  "Early 2025 Events"
] as const;

export const CAMPUS_EVENTS_CONFIG: EventConfig[] = [
  {
    "slug": "fresher-party-2026",
    "title": "Fresher Party 2026",
    "isoDate": "2026-09-22",
    "displayDate": "22 Sep 2026",
    "section": "2026 Events (Latest)",
    "category": "cultural",
    "folder": "Fresher Party 2026",
    "isOfficialCalendar": false
  },
  {
    "slug": "ncc-cadets-training",
    "title": "NCC Cadets Training & Review",
    "isoDate": "2026-04-29",
    "displayDate": "29 Apr 2026",
    "section": "2026 Events (Latest)",
    "category": "community",
    "folder": "NCC pics",
    "isOfficialCalendar": false
  },
  {
    "slug": "run-for-swadeshi",
    "title": "Run for Swadeshi Awareness",
    "isoDate": "2026-04-28",
    "displayDate": "28 Apr 2026",
    "section": "2026 Events (Latest)",
    "category": "community",
    "folder": "Run for Swadeshi",
    "isOfficialCalendar": false
  },
  {
    "slug": "yudh-nasha-virudh",
    "title": "Yudh Nasha Virudh Anti-Drug Drive",
    "isoDate": "2026-04-28",
    "displayDate": "28 Apr 2026",
    "section": "2026 Events (Latest)",
    "category": "community",
    "folder": "Yudh Nasha Virudh",
    "isOfficialCalendar": false
  },
  {
    "slug": "students-stories",
    "title": "Student Stories & Campus Expressions",
    "isoDate": "2026-04-28",
    "displayDate": "28 Apr 2026",
    "section": "2026 Events (Latest)",
    "category": "academic",
    "folder": "students Stories",
    "isOfficialCalendar": false
  },
  {
    "slug": "guru-langar-sewa-2026",
    "title": "Guru Langar & Chhabil Sewa",
    "isoDate": "2026-04-28",
    "displayDate": "28 Apr 2026",
    "section": "2026 Events (Latest)",
    "category": "community",
    "folder": "Guru Langar",
    "isOfficialCalendar": false
  },
  {
    "slug": "mega-job-fair-2026",
    "title": "Mega Campus Job Fair 2026",
    "isoDate": "2026-04-17",
    "displayDate": "17 Apr 2026",
    "section": "2026 Events (Latest)",
    "category": "academic",
    "folder": "Job Fair",
    "isOfficialCalendar": true
  },
  {
    "slug": "national-kabaddi-2026",
    "title": "National Style Kabaddi Championship",
    "isoDate": "2026-04-04",
    "displayDate": "04 Apr 2026",
    "section": "2026 Events (Latest)",
    "category": "sports",
    "folder": "Girls Kabbadi Championship",
    "isOfficialCalendar": true
  },
  {
    "slug": "april-fool-fun-fest",
    "title": "April Fool Fun Fest",
    "isoDate": "2026-04-01",
    "displayDate": "01 Apr 2026",
    "section": "2026 Events (Latest)",
    "category": "cultural",
    "folder": "April Fool Fun Fest",
    "isOfficialCalendar": false
  },
  {
    "slug": "akhand-path-bhog-2026",
    "title": "Akhand Path Sahib Bhog",
    "isoDate": "2026-03-30",
    "displayDate": "30 Mar 2026",
    "section": "2026 Events (Latest)",
    "category": "community",
    "folder": "Akhand Path",
    "isOfficialCalendar": true
  },
  {
    "slug": "seminar-on-upsc",
    "title": "Seminar on UPSC & Civil Services",
    "isoDate": "2026-03-30",
    "displayDate": "30 Mar 2026",
    "section": "2026 Events (Latest)",
    "category": "academic",
    "folder": "Seminar on UPSC",
    "isOfficialCalendar": false
  },
  {
    "slug": "chhatbir-zoo-tour",
    "title": "Chhatbir Zoo Educational Tour",
    "isoDate": "2026-03-28",
    "displayDate": "28 Mar 2026",
    "section": "2026 Events (Latest)",
    "category": "community",
    "isOfficialCalendar": true
  },
  {
    "slug": "akhand-path-samagam-2026",
    "title": "Akhand Path Sahib Samagam",
    "isoDate": "2026-03-21",
    "displayDate": "21–23 Mar 2026",
    "section": "2026 Events (Latest)",
    "category": "community",
    "folder": "Akhand Path",
    "isOfficialCalendar": true
  },
  {
    "slug": "ugadi-celebrations",
    "title": "Ugadi Spring Celebrations",
    "isoDate": "2026-03-19",
    "displayDate": "19 Mar 2026",
    "section": "2026 Events (Latest)",
    "category": "cultural",
    "folder": "Ugadi",
    "isOfficialCalendar": false
  },
  {
    "slug": "hiv-aids-seminar-2026",
    "title": "HIV AIDS Awareness Seminar",
    "isoDate": "2026-03-17",
    "displayDate": "17 Mar 2026",
    "section": "2026 Events (Latest)",
    "category": "community",
    "folder": "HIV Aids",
    "isOfficialCalendar": true
  },
  {
    "slug": "posture-wellness-workshop",
    "title": "Posture and Wellness Awareness Workshop",
    "isoDate": "2026-03-14",
    "displayDate": "14 Mar 2026",
    "section": "2026 Events (Latest)",
    "category": "community",
    "folder": "Posture and wellness awareness",
    "isOfficialCalendar": false
  },
  {
    "slug": "ai-workshop-2026",
    "title": "AI Workshop & Emerging Technologies",
    "isoDate": "2026-03-13",
    "displayDate": "13 Mar 2026",
    "section": "2026 Events (Latest)",
    "category": "academic",
    "folder": "Ai workshop",
    "isOfficialCalendar": true
  },
  {
    "slug": "womens-day-2026",
    "title": "International Women's Day 2026",
    "isoDate": "2026-03-07",
    "displayDate": "07 Mar 2026",
    "section": "2026 Events (Latest)",
    "category": "community",
    "folder": "International Women Day",
    "isOfficialCalendar": true
  },
  {
    "slug": "sheeshmahal-mela-visit",
    "title": "Sheeshmahal Mela Cultural Visit",
    "isoDate": "2026-02-28",
    "displayDate": "28 Feb 2026",
    "section": "2026 Events (Latest)",
    "category": "cultural",
    "isOfficialCalendar": true
  },
  {
    "slug": "sports-meet-2026",
    "title": "Annual Sports Meet & Athletics",
    "isoDate": "2026-02-21",
    "displayDate": "21 Feb 2026",
    "section": "2026 Events (Latest)",
    "category": "sports",
    "folder": "Sports Meet",
    "isOfficialCalendar": true
  },
  {
    "slug": "tournament-2026",
    "title": "Annual Campus Tournament 2026",
    "isoDate": "2026-02-21",
    "displayDate": "21 Feb 2026",
    "section": "2026 Events (Latest)",
    "category": "sports",
    "folder": "TOURNAMENT 2026",
    "isOfficialCalendar": false
  },
  {
    "slug": "mahashivratri-2026",
    "title": "Mahashivratri Celebration",
    "isoDate": "2026-02-13",
    "displayDate": "13 Feb 2026",
    "section": "2026 Events (Latest)",
    "category": "cultural",
    "folder": "Maha shivratri",
    "isOfficialCalendar": true
  },
  {
    "slug": "lohri-mehkma-show",
    "title": "Lohri / Student Mehkma Show",
    "isoDate": "2026-01-13",
    "displayDate": "13 Jan 2026",
    "section": "2026 Events (Latest)",
    "category": "cultural",
    "folder": "Lohri",
    "isOfficialCalendar": true
  },
  {
    "slug": "campus-retrospective-events",
    "title": "Campus Highlights & Blood Donation",
    "isoDate": "2026-01-01",
    "displayDate": "Academic Year 2025–26",
    "section": "2026 Events (Latest)",
    "category": "community",
    "folder": "Events",
    "isOfficialCalendar": false
  },
  {
    "slug": "school-outreach-visits",
    "title": "School Outreach Educational Visits",
    "isoDate": "2025-12-19",
    "displayDate": "19 Dec 2025",
    "section": "Late 2025 Events",
    "category": "academic",
    "folder": "Visit to  schools",
    "isOfficialCalendar": false
  },
  {
    "slug": "mass-counselling",
    "title": "Mass Counselling Session (by Manik Singla)",
    "isoDate": "2025-12-17",
    "displayDate": "17 Dec 2025",
    "section": "Late 2025 Events",
    "category": "community",
    "folder": "Mass Counseling",
    "isOfficialCalendar": true
  },
  {
    "slug": "iic-innovation-council",
    "title": "Institution's Innovation Council (IIC)",
    "isoDate": "2025-11-28",
    "displayDate": "28 Nov 2025",
    "section": "Late 2025 Events",
    "category": "academic",
    "folder": "IIC",
    "isOfficialCalendar": false
  },
  {
    "slug": "chess-championship",
    "title": "Inter-College Chess Championship",
    "isoDate": "2025-11-23",
    "displayDate": "23 Nov 2025",
    "section": "Late 2025 Events",
    "category": "sports",
    "folder": "Chess",
    "isOfficialCalendar": false
  },
  {
    "slug": "youth-festival-2025",
    "title": "Youth Festival 2025",
    "isoDate": "2025-11-17",
    "displayDate": "17–18 Nov 2025",
    "section": "Late 2025 Events",
    "category": "cultural",
    "folder": "Youth fest",
    "isOfficialCalendar": true
  },
  {
    "slug": "sukhmani-sahib-samagam",
    "title": "Sukhmani Sahib Path & Samagam",
    "isoDate": "2025-11-04",
    "displayDate": "04 Nov 2025",
    "section": "Late 2025 Events",
    "category": "community",
    "folder": "Sukhmani Sahib",
    "isOfficialCalendar": false
  },
  {
    "slug": "mental-health-awareness",
    "title": "World Mental Health Day Observance",
    "isoDate": "2025-10-10",
    "displayDate": "10 Oct 2025",
    "section": "Late 2025 Events",
    "category": "community",
    "folder": "Mental Health",
    "isOfficialCalendar": false
  },
  {
    "slug": "swachh-bharat-cleanliness",
    "title": "Swachh Bharat Abhiyan Cleanliness Drive",
    "isoDate": "2025-10-02",
    "displayDate": "02 Oct 2025",
    "section": "Late 2025 Events",
    "category": "community",
    "folder": "Swachh Bharat Abhiyan",
    "isOfficialCalendar": false
  },
  {
    "slug": "international-peace-day",
    "title": "International Peace Day",
    "isoDate": "2025-09-21",
    "displayDate": "21 Sep 2025",
    "section": "August–September 2025 Events",
    "category": "community",
    "folder": "International Peace Day",
    "isOfficialCalendar": false
  },
  {
    "slug": "teachers-day",
    "title": "Teachers' Day Tribute",
    "isoDate": "2025-09-04",
    "displayDate": "04 Sep 2025",
    "section": "August–September 2025 Events",
    "category": "community",
    "folder": "Teachers Day",
    "isOfficialCalendar": true
  },
  {
    "slug": "faculty-development-program",
    "title": "Faculty Development Program (FDP)",
    "isoDate": "2025-09-03",
    "displayDate": "03 Sep 2025",
    "section": "August–September 2025 Events",
    "category": "academic",
    "isOfficialCalendar": true
  },
  {
    "slug": "ganesh-chaturthi",
    "title": "Ganesh Chaturthi Utsav",
    "isoDate": "2025-08-27",
    "displayDate": "27 Aug 2025",
    "section": "August–September 2025 Events",
    "category": "cultural",
    "folder": "GAnesh Chaturthi",
    "isOfficialCalendar": true
  },
  {
    "slug": "krishan-janmashtami",
    "title": "Krishan Janmashtami Celebration",
    "isoDate": "2025-08-16",
    "displayDate": "16 Aug 2025",
    "section": "August–September 2025 Events",
    "category": "cultural",
    "folder": "Krishan Janmashtmi",
    "isOfficialCalendar": false
  },
  {
    "slug": "international-youth-day",
    "title": "International Youth Day",
    "isoDate": "2025-08-12",
    "displayDate": "12 Aug 2025",
    "section": "August–September 2025 Events",
    "category": "community",
    "isOfficialCalendar": true
  },
  {
    "slug": "campus-ecology-day",
    "title": "Campus Environment & Ecology Day",
    "isoDate": "2025-08-05",
    "displayDate": "05 Aug 2025",
    "section": "August–September 2025 Events",
    "category": "community",
    "folder": "Tree Plantation",
    "isOfficialCalendar": true
  },
  {
    "slug": "har-ghar-tiranga",
    "title": "Har Ghar Tiranga Drive",
    "isoDate": "2025-08-05",
    "displayDate": "05 Aug 2025",
    "section": "August–September 2025 Events",
    "category": "community",
    "isOfficialCalendar": true
  },
  {
    "slug": "teej-festival",
    "title": "Teej Festival Celebrations",
    "isoDate": "2025-08-02",
    "displayDate": "02 Aug 2025",
    "section": "August–September 2025 Events",
    "category": "cultural",
    "folder": "Teez",
    "isOfficialCalendar": true
  },
  {
    "slug": "summer-queen-competition",
    "title": "Summer Queen Competition",
    "isoDate": "2025-06-26",
    "displayDate": "26 Jun 2025",
    "section": "April–June 2025 Events",
    "category": "cultural",
    "isOfficialCalendar": true
  },
  {
    "slug": "international-yoga-day",
    "title": "International Yoga Day",
    "isoDate": "2025-06-21",
    "displayDate": "21 Jun 2025",
    "section": "April–June 2025 Events",
    "category": "sports",
    "isOfficialCalendar": true
  },
  {
    "slug": "decode-universal",
    "title": "Decode Universal",
    "isoDate": "2025-06-07",
    "displayDate": "07 Jun 2025",
    "section": "April–June 2025 Events",
    "category": "academic",
    "isOfficialCalendar": true
  },
  {
    "slug": "environment-day-tree-plantation",
    "title": "World Environment Day / Tree Plantation",
    "isoDate": "2025-06-05",
    "displayDate": "05 Jun 2025",
    "section": "April–June 2025 Events",
    "category": "community",
    "folder": "Tree Plantation",
    "isOfficialCalendar": true
  },
  {
    "slug": "chhabil-langar-28may",
    "title": "Chhabil Camp & Langar Sewa",
    "isoDate": "2025-05-28",
    "displayDate": "28 May 2025",
    "section": "April–June 2025 Events",
    "category": "community",
    "folder": "Guru Langar",
    "isOfficialCalendar": true
  },
  {
    "slug": "chhabil-camp-16may",
    "title": "Chhabil Camp Sewa",
    "isoDate": "2025-05-16",
    "displayDate": "16 May 2025",
    "section": "April–June 2025 Events",
    "category": "community",
    "folder": "Guru Langar",
    "isOfficialCalendar": true
  },
  {
    "slug": "operation-sindoor-yatra",
    "title": "Operation Sindoor Yatra",
    "isoDate": "2025-05-16",
    "displayDate": "16 May 2025",
    "section": "April–June 2025 Events",
    "category": "community",
    "isOfficialCalendar": true
  },
  {
    "slug": "international-nursing-day",
    "title": "International Nursing Day",
    "isoDate": "2025-05-12",
    "displayDate": "12 May 2025",
    "section": "April–June 2025 Events",
    "category": "community",
    "isOfficialCalendar": true
  },
  {
    "slug": "job-fair-blood-donation-2025",
    "title": "Job Fair / Blood Donation Camp",
    "isoDate": "2025-05-09",
    "displayDate": "09 May 2025",
    "section": "April–June 2025 Events",
    "category": "academic",
    "folder": "Job Fair",
    "isOfficialCalendar": true
  },
  {
    "slug": "red-cross-seminar",
    "title": "Red Cross Seminar",
    "isoDate": "2025-05-08",
    "displayDate": "08 May 2025",
    "section": "April–June 2025 Events",
    "category": "community",
    "isOfficialCalendar": true
  },
  {
    "slug": "medical-camp-health-day",
    "title": "Medical Camp / World Health Day",
    "isoDate": "2025-05-07",
    "displayDate": "07 May 2025",
    "section": "April–June 2025 Events",
    "category": "community",
    "folder": "Medical Camp",
    "isOfficialCalendar": true
  },
  {
    "slug": "farewell-party-2025",
    "title": "Farewell Party 2025",
    "isoDate": "2025-04-26",
    "displayDate": "26 Apr 2025",
    "section": "April–June 2025 Events",
    "category": "cultural",
    "isOfficialCalendar": true
  },
  {
    "slug": "trip-to-kasauli",
    "title": "Trip to Kasauli",
    "isoDate": "2025-04-26",
    "displayDate": "26 Apr 2025",
    "section": "April–June 2025 Events",
    "category": "community",
    "isOfficialCalendar": true
  },
  {
    "slug": "vaisakhi-festival",
    "title": "Vaisakhi Harvest Festival",
    "isoDate": "2025-04-13",
    "displayDate": "13–14 Apr 2025",
    "section": "April–June 2025 Events",
    "category": "cultural",
    "folder": "Vaisakhi",
    "isOfficialCalendar": false
  },
  {
    "slug": "holi-celebrations",
    "title": "Holi Celebrations",
    "isoDate": "2025-03-13",
    "displayDate": "13 Mar 2025",
    "section": "Early 2025 Events",
    "category": "cultural",
    "folder": "Holi",
    "isOfficialCalendar": true
  },
  {
    "slug": "womens-day-2025",
    "title": "International Women's Day 2025",
    "isoDate": "2025-03-08",
    "displayDate": "08 Mar 2025",
    "section": "Early 2025 Events",
    "category": "community",
    "folder": "International Women Day",
    "isOfficialCalendar": true
  },
  {
    "slug": "matr-bhasha-diwas",
    "title": "Matr Bhasha Diwas (Mother Language Day)",
    "isoDate": "2025-02-21",
    "displayDate": "21 Feb 2025",
    "section": "Early 2025 Events",
    "category": "cultural",
    "isOfficialCalendar": true
  },
  {
    "slug": "cultural-event-usea",
    "title": "Cultural Event / USEA Celebrations",
    "isoDate": "2025-02-14",
    "displayDate": "14 Feb 2025",
    "section": "Early 2025 Events",
    "category": "cultural",
    "folder": "valentines day",
    "isOfficialCalendar": true
  },
  {
    "slug": "shivratri-celebration-2025",
    "title": "Shivratri Celebration",
    "isoDate": "2025-02-13",
    "displayDate": "13 Feb 2025",
    "section": "Early 2025 Events",
    "category": "cultural",
    "folder": "Maha shivratri",
    "isOfficialCalendar": true
  },
  {
    "slug": "nss-camp-kurukshetra",
    "title": "NSS Camp Kurukshetra",
    "isoDate": "2025-01-31",
    "displayDate": "31 Jan 2025",
    "section": "Early 2025 Events",
    "category": "community",
    "folder": "NSS PICS",
    "isOfficialCalendar": true
  }
];
