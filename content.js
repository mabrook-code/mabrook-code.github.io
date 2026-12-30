// Lists shown on the site. Edit these to add a news item, a club or a film.
const LINKS = [
  ["Google Scholar", "https://scholar.google.com/citations?user=yCRhyncAAAAJ&hl=en", '<path d="M12 3 1 9.500l11 6.500 9-5.300V17h2V9.500zM5 14v4c2 2 4.500 3 7 3s5-1 7-3v-4l-7 4z"/>'],
  ["LinkedIn", "https://www.linkedin.com/in/mabrook360", '<path d="M4 9h4v11H4zM6 3.5a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4M10 9h3.8v1.6c.6-1 1.8-1.9 3.6-1.9 3.4 0 4.6 2 4.6 5.2V20h-4v-5.400c0-1.500-.5-2.500-1.800-2.500-1.400 0-2.200 1-2.200 2.500V20h-4z"/>'],
  ["ORCID", "https://orcid.org/0009-0003-2378-2762", '<path fill-rule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20M7.300 9h1.600v7.500H7.300zM8.100 6.300a1 1 0 1 1 0 2 1 1 0 0 1 0-2M10.800 9h3.200a3.750 3.750 0 0 1 0 7.500h-3.200zm1.600 1.400v4.700H14a2.350 2.350 0 0 0 0-4.700z"/>'],
  ["GitHub", "https://github.com/mabrook-code", '<path d="M12 2a10 10 0 0 0-3.200 19.500c.5.1.7-.2.7-.5v-1.800c-2.800.6-3.400-1.200-3.400-1.200-.4-1.100-1.100-1.400-1.100-1.400-.9-.6.1-.6.1-.6 1 .1 1.500 1 1.500 1 .9 1.500 2.300 1.100 2.900.8.1-.6.4-1.100.6-1.300-2.200-.3-4.600-1.100-4.600-5 0-1.100.4-2 1-2.700-.1-.2-.4-1.200.1-2.600 0 0 .8-.3 2.700 1a9.400 9.400 0 0 1 5 0c1.900-1.300 2.700-1 2.700-1 .5 1.400.2 2.400.1 2.600.6.7 1 1.600 1 2.700 0 3.900-2.400 4.700-4.600 5 .4.3.7.9.7 1.900V21c0 .3.200.600.700.500A10 10 0 0 0 12 2"/>'],
  ["YouTube", "https://www.youtube.com/@mabrook_mohammed", '<path fill-rule="evenodd" d="M5 5h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3m5 4v6l5-3z"/>'],
  ["Email", "mailto:mkmabrook7@gmail.com", '<path d="M3 5h18v1.500l-9 6-9-6zm0 4 9 6 9-6v10H3z"/>'],
];

// Line icons: class "a" is the accent colour.
const INTERESTS = [
  ["Geospatial Analysis", '<path d="M6 12l12-5 12 5 12-5v29l-12 5-12-5-12 5zM18 7v29M30 12v29"/><path class="a" d="M24 27s-5-5-5-8.500a5 5 0 0 1 10 0c0 3.500-5 8.500-5 8.500z"/>'],
  ["Climate Change", '<circle cx="33" cy="16" r="6"/><path d="M33 3.500v3M33 25.500v3M20.500 16h3M42.500 16h3M24.200 7.200l2.100 2.100M39.700 22.700l2.100 2.100M41.800 7.200l-2.100 2.100M26.300 22.700l-2.100 2.100"/><path d="M23 36q3.500-3.500 7 0t7 0 7 0M23 43q3.500-3.500 7 0t7 0 7 0"/><path class="a" d="M7 29V9a4 4 0 0 1 8 0v20a8 8 0 1 1-8 0zM11 17v15"/><circle class="a" cx="11" cy="35.500" r="3"/>'],
  ["Natural Hazards", '<path d="M24 7l19 33H5z"/><path class="a" d="M12 31h5l3-9 5 14 4-9 2 4h5"/>'],
  ["Hydrology", '<path d="M24 5s13 14 13 23a13 13 0 0 1-26 0C11 19 24 5 24 5z"/><path class="a" d="M15 29q4.500-4 9 0t9 0"/>'],
  ["Machine Learning", '<path d="M12 12l12 12 12-12M12 36l12-12 12 12M12 15v18M36 15v18"/><g class="a"><circle cx="12" cy="12" r="4"/><circle cx="36" cy="12" r="4"/><circle cx="12" cy="36" r="4"/><circle cx="36" cy="36" r="4"/><circle cx="24" cy="24" r="4"/></g>'],
  ["Remote Sensing and GIS", '<rect x="19.500" y="4" width="9" height="10" rx="1.500"/><path d="M4 5.500h11.500v7H4zM32.500 5.500H44v7H32.500zM15.500 9h4M28.500 9h4M9.700 5.500v7M38.300 5.500v7"/><path d="M7 38l17 7 17-7"/><path class="a" d="M24 24l17 7-17 7-17-7zM15.500 27.500l17 7M32.500 27.500l-17 7"/><path class="a" d="M21 17l-3.500 5M24 17v3.500M27 17l3.500 5"/>'],
  ["Urban Resilience", '<path d="M5 34V18h10v16M15 34V8h13v26M28 34V21h12v13M20 14h3M20 20h3M20 26h3M33 27h2"/><path class="a" d="M4 40q5-4 10 0t10 0 10 0 10 0"/>'],
  ["Environmental Modeling", '<path d="M24 42V20M24 32c-9 0-14-5-14-13 9 0 14 5 14 13"/><path class="a" d="M24 25c0-9 5-15 15-16 0 10-5 16-15 16"/>'],
];

