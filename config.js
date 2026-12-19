/* ==========================================================================
   DAEDREAMS MEDIA KIT — CENTRAL CONFIGURATION
   Edit this one file to update the whole website. No redesign needed.

   RULE: anything left empty ("" / null / []) is automatically HIDDEN from
   the public site. Add only verified numbers.
   ========================================================================== */
window.SITE_CONFIG = {

  siteUrl: "https://collabs.richoffnetworking.com",

  /* ---------- Section switches ---------- */
  sections: {
    // Virgin Voyages concept section. Set false for hotels, resorts, etc.
    // Per-link override:  ?brand=virgin (show)  |  ?brand=general (hide)
    virginVoyages: true
  },

  /* ---------- Contact ---------- */
  contact: {
    email: "",                                   // ADD professional email, e.g. "collabs@richoffnetworking.com"
    instagramDM: "https://ig.me/m/daedreams",    // opens an Instagram DM
    mediaKitPdf: ""                              // e.g. "assets/docs/Daedreams-Media-Kit.pdf" (hidden until added)
  },

  /* ---------- Photography & video (your own files, relative paths) ----------
     Put files in /assets/images and /assets/video.
     Recommended: JPG/WebP ≤ 400 KB each; hero MP4 (H.264) ≤ 8 MB, 1280px wide, no audio. */
  media: {
    heroVideo: "",          // e.g. "assets/video/hero.mp4"
    heroPoster: "",         // e.g. "assets/images/hero.jpg" (also the mobile fallback image)
    portrait: "",           // professional portrait  (Meet Dae)
    candid: "",             // candid lifestyle photo (Meet Dae)
    community: [            // networking events, gatherings, group travel
      // { src: "assets/images/community-1.jpg", alt: "Women networking at a Rich Off Networking event" }
    ],
    masterminds: [          // destination mastermind photos
      // { src: "assets/images/mastermind-1.jpg", alt: "..." }
    ],
    mastermindVideo: "",    // optional MP4 loop for the masterminds section
    pillars: { travel: "", entrepreneurship: "", community: "", wellness: "", dining: "" }
  },

  /* ---------- Hero statistics strip (verified) ---------- */
  heroStats: [
    { value: 33,  suffix: "K+", label: "Instagram Community" },
    { value: 293, suffix: "K+", label: "Instagram Views · 90 Days" },
    { value: 56,  suffix: "K+", label: "Lifetime YouTube Views" },
    { value: 245, suffix: "%",  label: "90-Day YouTube Subscriber Growth" }
  ],

  /* ---------- Verified analytics (reported December 2026) ---------- */
  analytics: {
    footprintTitle: "The Daedreams Digital Footprint",
    footprintTagline: "Multiplatform storytelling. Real-world connections. Meaningful experiences.",
    featured: [   // rounded headline numbers
      { label: "Instagram Community",               value: 33,  suffix: "K+" },
      { label: "90-Day YouTube Subscriber Growth",  value: 245, suffix: "%", note: "Approximate" },
      { label: "Lifetime YouTube Views",            value: 56,  suffix: "K+" },
      { label: "90-Day Instagram Views",            value: 293, suffix: "K+" }
    ],
    more: [       // expandable exact figures
      { label: "Instagram Followers",            value: 33110,  note: "Reported December 2026" },
      { label: "Instagram Views · 90 Days",      value: 293520, note: "Sep 19 – Dec 17, 2026" },
      { label: "YouTube Subscribers",            value: 969,    note: "Reported December 2026" },
      { label: "YouTube Lifetime Views",         value: 56157,  note: "Reported December 2026" },
      { label: "Recorded Reel Shares · 90 Days", value: 3172,   note: "Recorded total" },
      { label: "Recorded Reel Saves · 90 Days",  value: 401,    note: "Recorded total" }
    ],
    youtube: [   // YouTube section cards
      { label: "Subscribers",                  value: 969 },
      { label: "Lifetime Views",               value: 56157 },
      { label: "Subscribers Gained · 90 Days", value: 688,   prefix: "+" },
      { label: "Subscriber Growth · 90 Days",  value: 245,   prefix: "≈", suffix: "%", note: "Approximate" },
      { label: "Views Gained · 90 Days",       value: 46894, prefix: "+" }
    ],
    disclaimer:
      "Instagram and YouTube figures reported December 2026. Share and save figures are recorded totals and may be incomplete. " +
      "Instagram views may include organic and paid distribution."
  },

  /* ---------- Optional platform metrics (leave value null to hide) ---------- */
  optionalMetrics: [
    { key: "tiktokFollowers", label: "TikTok Followers",         value: null, note: "" },
    { key: "tiktokViews",     label: "TikTok Video Views",       value: null, note: "" },
    { key: "mapsViews",       label: "Google Maps Review Views", value: null, note: "" }
  ],

  /* ---------- Audience (add ONLY verified analytics). Entry: { label:"Women", value:82 } ---------- */
  audience: { gender: [], ageRanges: [], topCities: [], topCountries: [], source: "" },

  /* ---------- Highest-performing individual videos: { title, platform, url, views } ---------- */
  topVideos: [],

  /* ---------- YouTube section: selected videos, embedded on click ----------
     id = YouTube video ID. views = as displayed on the channel (December 2026).
     Add travel videos here as you publish them. */
  youtube: {
    channelUrl: "https://www.youtube.com/@daedreams_",
    featured: { id: "vorIMU98okM", title: "Traveling With My Son to the Bahamas on a Budget", embed: false },   // long-form story (16:9). embed:false = opens on YouTube; set true (or delete) once "Allow embedding" is on in YouTube Studio
    growth: {   // subscriber growth bars (verified). Remove or empty `rows` to hide.
      title: "245% subscriber growth in 90 days",
      rows: [
        { label: "September 2026", value: 281 },
        { label: "December 2026",  value: 969 }
      ],
      source: "vidIQ public channel statistics, September 19 – December 18, 2026"
    },
    videos: [
      { id: "mFYQdypWll8", title: "3 Networking Tips To Remember",                          views: "1.3K" },
      { id: "3A9SFwyRAdo", title: "Building a business taught me these things",            views: "1.3K" },
      { id: "51uSjd_wrJE", title: "POV: “You look much happier.”",                          views: "2.1K" }
    ]
  },

  /* ---------- Travel showreel (top of the video-portfolio section) ---------- */
  showreel: { title: "Travel Showreel", mp4: "", url: "", poster: "" },

  /* ---------- Video portfolio for Instagram / TikTok / MP4 (6–9 vertical videos) ----------
     category: travel | lifestyle | wellness | community | entrepreneurship
     { title, category, platform, url (original post), mp4 (optional), poster (9:16 image), views (verified only) } */
  videos: [],

  /* ---------- Social platforms ---------- */
  social: {
    instagram: { handle: "@daedreams",  url: "https://www.instagram.com/daedreams/", count: 33110, countLabel: "followers" },
    tiktok:    { handle: "@daedreams",  url: "https://www.tiktok.com/@daedreams",    count: null,  countLabel: "followers" },
    youtube:   { handle: "@daedreams_", url: "https://www.youtube.com/@daedreams_",  count: 969,   countLabel: "subscribers" },
    richOffNetworking: { handle: "richoffnetworking.com", url: "https://richoffnetworking.com" },
    travel:    { handle: "", url: "" }                          // ADD verified Dae's Great Escape URL
  }
};
