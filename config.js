/* ==========================================================================
   DAEDREAMS MEDIA KIT — CENTRAL CONFIGURATION
   Edit this one file to update the whole website. No redesign needed.

   RULE: anything left empty ("" / null / []) is automatically HIDDEN from
   the public site. Nothing here is invented — add only verified items.
   ========================================================================== */
window.SITE_CONFIG = {

  siteUrl: "https://collabs.getrichoffnetworking.com",

  /* ---------- Section switches ---------- */
  sections: {
    // Virgin Voyages concept section. Set false for hotels, resorts, etc.
    // You can also override per link:  ?brand=virgin  (show)  |  ?brand=general (hide)
    virginVoyages: true
  },

  /* ---------- Contact ---------- */
  contact: {
    email: "",                                   // ADD professional email, e.g. "collabs@getrichoffnetworking.com"
    instagramDM: "https://ig.me/m/daedreams",    // opens an Instagram DM
    mediaKitPdf: "",                             // e.g. "assets/docs/Daedreams-Media-Kit.pdf"  (hidden until added)
    formEndpoint: ""                             // Formspree/Netlify/Web3Forms URL. Form hidden until a working endpoint is set.
  },

  /* ---------- Photography & video (your own files) ----------
     Put files in /assets/images and /assets/video, then reference them here.
     Recommended: JPG/WebP ≤ 400 KB each, hero video MP4 (H.264) ≤ 8 MB, 1280px wide, no audio. */
  media: {
    heroVideo: "",          // e.g. "assets/video/hero.mp4"
    heroPoster: "",         // e.g. "assets/images/hero.jpg"  (also the mobile fallback image)
    portrait: "",           // professional portrait  (Meet Dae)
    candid: "",             // candid lifestyle photo (Meet Dae)
    ogImage: "assets/images/og-share.jpg",   // reference only: the share image is set in index.html meta tags
    community: [            // networking events, gatherings, masterminds, group travel
      // { src: "assets/images/community-1.jpg", alt: "Women networking at a Rich Off Networking event" }
    ],
    masterminds: [          // destination mastermind & group travel photos
      // { src: "assets/images/mastermind-1.jpg", alt: "..." }
    ],
    mastermindVideo: "",    // optional MP4 loop for the masterminds section
    pillars: {              // one photo per content pillar
      travel: "",
      entrepreneurship: "",
      community: "",
      wellness: "",
      dining: ""
    }
  },

  /* ---------- Verified analytics (Metricool export) ---------- */
  analytics: {
    source: "Metricool",
    followers: { value: 33110, asOf: "December 17, 2026" },
    periods: {
      d30: { label: "30-day period", range: "November 18 – December 17, 2026" },
      d90: { label: "90-day period", range: "September 19 – December 17, 2026" }
    },
    // featured = shown prominently.  recorded = partial data, labelled "recorded".
    featured: [
      { key: "followers", label: "Instagram Followers",           value: 33110,  note: "As of December 17, 2026" },
      { key: "views30",   label: "Instagram Views · 30 Days",     value: 150401, note: "Nov 18 – Dec 17, 2026" },
      { key: "views90",   label: "Instagram Views · 90 Days",     value: 293520, note: "Sep 19 – Dec 17, 2026" },
      { key: "inter30",   label: "Recorded Feed & Reel Interactions · 30 Days", value: 3650, note: "Recorded total" },
      { key: "shares30",  label: "Recorded Reel Shares · 30 Days", value: 1195,  note: "Recorded total" }
    ],
    more: [
      { label: "Recorded Reel Shares · 90 Days", value: 3172, note: "Recorded total" },
      { label: "Recorded Reel Saves · 30 Days",  value: 214,  note: "Recorded total" },
      { label: "Recorded Reel Saves · 90 Days",  value: 401,  note: "Recorded total" }
    ],
    disclaimer:
      "Source: Metricool. Interaction, share and save figures are recorded totals and may be incomplete. " +
      "Instagram views may include both organic and paid distribution."
  },

  /* ---------- Optional platform metrics (leave value null to hide) ----------
     value may be a number (e.g. 12400) or a short string (e.g. "12.4K"). */
  optionalMetrics: [
    { key: "tiktokFollowers",   label: "TikTok Followers",          value: null, note: "" },
    { key: "tiktokViews",       label: "TikTok Video Views",        value: null, note: "" },
    { key: "youtubeSubs",       label: "YouTube Subscribers",       value: null, note: "" },
    { key: "youtubeViews",      label: "YouTube Views",             value: null, note: "" },
    { key: "mapsViews",         label: "Google Maps Review Views",  value: null, note: "" }
  ],

  /* ---------- Audience (add ONLY verified analytics) ----------
     Each entry: { label: "Women", value: 82 }  — value is a percent number. */
  audience: {
    gender: [],
    ageRanges: [],
    topCities: [],
    topCountries: [],
    source: ""              // e.g. "Instagram Insights, Dec 2026"
  },

  /* ---------- Highest-performing individual videos ----------
     { title, platform, url, views }  — views must be verified. */
  topVideos: [],

  /* ---------- Featured travel showreel (top of video section) ---------- */
  showreel: {
    title: "Travel Showreel",
    mp4: "",                // uploaded MP4, or…
    url: "",                // …a link to an Instagram / TikTok / YouTube post
    poster: ""
  },

  /* ---------- Video portfolio (6–9 vertical videos) ----------
     category: travel | lifestyle | wellness | community | entrepreneurship
     platform: Instagram | TikTok | YouTube | MP4
     Provide `url` (original post) and/or `mp4`. `poster` = 9:16 thumbnail. `views` only if verified.
     Example:
     { title: "Title", category: "travel", platform: "Instagram",
       url: "https://www.instagram.com/reel/XXXXXXXX/", poster: "assets/images/v1.jpg", views: "" }  */
  videos: [],

  /* ---------- Social platforms ---------- */
  social: {
    instagram: { handle: "@daedreams", url: "https://www.instagram.com/daedreams/", followers: 33110 },
    tiktok:    { handle: "@daedreams", url: "https://www.tiktok.com/@daedreams",     followers: null },
    youtube:   { handle: "", url: "" },                         // ADD verified channel URL
    richOffNetworking: { handle: "richoffnetworking.com", url: "https://richoffnetworking.com" },
    travel:    { handle: "", url: "" }                          // ADD verified Dae's Great Escape URL
  }
};
