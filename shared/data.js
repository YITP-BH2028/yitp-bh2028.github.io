// Shared canonical content for all 5 design concepts (Draft Mockup for SAC Review)
// Source: Overleaf proposal draft (main.tex) + Dec 2026 SAC emails & meeting notes.
// Front-page copy is intentionally concise (~180-250 words total); full detail lives in inner tabs.

window.YITP2028 = {
  meta: {
    seriesLabel: "YITP Long-Term Workshop 2028",
    programTitle: "The Origins and Evolution of Massive Black Holes and Galaxies",
    programTitleHtml: '<span class="nw">The Origins</span> <span class="nw">and Evolution</span><br class="d-br"> <span class="nw">of Massive Black Holes</span> <span class="nw">and Galaxies</span>',
    shortTitle: "Massive Black Holes & Galaxies 2028",
    ykisCode: "YKIS 2028",
    ykisTitle: "Black Holes & Galaxies",
    ykisSubtitle: "From Cosmic Dawn to the Present Day",
    datesLongTerm: "October 23–November 24, 2028",
    datesLongTermShort: "Oct 23–Nov 24, 2028",
    datesYkis: "November 6–10, 2028",
    datesYkisShort: "Nov 6–10, 2028",
    venueShort: "Yukawa Institute for Theoretical Physics (YITP), Kyoto University",
    venueFull: "Panasonic Auditorium, Yukawa Hall, Yukawa Institute for Theoretical Physics, Kyoto University, Kitashirakawa Oiwakecho, Sakyo-ku, Kyoto 606-8502, Japan",
    overviewSummary: "This five-week residential program at Kyoto University brings theorists and observers together during Kyoto's autumn season to study how early massive black holes and galaxies formed and evolved. Four discussion-led residential weeks frame the central Yukawa International Seminar (YKIS 2028), with shared desks at YITP and partial stay support available upon request.",
    contactEmail: "mbh2028 [at] yukawa.kyoto-u.ac.jp (placeholder)"
  },

  formatOverview: {
    summary: "Modeled in the spirit of long-term residential programs such as KITP, the five-week program pairs four weeks of small-group collaboration with the Yukawa International Seminar (YKIS 2028) at its center.",
    pillars: [
      {
        label: "Weeks 1, 2, 4 & 5",
        title: "Residential Mini-Workshops",
        detail: "Small-group stays (roughly 10–20 active visitors per week) with one or two short morning talks, afternoon tea gatherings, shared desks at Yukawa Hall, and ample open discussion time."
      },
      {
        label: "Week 3 (Nov 6–10, Tentative)",
        title: "YKIS 2028 Symposium",
        detail: "A five-day international symposium anchoring the program. Combines invited reviews by senior leaders with shorter talks by rising researchers and early-career scientists, leaving generous time for posters and discussion."
      },
      {
        label: "Open Participation & Support",
        title: "Stays & Travel Support",
        detail: "Open to international applications beyond direct invitations. Stays of two weeks or longer are strongly encouraged, with limited accommodation or travel support available upon request."
      }
    ]
  },

  weeks: [
    {
      num: "01",
      label: "Week 1",
      dates: "Oct 23–27",
      type: "residential",
      title: "Supermassive Black Hole and First Galaxy Formation",
      leads: "E. Choi, Z. Haiman, K. Omukai (TBC)",
      focus: "Pop III stars, light-to-heavy black hole seed pathways, early halo assembly, and the physics setting the initial mass function of early stars and black holes."
    },
    {
      num: "02",
      label: "Week 2",
      dates: "Oct 30–Nov 3",
      type: "residential",
      title: "Little Red Dots",
      leads: "J. Greene, Y. Harikane (TBC)",
      focus: "Compact, intensely red early-universe sources revealed by JWST: physical emission mechanisms, gas accretion versus dense stellar models, host environments, and their rapid cosmic evolution."
    },
    {
      num: "03",
      label: "Week 3",
      dates: "Nov 6–10",
      type: "ykis",
      title: "YKIS 2028: Black Holes & Galaxies",
      subtitle: "From Cosmic Dawn to the Present Day",
      leads: "K. Inayoshi, X. Fan, K. Ioka (TBC)",
      focus: "The central five-day international symposium connecting JWST deep fields, ALMA gas kinematics, early Roman Space Telescope results, and next-generation theoretical models."
    },
    {
      num: "04",
      label: "Week 4",
      dates: "Nov 13–17",
      type: "residential",
      title: "High-Redshift Galaxies",
      leads: "S. Fujimoto, P. Oesch, R. Schneider (TBC)",
      focus: "Bright galaxies at z > 10, elevated star-formation efficiency, anomalous nitrogen enrichment, dust and ISM evolution, and the drivers of cosmic reionization."
    },
    {
      num: "05",
      label: "Week 5",
      dates: "Nov 20–24",
      type: "residential",
      title: "AGN, Gravitational Waves, and Transient Events",
      leads: "K. Hotokezaka, W. Lu, M. Shibata (TBC)",
      focus: "Time-domain AGN variability and high-redshift TDEs in the Roman and Rubin era, super-Eddington accretion dynamics, and massive black hole mergers for LISA, TianQin, and Taiji."
    }
  ],

  sciencePillars: [
    {
      id: "01",
      title: "Early Black Hole Seeds & Co-Evolution",
      lead: "JWST has pushed direct observations back to a few hundred million years after the Big Bang, uncovering galaxies brighter than standard predictions and black holes already exceeding millions of solar masses.",
      body: "Reconciling these early systems with theoretical growth limits raises central questions about seed formation channels, super-Eddington accretion, feedback, and how central black holes and host galaxies regulate one another."
    },
    {
      id: "02",
      title: "Little Red Dots & Early Growth Phases",
      lead: "A populous class of compact, red early-universe sources shows spectral properties distinct from classical active galactic nuclei and appears concentrated within a narrow span of cosmic time.",
      body: "Whether Little Red Dots represent an obscured, rapidly accreting stage of massive black hole growth or a broader physical phenomenon remains open. Resolving their nature is central to mapping early black hole demographics."
    },
    {
      id: "03",
      title: "First Stars, Chemical Anomalies & Reionization",
      lead: "Deep spectroscopy of early galaxies is revealing high star-formation efficiency, unusual nitrogen-to-oxygen abundance ratios, and compact morphologies rarely seen in the local universe.",
      body: "These chemical and structural signatures challenge standard models of early star formation, stellar evolution, heavy-element enrichment, and ionizing-photon escape during reionization."
    },
    {
      id: "04",
      title: "Time-Domain & Multi-Messenger Frontiers",
      lead: "By autumn 2028, deep JWST archives will be joined by wide-field time-domain observations from the Nancy Grace Roman Space Telescope alongside ongoing multi-wavelength surveys.",
      body: "Combining AGN variability and high-redshift tidal disruption events with forecasts for LISA, TianQin, and Taiji opens a complementary view of accretion physics, nuclear star clusters, and massive black hole mergers."
    }
  ],

  topicsList: [
    "Supermassive black hole formation and growth",
    "First galaxies and stars",
    "Little Red Dots and seed black holes",
    "Accretion dynamics and feedback",
    "Observations of the early universe (JWST, ALMA, Roman)",
    "Transient phenomena and gravitational waves"
  ],

  ykisProgram: {
    intro: "YKIS 2028 takes place during the third week of the program (tentatively November 6–10, 2028) at Panasonic Auditorium, Yukawa Hall. The daily schedule leaves generous room for coffee-break discussion and poster sessions.",
    tiers: [
      {
        slot: "Invited Review & Frontier Talks",
        count: "~15 speakers (3 per day)",
        length: "30 min + 10 min Q&A",
        desc: "Broad syntheses and major new results from established leaders across theory, simulations, and multi-wavelength observations."
      },
      {
        slot: "Rising-Leader & Contributed Talks",
        count: "~15–20 speakers (3–4 per day)",
        length: "20 min + 5–10 min Q&A",
        desc: "Focused talks highlighting early-career faculty, senior postdocs, and breaking results from recent JWST, ALMA, and Roman cycles."
      },
      {
        slot: "Posters & Open Discussion",
        count: "Daily dedicated blocks",
        length: "Extended breaks + poster hour",
        desc: "Structured around a ~16:00 finish so attendees can continue technical discussions informally in the Yukawa Hall lounge and around Kyoto."
      }
    ],
    speakerPlaceholders: [
      { slot: "Invited Speaker 01 (TBC)", topic: "Early Black Hole Seeds & Formation Channels", status: "Placeholder (SAC review)" },
      { slot: "Invited Speaker 02 (TBC)", topic: "JWST Spectroscopy of High-Redshift AGN", status: "Placeholder (SAC review)" },
      { slot: "Invited Speaker 03 (TBC)", topic: "Physical Nature of Little Red Dots", status: "Placeholder (SAC review)" },
      { slot: "Invited Speaker 04 (TBC)", topic: "Bright Galaxies at z > 10 & UV Luminosity Functions", status: "Placeholder (SAC review)" },
      { slot: "Invited Speaker 05 (TBC)", topic: "Chemical Enrichment & Nitrogen-Enhanced Systems", status: "Placeholder (SAC review)" },
      { slot: "Invited Speaker 06 (TBC)", topic: "Super-Eddington Accretion & Radiative Feedback", status: "Placeholder (SAC review)" },
      { slot: "Invited Speaker 07 (TBC)", topic: "ALMA & Multi-Wavelength Host Galaxy Co-Evolution", status: "Placeholder (SAC review)" },
      { slot: "Invited Speaker 08 (TBC)", topic: "High-Redshift TDEs, Roman & Space GW Mergers", status: "Placeholder (SAC review)" }
    ],
    speakerDisclaimer: "Invited speaker nominations are currently being collected across the Scientific Advisory Committee. Final invitations will balance established leaders with emerging results from upcoming JWST and Roman cycles."
  },

  visitKyoto: {
    intro: "YITP sits in Kitashirakawa at the foot of the Higashiyama hills in northeastern Kyoto. Late October through November brings crisp weather and peak autumn foliage across neighboring gardens, temples, and campus walkways.",
    cards: [
      {
        title: "Workspace & Daily Rhythm",
        text: "Residential visitors receive shared office space, desks, whiteboards, and Wi-Fi at Yukawa Hall, with Panasonic Auditorium and open lounge areas available for spontaneous working groups."
      },
      {
        title: "Financial & Stay Support",
        text: "Limited accommodation support and partial travel assistance are available upon request, with priority for participants staying two weeks or longer and for early-career researchers."
      },
      {
        title: "Autumn Accommodation Notice",
        text: "November is peak autumn foliage (koyo) season in Kyoto, and hotels fill early. Confirmed participants are encouraged to arrange lodging well in advance; local guidance will be shared upon acceptance."
      },
      {
        title: "Families Welcome",
        text: "Longer stays of two to five weeks are encouraged, and accompanying family members are warmly welcome. Information on family-friendly neighborhoods and short-term housing in Sakyo-ku will be provided."
      }
    ],
    landmarks: [
      { name: "YITP (Yukawa Hall)", note: "North Campus, Kyoto University (Venue)" },
      { name: "Yoshida Mountain & Shrine", note: "10 min walk: wooded paths and autumn views" },
      { name: "Philosopher's Path & Ginkaku-ji", note: "15–20 min walk: canal walk lined with maples" },
      { name: "Nanzen-ji & Eikan-do", note: "25 min walk or short bus: historic autumn gardens" }
    ]
  },

  committees: {
    sacNote: "Draft roster from proposal preparation (to be confirmed).",
    sac: [
      { name: "Kohei Inayoshi", affil: "YITP, Kyoto University", role: "Chair" },
      { name: "Kunihito Ioka", affil: "YITP, Kyoto University", role: "" },
      { name: "Masaru Shibata", affil: "AEI / YITP, Kyoto University", role: "" },
      { name: "Ena Choi", affil: "University of Seoul", role: "" },
      { name: "Xiaohui Fan", affil: "University of Arizona", role: "" },
      { name: "Seiji Fujimoto", affil: "University of Toronto", role: "" },
      { name: "Jenny Greene", affil: "Princeton University", role: "" },
      { name: "Zoltán Haiman", affil: "ISTA", role: "" },
      { name: "Yuichi Harikane", affil: "Kyoto University", role: "" },
      { name: "Kenta Hotokezaka", affil: "University of Tokyo", role: "" },
      { name: "Tomoya Kinugawa", affil: "Shinshu University", role: "" },
      { name: "Wenbin Lu", affil: "UC Berkeley", role: "" },
      { name: "Hirofumi Noda", affil: "Tohoku University", role: "" },
      { name: "Pascal Oesch", affil: "University of Geneva", role: "" },
      { name: "Kazuyuki Omukai", affil: "Tohoku University", role: "" },
      { name: "Raffaella Schneider", affil: "Sapienza University of Rome", role: "" }
    ],
    locNote: "Tentative Local Organizing Committee (TBC).",
    loc: [
      { name: "Kohei Inayoshi", affil: "YITP (Chair)" },
      { name: "Kunihito Ioka", affil: "YITP" },
      { name: "Masaru Shibata", affil: "YITP" },
      { name: "Shinji Mukohyama", affil: "YITP" },
      { name: "Atsushi Taruya", affil: "YITP" },
      { name: "Kohta Murase", affil: "Penn State / YITP" },
      { name: "Kenta Hotokezaka", affil: "U. Tokyo" },
      { name: "Takashi Hosokawa", affil: "Kyoto U." },
      { name: "Keiichi Maeda", affil: "Kyoto U." },
      { name: "Yuichi Harikane", affil: "Kyoto U. (YKIS SOC)" },
      { name: "Takahiro Tanaka", affil: "Kyoto U. (YKIS SOC)" }
    ]
  },

  timelineDates: [
    { date: "Spring 2027 (Target)", event: "First Announcement & Registration Opens" },
    { date: "Early 2028 (TBC)", event: "Application Deadline for Stay Support" },
    { date: "Summer 2028 (TBC)", event: "YKIS 2028 Contributed Abstract Deadline" },
    { date: "Oct 23–Nov 24, 2028", event: "Five-Week Residential Program at YITP" },
    { date: "Nov 6–10, 2028", event: "YKIS 2028 International Symposium" }
  ]
};
