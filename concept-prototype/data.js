/*
  Sample data for the Set to Session concept prototype (M1).
  Everything here is synthetic: artists, tracks, releases, venues, and events are fictional.
  San Francisco setting, US dollar prices.

  Numbers shown on screen (match rate, section counts, durations) are calculated in app.js
  from this data, never typed in, so they always agree.

  Track status:
    "library"       My tracks: in the library            -> format (e.g. "FLAC 24/96")
    "streaming"     On Qobuz or TIDAL                     -> service, quality
    "buy"           Only sold as a digital download       -> store, price
    "unidentified"  Unreleased or not available digitally -> heard (time in the set), lastChecked

  Dates are ISO (YYYY-MM-DD). Sample sets keep these fixed dates; only sets created or changed
  during a visit use the visitor's date.

  One source of truth (SPEC.md, settled 17 Dec): availability belongs to releases, and a track
  takes the best source among all releases that contain it (library, then streaming, then stores).
  A track is "buy" only if no streaming release contains it. Mixes use only library or streaming
  tracks. Releases by lineup artists that appear here must keep the same status on the Event
  detail (step 6); buy-only releases don't count as "available" there.
  No track or release title may echo a service name (no "Tidal ..." next to TIDAL).
*/
window.DATA = {
  // New Set > Load sample: the Mara Kessel set's tracklist in the timestamped format, with labels.
  // Create set on this text gives the same result as the first sample set (7 / 12 tracks, 58%).
  sample: {
    name: "Mara Kessel @ Harbour Sessions (SF) - 11.28.2026",
    fileName: "harbour-sessions-11-28-2026.txt", // Import tab > Load sample shows this as the chosen file
    tracklist: [
      "[00:00:00] Linnea Oyelaran – Salt Flats [Driftglass]",
      "[00:05:40] Mara Kessel – Undertow (Extended Mix) [Tessellate]",
      "[00:12:30] Ruben Achterberg – Night Ferry [Northlight Audio]",
      "[00:18:05] Kenji Morrow – Copper Wire [Halftone Recordings]",
      "[00:24:10] ID – ID",
      "[00:30:20] Sola Ibe – Pressure Glass [Driftglass]",
      "[00:36:00] Ilse Varga – Lantern Dub [Fieldwork]",
      "[00:43:15] Dorian Pike – Low Orbit [Northlight Audio]",
      "[00:49:30] Okon Vale – Rift (Mara Kessel Remix) [Tessellate]",
      "[01:02:45] ID – ID",
      "[01:09:00] Halcyon Drift – Slack Water [Fieldwork]",
      "[01:15:20] Linnea Oyelaran & Kenji Morrow – Blue Hour [Halftone Recordings]"
    ].join("\n")
  },

  sets: [
    {
      id: "mara-kessel-harbour-sessions",
      // Not in My Sets at the start (21 Dec): it appears once the visitor loads the sample on New Set
      // and creates it.  Its tracks still seed the catalog, so that set and every count stay the same.
      sampleOnly: true,
      name: "Mara Kessel @ Harbour Sessions (SF) - 11.28.2026",
      imported: "2026-11-29",
      updated: "2026-12-02",
      tracks: [
        { title: "Salt Flats", artist: "Linnea Oyelaran", album: "Driftglass Sessions", label: "Driftglass", length: "7:12", status: "library", format: "FLAC 24/96" },
        { title: "Undertow (Extended Mix)", artist: "Mara Kessel", album: "Undertow EP", label: "Tessellate", length: "8:05", status: "library", format: "FLAC 16/44.1" },
        { title: "Night Ferry", artist: "Ruben Achterberg", album: "Northlight 12", label: "Northlight Audio", length: "6:48", status: "streaming", service: "Qobuz", quality: "24/48" },
        { title: "Copper Wire", artist: "Kenji Morrow", album: "Halftone Works", label: "Halftone Recordings", length: "7:30", status: "streaming", service: "TIDAL", quality: "16/44.1" },
        { title: "ID", artist: "", status: "unidentified", heard: "0:24:10", lastChecked: "2026-12-02" },
        { title: "Pressure Glass", artist: "Sola Ibe", album: "Glass Harbour", label: "Driftglass", length: "6:55", status: "buy", store: "Bandcamp", price: "$2.00" },
        { title: "Lantern Dub", artist: "Ilse Varga", album: "Fieldwork 04", label: "Fieldwork", length: "8:20", status: "library", format: "AIFF 24/44.1" },
        { title: "Low Orbit", artist: "Dorian Pike", album: "Low Orbit EP", label: "Northlight Audio", length: "7:02", status: "streaming", service: "Qobuz", quality: "24/96" },
        // Beatport-exclusive single. NOT on the "Rift Remixes" album, which stays on streaming for Events and mixes.
        { title: "Rift (Mara Kessel Remix)", artist: "Okon Vale", album: "Rift (Mara Kessel Remix)", label: "Tessellate", length: "7:41", status: "buy", store: "Beatport", price: "$1.99" },
        { title: "ID", artist: "", status: "unidentified", heard: "1:02:45", lastChecked: "2026-12-02" },
        // Bandcamp single. NOT on the "Weather Systems" album, which stays on streaming for Events and mixes.
        { title: "Slack Water", artist: "Halcyon Drift", album: "Slack Water", label: "Fieldwork", length: "6:10", status: "buy", store: "Bandcamp", price: "$1.50" },
        { title: "Blue Hour", artist: "Linnea Oyelaran, Kenji Morrow", album: "Blue Hour", label: "Halftone Recordings", length: "9:14", status: "library", format: "FLAC 24/48" }
      ]
    },
    {
      id: "okon-vale-foundry-hall",
      name: "Okon Vale @ The Foundry Hall (SF) - 10.17.2026",
      imported: "2026-10-18",
      updated: "2026-10-18",
      tracks: [
        { title: "Lagos Night", artist: "Okon Vale", album: "Lagos Night", label: "Tessellate", length: "6:30", status: "library", format: "FLAC 24/48" },
        { title: "Harmattan", artist: "Sefa Lomé", album: "Dry Season", label: "Redclay Audio", length: "7:45", status: "streaming", service: "TIDAL", quality: "24/48" },
        { title: "Rift", artist: "Okon Vale", album: "Rift", label: "Tessellate", length: "7:20", status: "library", format: "FLAC 16/44.1" },
        { title: "Brass Hour", artist: "Dayo Kemp", album: "Brass Hour EP", label: "Coastline Records", length: "8:10", status: "streaming", service: "Qobuz", quality: "24/96" },
        { title: "ID", artist: "", status: "unidentified", heard: "0:31:20", lastChecked: "2026-10-18" },
        { title: "Red Clay", artist: "Ines Marlow", album: "Red Clay", label: "Redclay Audio", length: "7:05", status: "library", format: "AIFF 24/44.1" },
        { title: "Kora Steps", artist: "Yaw Lindqvist", album: "Kora Steps", label: "Coastline Records", length: "8:40", status: "streaming", service: "Qobuz", quality: "24/48" },
        { title: "Night Market", artist: "Sefa Lomé", album: "Dry Season", label: "Redclay Audio", length: "6:55", status: "library", format: "FLAC 24/48" },
        { title: "Palmwine Dub", artist: "Dayo Kemp", album: "Brass Hour EP", label: "Coastline Records", length: "9:02", status: "streaming", service: "TIDAL", quality: "16/44.1" },
        { title: "Undercurrent", artist: "Okon Vale, Juno Ferreira", album: "Undercurrent", label: "Tessellate", length: "7:48", status: "buy", store: "Beatport", price: "$1.99" },
        { title: "Saltwater Choir", artist: "Ines Marlow", album: "Red Clay", label: "Redclay Audio", length: "8:15", status: "library", format: "FLAC 24/48" },
        { title: "Long Way Home", artist: "Yaw Lindqvist", album: "Long Way Home", label: "Coastline Records", length: "7:36", status: "streaming", service: "Qobuz", quality: "24/96" },
        { title: "Coastal Drive", artist: "Kweku Sandoval", album: "Coastal Drive", label: "Pier Nine", length: "8:24", status: "buy", store: "Bandcamp", price: "$1.50" },
        { title: "Last Light", artist: "Okon Vale", album: "Lagos Night", label: "Tessellate", length: "8:30", status: "library", format: "FLAC 24/48" }
      ]
    },
    {
      id: "linnea-oyelaran-pier-room",
      name: "Linnea Oyelaran @ Pier Room (SF) - 9.5.2026",
      imported: "2026-09-06",
      updated: "2026-09-21",
      tracks: [
        { title: "Shoreline Study I", artist: "Linnea Oyelaran", album: "Shoreline Studies", label: "Driftglass", length: "9:40", status: "library", format: "FLAC 24/96" },
        { title: "Grey Water", artist: "Arne Solberg", album: "Grey Water", label: "Fjordline", length: "8:55", status: "streaming", service: "Qobuz", quality: "24/48" },
        { title: "Fog Signal", artist: "Mette Kask", album: "Fog Signal EP", label: "Driftglass", length: "10:12", status: "library", format: "FLAC 24/48" },
        { title: "ID", artist: "", status: "unidentified", heard: "0:27:40", lastChecked: "2026-09-21" },
        { title: "Driftwood", artist: "Linnea Oyelaran", album: "Shoreline Studies", label: "Driftglass", length: "9:05", status: "library", format: "FLAC 24/96" },
        { title: "Slow Current", artist: "Pell Harrow", album: "Slow Current", label: "Fieldwork", length: "8:30", status: "buy", store: "Bandcamp", price: "$1.50" },
        { title: "Basalt", artist: "Arne Solberg", album: "Basalt", label: "Fjordline", length: "9:48", status: "streaming", service: "TIDAL", quality: "24/96" },
        { title: "Tideline", artist: "Mette Kask", album: "Fog Signal EP", label: "Driftglass", length: "8:44", status: "library", format: "FLAC 24/48" },
        { title: "ID", artist: "", status: "unidentified", heard: "1:05:15", lastChecked: "2026-09-21" },
        { title: "Harbour Lamps", artist: "Ilse Varga", album: "Fieldwork 05", label: "Fieldwork", length: "9:20", status: "streaming", service: "Qobuz", quality: "24/96" },
        { title: "Low Pressure", artist: "Pell Harrow", album: "Low Pressure", label: "Fieldwork", length: "8:58", status: "buy", store: "Bandcamp", price: "$2.00" },
        { title: "Northern Room", artist: "Soren Vik", album: "Northern Room", label: "Fjordline", length: "9:33", status: "streaming", service: "TIDAL", quality: "16/44.1" },
        { title: "Ninefold", artist: "Linnea Oyelaran", album: "Ninefold", label: "Driftglass", length: "10:05", status: "library", format: "FLAC 24/48" },
        { title: "Static Bloom", artist: "Ivo Ranta", album: "Static Bloom", label: "Pier Nine", length: "7:10", status: "buy", store: "Beatport", price: "$2.49" },
        { title: "ID", artist: "", status: "unidentified", heard: "1:41:30", lastChecked: "2026-09-21" }
      ]
    }
  ],

  /*
    Events (SPEC.md section 5). Counts on My Events and Event detail are calculated in app.js
    from the artists' releases below, never typed in.
      source "library"   in the library               -> counts as In library
      source "streaming" on Qobuz or TIDAL            -> counts as New for you
      source "buy"       sold only as a download      -> not "available", so not counted
    An artist is "in my library" if at least one of their releases is.
    Releases that also appear in a sample set keep the same status here (one source of truth):
    Undertow EP, Lagos Night, and Rift are in the library; Rift (Mara Kessel Remix), Undercurrent,
    and Slack Water are download-only; Northlight 12 and Low Orbit EP are on streaming.
    Dates are YYYY-MM (month of release).
    Mixes (step 8) draw only on releases with a track list, which are all library or streaming.
    A track already in a sample set (e.g. "Undertow (Extended Mix)", "Lagos Night") is the same
    track in a mix, so Add to library in one place shows everywhere.
  */
  artists: {
    "Mara Kessel": { genre: "Deep techno", releases: [
      { title: "Undertow EP", date: "2026-11", source: "library", format: "FLAC 16/44.1",
        tracks: [["Undertow (Extended Mix)", "8:05"], ["Undertow (Dub)", "7:20"], ["Riverbed", "6:48"]] },
      { title: "Basin", date: "2025-10", source: "library", format: "FLAC 24/48",
        tracks: [["Basin", "7:35"], ["Cold Front", "6:50"], ["Estuary", "8:12"], ["Sediment", "7:04"]] },
      { title: "Silt", date: "2024-06", source: "library", format: "FLAC 24/48",
        tracks: [["Silt", "7:22"], ["Low Water", "6:58"]] },
      { title: "Deep Field", date: "2023-03", source: "library", format: "AIFF 24/44.1",
        tracks: [["Deep Field", "8:40"], ["Parallax", "7:15"]] },
      { title: "Night Swim", date: "2026-09", source: "streaming", service: "Qobuz", quality: "24/96",
        tracks: [["Night Swim", "7:48"], ["Night Swim (Ambient Mix)", "6:30"]] },
      { title: "Afterglow Remixes", date: "2026-06", source: "streaming", service: "TIDAL", quality: "24/48",
        tracks: [["Afterglow (Okon Vale Remix)", "7:26"], ["Afterglow (Juno Ferreira Remix)", "6:44"]] }
    ] },
    "Okon Vale": { genre: "Afro house", releases: [
      // NOT "Rift (Mara Kessel Remix)": that remix is a separate Beatport-exclusive single (below).
      { title: "Rift Remixes", date: "2026-11", source: "streaming", service: "Qobuz", quality: "24/48",
        tracks: [["Rift (Sefa Lomé Remix)", "7:12"], ["Rift (Dub Mix)", "6:55"], ["Rift (Dayo Kemp Remix)", "7:40"]] },
      { title: "Rift (Mara Kessel Remix)", date: "2026-10", source: "buy" },  // Beatport exclusive
      { title: "Undercurrent", date: "2026-09", source: "buy" },              // with Juno Ferreira, Beatport
      { title: "Foundry Tapes", date: "2026-03", source: "library", format: "FLAC 24/48",
        tracks: [["Foundry Tape 1", "7:05"], ["Foundry Tape 2", "6:40"]] },
      { title: "Lagos Night", date: "2025-11", source: "library", format: "FLAC 24/48",
        tracks: [["Lagos Night", "6:30"], ["Last Light", "8:30"]] },
      { title: "Rift", date: "2025-05", source: "library", format: "FLAC 16/44.1",
        tracks: [["Rift", "7:20"]] }
    ] },
    "Halcyon Drift": { genre: "Ambient, dub", releases: [
      { title: "Weather Systems", date: "2026-11", source: "streaming", service: "TIDAL", quality: "24/96",
        tracks: [["Isobar", "6:45"], ["Pressure Front", "7:30"], ["Dew Point", "5:55"], ["Squall Line", "6:20"]] },
      { title: "Slack Water", date: "2026-07", source: "buy" },               // Bandcamp single
      { title: "Quiet Machines", date: "2026-03", source: "streaming", service: "Qobuz", quality: "24/48",
        tracks: [["Quiet Machines", "7:10"], ["Idle Hum", "6:05"]] }
    ] },
    "Teo Arkwright": { genre: "Breaks", releases: [
      { title: "Signal Path", date: "2026-08", source: "library", format: "FLAC 24/44.1",
        tracks: [["Signal Path", "5:40"], ["Crossfade", "6:02"], ["Breakbeat Theory", "5:48"]] },
      { title: "Breakline", date: "2025-04", source: "library", format: "FLAC 16/44.1",
        tracks: [["Breakline", "6:10"], ["Snare Season", "5:35"]] }
    ] },
    "Juno Ferreira": { genre: "Electro", releases: [
      { title: "Grid Lines", date: "2026-09", source: "library", format: "FLAC 24/48",
        tracks: [["Grid Lines", "6:20"], ["Vector", "5:58"]] },
      { title: "Circuit Pastoral", date: "2026-06", source: "streaming", service: "TIDAL", quality: "16/44.1",
        tracks: [["Circuit Pastoral", "6:44"], ["Copper Fields", "6:12"]] },
      { title: "Voltage Garden", date: "2025-08", source: "library", format: "FLAC 16/44.1",
        tracks: [["Voltage Garden", "6:30"], ["Relay", "5:50"]] }
    ] },
    "Sable & Finch": { genre: "Minimal", releases: [
      { title: "Low Tide Hymns", date: "2026-10", source: "streaming", service: "Qobuz", quality: "24/96",
        tracks: [["Low Tide Hymn", "7:40"], ["Shell Road", "6:25"], ["Neap", "8:05"], ["Brine", "6:50"]] }
    ] },
    // Artists on other events in the list (no mixes in M1, so no track lists)
    "Ruben Achterberg": { genre: "Techno", releases: [
      { title: "Northlight 12", date: "2026-08", source: "streaming" },
      { title: "Slow Signals", date: "2025-09", source: "library" }
    ] },
    "Dorian Pike": { genre: "Dub techno", releases: [
      { title: "Low Orbit EP", date: "2026-05", source: "streaming" },
      { title: "Perigee", date: "2024-11", source: "library" }
    ] },
    "Marrow & Moss": { genre: "Deep techno", releases: [
      { title: "Understory", date: "2026-10", source: "streaming" }
    ] },
    "Vela Ono": { genre: "Ambient", releases: [
      { title: "Slow Bloom", date: "2026-09", source: "streaming" }
    ] },
    "Cass Ridley": { genre: "Dub", releases: [
      { title: "Harbour Static", date: "2026-07", source: "streaming" }
    ] }
  },

  // My Events, San Francisco. "billing" is the order names appear on the list (headliner first).
  // "like" (similar artists only) is the library artist each event is recommended from.
  events: [
    { id: "lowtide-weekend", name: "Lowtide Weekend", date: "2027-01-23", venue: "The Foundry Hall", doors: "22:00", end: "05:00",
      billing: ["Mara Kessel", "Okon Vale", "Halcyon Drift", "Teo Arkwright", "Juno Ferreira", "Sable & Finch"],
      // Event detail lineup, in set-time order
      lineup: [
        { artist: "Halcyon Drift", stage: "Annex", time: "22:00–23:30" },
        { artist: "Okon Vale", stage: "Main Room", time: "23:30–01:00" },
        { artist: "Teo Arkwright", stage: "Annex", time: "00:00–02:00" },
        { artist: "Mara Kessel", stage: "Main Room", time: "01:00–03:00", headliner: true },
        { artist: "Sable & Finch", stage: "Annex", time: "02:00–04:00" },
        { artist: "Juno Ferreira", stage: "Main Room", time: "03:00–05:00" }
      ] },
    { id: "tessellate-label-night", name: "Tessellate Label Night", date: "2027-01-29", venue: "Studio Annex", start: "22:00", end: "04:00",
      billing: ["Mara Kessel", "Juno Ferreira"] },
    { id: "northlight-showcase", name: "Northlight Showcase", date: "2027-02-06", venue: "Pier Room", doors: "21:00",
      billing: ["Ruben Achterberg", "Dorian Pike"] },
    { id: "okon-vale-all-night", name: "Okon Vale, all night long", date: "2027-02-19", venue: "The Foundry Hall", start: "22:00", end: "06:00",
      billing: ["Okon Vale"] },
    { id: "marrow-and-moss", name: "Marrow & Moss", date: "2027-01-30", venue: "The Lantern", doors: "20:00",
      billing: ["Marrow & Moss"], like: "Mara Kessel" },
    { id: "vela-ono", name: "Vela Ono", date: "2027-02-11", venue: "Basement Nine", start: "21:00", end: "02:00",
      billing: ["Vela Ono", "Cass Ridley"], like: "Ilse Varga" }
  ]
};