// image: a file in img/, or "" to show a lettered plate until a photo is added
const NEWS = [
  { date: "Dec 2026", title: "Won a Best Paper Award at ICCE 2026", text: "Geotechnical Engineering, for our paper on earthquake-triggered liquefaction hazard across Bangladesh", image: "icce-award.webp" },
  { date: "22 December 2026", title: "Published a Journal Article in Next Research", text: "Machine learning models that predict noise levels in heterogeneous traffic in Khulna", image: "paper-noise.webp", fit: "contain" },
  { date: "Aug 2026", title: "Completed My Thesis and Degree at KUET", text: "Climate-adjusted urban flood hazard modelling of Khulna City", image: "thesis-book.webp" },
  { date: "Apr – May 2026", title: "Joined the KUET–MIT Coastal Salinity Fieldwork", text: "Two soil sampling campaigns across southwest coastal Bangladesh", image: "fieldwork.webp", fit: "low" },
  { date: "Feb – Mar 2026", title: "Interned at RAJUK in Dhaka", text: "Development control, the Detailed Area Plan and GIS re-digitisation", image: "rajuk.webp" },
  { date: "Feb 2025", title: "Won the Documentary Competition at PLANNATION 3.0", text: "A film on overhead utility networks in Khulna City", image: "documentary-award.webp", fit: "low" },
];

// RAJUK internship slideshow: [picture in img/, heading, explanation]
const RAJUK = [
  ["rajuk-office", "At the RAJUK Office", "Rajdhani Unnayan Kartripakkha is the public authority that plans and controls development in Dhaka. I interned here from 22 February to 15 March 2026."],
  ["rajuk-uttara", "Re-digitising Uttara Sector 10", "Plot-level re-digitisation of Uttara Sector 10 in ArcGIS Pro, working with mauza (cadastral) map layers and plot numbers."],
  ["rajuk-zoning", "Zoning and Sub-Zoning in GIS", "GIS-based zoning and sub-zoning of RAJUK’s jurisdiction area for planning. This view shows sub-zones 5/2_A to 5/2_J over the Dhaka base map."],
  ["rajuk-visit", "Field Visit to Golapgram", "Our team in Golapgram, the “rose village” in Birulia, Savar, seeing the rose fields first-hand for our planning proposal."],
  ["rajuk-proposal", "The Golapgram Proposal", "Our team’s proposal to conserve 250–300 hectares of rose-farming land through land readjustment, a community land trust, transfer of development rights and payment for ecosystem services."],
  ["rajuk-presentation", "Presenting the Proposal", "The presentation session, on the slide that frames the problem: urban encroachment, ecological degradation and economic vulnerability."],
  ["rajuk-certificate", "Certificate of Achievement", "Awarded by RAJUK, under the Ministry of Housing and Public Works, for completing the internship programme."],
];

// Pages of the Golapgram proposal shown as previews: [picture in img/, caption]
const PROPOSAL = [["golapgram-1", "Cover"], ["golapgram-4", "Existing Land Use"], ["golapgram-5", "Proposed Planning Zones"]];

// Tools: [group, [[name, logo file in img/ or "" for a lettered tile], ...]]
const TOOLS = [
  ["GIS and Remote Sensing", [["ArcGIS Pro", "tool-arcgis.webp"], ["Google Earth Engine", "tool-gee.webp"], ["Google Earth Pro", "tool-earthpro.webp"], ["Google My Maps", "tool-mymaps.webp"]]],
  ["Hydraulic Modelling and CAD", [["HEC-RAS", "tool-hecras.webp"], ["AutoCAD", "tool-autocad.svg"], ["Civil 3D", "tool-civil3d.webp"]]],
  ["Programming and Statistics", [["Python", "tool-python.svg"], ["JavaScript", "tool-javascript.svg"], ["SPSS", "tool-spss.webp"], ["Microsoft Excel", "tool-excel.webp"]]],
  ["Video Editing and Design", [["Premiere Pro", "tool-premiere.webp"], ["After Effects", "tool-aftereffects.svg"], ["CapCut", "tool-capcut.webp"], ["Canva", "tool-canva.webp"]]],
  ["Writing and Presentation", [["Microsoft Word", "tool-word.webp"], ["PowerPoint", "tool-powerpoint.webp"], ["Mendeley", "tool-mendeley.svg"]]],
];

// KUET Film Society screenings: [poster in img/, film, date, note]
const SCREENINGS = [
  ["kfs-utshob-poster", "Utshob", "23 August 2025", "A film by Tanim Noor, screened in collaboration with Chorki"],
  ["kfs-daruchini-poster", "Daruchini Dwip", "22 December 2025", "Written by Humayun Ahmed and directed by Tauquir Ahmed"],
  ["kfs-bonolota-poster", "Bonolota Express", "27 June 2026", "Chapter 2 of our Chitroporbo screenings"],
];
// KUET Film Society photos: [picture in img/, caption]
const MOMENTS = [
  ["kfs-utshob", "With the team at the Utshob screening"],
  ["kfs-clubfair", "Our stall at the KUET Club Fair"],
  ["kfs-signoff", "Signing off as president"],
  ["kfs-certificate", "Certificate of Appreciation for serving as president, 2025–26"],
];

// Other roles: [logo in img/, organisation, role, dates, what I did, optional pictures [[file, caption], ...]]
const CLUBS = [
  ["logo-ca", "Chittagong Association of KUET", "President", "Aug 2025 – Aug 2026", "Organised seasonal gatherings and programmes for students from the Chattogram region.", [["ca-campfire", "With members at Campfire, September 2025"], ["ca-farewell", "Receiving a farewell crest at Campfire 2026"]]],
  ["logo-urp", "URP Association of KUET", "Assistant Research & Publication Secretary", "Apr 2024 – Aug 2025", "Organised research workshops for students of the department, together with faculty members.", [["urp-certificate", "Certificate of Recognition"], ["urp-graduation", "Receiving a crest for serving as Assistant Research & Publication Secretary"]]],
  ["logo-plannation", "PLANNATION 3.0", "Deputy Head, Design & Publications", "Feb 2025", "Produced branding, publications and promotional media for the national planning festival.", [["plannation-certificate", "Certificate of Appreciation"], ["plannation-crest", "Receiving a crest for the role"]]],
  ["logo-robotics", "CCPC Programming & Robotics Society", "General Secretary", "Jan 2019 – Jan 2020", "Arranged and led programming workshops for members.", [["ccpc-workshop", "Leading a programming workshop as General Secretary"], ["ccpc-certificate", "Certificate from the college, October 2019"]]],
];

// Each category: [name, "tall" for upright videos, films]. Each film: [YouTube id, title, picture in img/, length, optional note]
const FILMS = [
  ["Documentary", "solo", "", [
    ["kHKcZbOymAQ", "Unplanned Overhead Utility Networks in Khulna City", "documentary-team", "5:58", "Champion of the documentary competition at PLANNATION 3.0. It looks at the overhead utility networks of Khulna City and how underground cabling could support safer, more sustainable infrastructure. In Bangla."],
  ]],
  ["Short Films", "duet", "", [
    ["SC_3Un1U82k", "Mirage", "film-mirage", "7:25", "Thriller for KUET URP Night 2023, directed, shot and edited with Ahmed Al Shifat"],
    ["F6MrcFEl8WM", "Echoes of the Mind", "film-echoes", "0:51"],
    ["KcYChl65FGk", "Random Frames", "film-frames", "1:22", "A montage of unplanned moments"],
  ]],
  ["Rag Tour 2026", "series", "A five-part travel series from the KUET URP batch tour", [
    ["X-8UWmrPMKA", "Sajek Valley", "film-rag1", "1:25", "Episode 1"],
    ["KQRCOwWoI1c", "Sailing to Saint Martin", "film-rag2", "1:08", "Episode 2"],
    ["A_kCo0mR0Ak", "An Evening in Saint Martin", "film-rag3", "1:30", "Episode 3"],
    ["M-kMkpBqiUk", "Cycling Around the Island", "film-rag4", "1:04", "Episode 4"],
    ["tYSPhdNWQ_w", "Exploring Rangamati", "film-rag5", "1:13", "Episode 5"],
  ]],
  ["Travel", "four", "", [
    ["eJZLODDEkFc", "Lost in Tanguar Haor", "film-tanguar", "3:45", "Sunamganj, 2025"],
    ["KT5mvx5Jl4A", "Sundarban Tour 2023", "film-sundarban23", "4:01"],
    ["Kxavr0Brlec", "Sundarban Tour 2022", "film-sundarban22", "2:00"],
    ["wvW_gz2hgiQ", "Golden Hour at Cox’s Bazar", "film-coxsbazar", "1:21"],
  ]],
  ["Campus Life", "mosaic", "", [
    ["dMZpBrO0yFw", "Epilogue: My Last Semester at KUET", "film-epilogue", "2:32"],
    ["jBD1diTRwsY", "KUET in Rain", "film-rain", "2:30"],
    ["8PfaopyMcRw", "Winter Morning x KUET", "film-winter", "1:18"],
    ["x3EFBxNsep4", "URP Night 2023 in a Minute", "film-urpnight", "1:16"],
    ["-B5TgmXxEus", "University Day Rally 2023", "film-rally", "2:17"],
  ]],
];
