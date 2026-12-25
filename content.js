/* =====================================================================
   CONTENT.JS  —  ALL EDITABLE TEXT OF THE WEBSITE
   ---------------------------------------------------------------------
   How to edit:
   • Change only the text between quotes "..." .
   • <b>word</b> makes a word bold.  <br> makes a new line.
   • Images: write the file name WITHOUT extension, e.g. "MAIN_Logo".
     The site automatically finds .png, .jpg or .jpeg inside /Source.
     (GitHub is case-sensitive: "MAIN_Logo" is not "main_logo".)
   • To ADD an item (certificate, project, card...): copy one whole
     block { ... }, paste it after the last one, put a comma between
     blocks, and change the texts.
   • Empty text "" = left blank on purpose (you fill it later).

   Sections in this file:
     1. SITE        – contacts, links, CV
     2. MENU        – menu items
     3. SOLUTIONS   – the 4 solutions (Main page)
     4. PROJECTS    – key projects (Main page + project page)
     5. CERTIFICATES
     6. STORY       – storyteller chapters (texts, images, media)
   ===================================================================== */


/* =====================================================================
   1. SITE
   ===================================================================== */
const SITE = {
  name: "PAYAM FAHEMI",
  logo: "MAIN_Logo",
  cv: "Source/MAIN_CV.pdf",
  location: "Milan (MI), Italy",
  email: "fahemipayam@gmail.com",
  linkedin: "https://www.linkedin.com/in/payamfahemi",
  youtube: "https://www.youtube.com/@AtelierPayamFahemi",
  copyright: "© 2026 Payam Fahemi Milan IT"
};


/* =====================================================================
   2. MENU   (same menu on every page)
   ===================================================================== */
const MENU = [
  { label: "Home",         href: "index.html#home" },
  { label: "About me",     href: "index.html#about" },
  { label: "Solution",     href: "index.html#solutions" },
  { label: "Key projects", href: "index.html#key-projects" }
];


/* =====================================================================
   3. SOLUTIONS  (Main page — the floating network)
   ===================================================================== */
const SOLUTIONS = [
  {
    label: "BIM Automation",
    intro: "Automating repetitive BIM tasks through scripting and parametric workflows, reducing manual effort and standardizing outputs across disciplines.",
    tools: ["DYNAMO", "PYREVIT", "PYTHON"],
    problem: "Repetitive manual tasks consume valuable project time, while manual data handling increases the risk of inconsistencies between BIM models, project documentation, schedules, and deliverables.",
    result: "By leveraging Dynamo, pyRevit, Python, and other automation tools, repetitive workflows can be automated, data synchronization improved, and consistency maintained across BIM models and project documentation, reducing errors while increasing efficiency."
  },
  {
    label: "AI-Assisted Design",
    intro: "Leveraging AI tools to accelerate design exploration, generate photorealistic visualizations, and streamline documentation workflows.",
    tools: ["CLAUDE", "CHATGPT", "KREA"],
    problem: "Traditional design exploration, visualization, and documentation workflows are often time-consuming, requiring multiple iterations across different software while repetitive production tasks slow project delivery.",
    result: "Leveraging AI tools accelerates concept development, generates high-quality photorealistic visualizations, and streamlines documentation workflows, enabling faster design iterations, improved communication, and more efficient project delivery."
  },
  {
    label: "Data & Coordination",
    intro: "Structuring BIM data for interoperability, rule-based model checking and live reporting dashboards for project stakeholders.",
    tools: ["IFC", "IDS", "POWER BI", "SOLIBRI", "NAVISWORKS"],
    problem: "Poorly structured BIM data and inconsistent information standards reduce interoperability, hinder automated quality control, and make project reporting time-consuming and unreliable.",
    result: "Structuring BIM data using standardized information requirements enables seamless interoperability, rule-based model checking, and live reporting dashboards, improving data quality, project transparency, and informed decision-making."
  },
  {
    label: "Visualization Pipeline",
    intro: "Building end-to-end visualization workflows from BIM model to photorealistic render, integrating AI post-processing for final outputs.",
    tools: ["REVIT-RENDER", "PHOTOSHOP-MARK UP", "CHATGPT"],
    problem: "Architectural visualization workflows often require multiple disconnected software platforms, repetitive file transfers, and extensive manual post-processing, resulting in longer production times and inconsistent outputs.",
    result: "An end-to-end visualization workflow seamlessly transforms BIM models into photorealistic renders, integrating AI-assisted post-processing to accelerate production, enhance visual quality, and ensure consistent deliverables."
  }
];


/* =====================================================================
   4. PROJECTS  (Key projects)
   ---------------------------------------------------------------------
   embed : an .html file inside /Source shown in the white hatched
           square (e.g. "Source/KEYPROJECT_01.html"). Until the file
           exists, the hatch pattern is shown.
   workflow : steps shown on the "+ See the project" page.
   ===================================================================== */
const PROJECTS = [
  {
    id: "01",
    title: "HOSPITAL LAYOUT STUDY",
    tools: "REVIT DYNAMO PYTHON JSON CLAUDE",
    embed: "Source/KEYPROJECT_03.html",
    challenge: "Early hospital planning means fitting a complex programme into a given building while keeping related departments close together. Done by hand, it's slow, it yields only a few options, and it's hard to show which layout works best.",
    solution: "I built a generative design workflow that links the building programme, the department relationships and the building mass directly in Revit. The tool generates many layout options automatically, scores each one against the planning rules, and turns the chosen option back into a Revit model, ready for design development.",
    workflow: [
      { title: "Extract",  text: "The building programme, the relationship matrix and the building mass are read straight from Excel and Revit: functions, areas, colours, adjacencies and floor outlines, all in one dataset.", image: "" },
      { title: "Generate", text: "A structural grid is laid over every floor, and the functions are placed cell by cell following the planning rules. Generative Design then produces and scores hundreds of options.", image: "" },
      { title: "Build",  text: "The chosen option is built back in Revit as Areas, Rooms, grids and colour-coded plans, ready for review and design development.", image: "" }
    ]
  },
  {
    id: "02",
    title: "CODE CRAFTED ROOM SHEET",
    tools: "DYNAMO PYTHON HTML CSS",
    embed: "Source/KEYPROJECT_02.html",
    challenge: "Room data was scattered across multiple Revit schedules with no unified, printable output per room - coordinators had to manually compile information for each space.",
    solution: "A fully automated pipeline that generates one formatted A4 PDF for each room, using live data directly from the Revit model. Dynamo extracts the room information, while a Python node structures the data into an HTML file and saves it to a designated directory. The HTML files are then converted into individually formatted PDF sheets, creating a complete and automated room documentation workflow.",
    workflow: [
      { title: "Extract", text: "Dynamo collects every room in the model through All Elements of Category and reads its parameters live from Revit, so no manual schedule exports are needed.", image: "" },
      { title: "Generate", text: "A Python node organises each room's data into a formatted HTML page and saves one file per room to a set folder.", image: "" },
      { title: "Build", text: "Each HTML file is converted into its own formatted A4 PDF sheet, which gives a full set of room documentation ready to print or share.", image: "" }
    ]
  },
  {
    id: "03",
    title: "PHOTOREALISTIC RENDER PIPELINE",
    tools: "REVIT-RENDER PHOTOSHOP-MARKUP CHATGPT",
    embed: "Source/KEYPROJECT_01.html",
    challenge: "Raw Revit renders are accurate in geometry but flat and lifeless, while traditional photorealistic visualization requires heavy software, long render times and extensive post-production for every view.",
    solution: "A three-step AI-assisted pipeline that keeps the BIM model as the single source of truth. A raw render is exported directly from Revit; in Photoshop, flat colour zones mark up the image as visual instructions for the AI - vegetation, landscape, paving and materials. The markup and a structured prompt are then given to ChatGPT, which generates the final photorealistic render while preserving the exact architecture, camera and proportions of the model.",
    workflow: [
      { title: "Export", text: "A raw render is exported straight from the Revit model. The BIM model remains the single source of truth for geometry, camera and proportions.", image: "" },
      { title: "Mark up", text: "In Photoshop, flat colour zones are painted over the render as visual instructions for the AI. Each colour marks vegetation, landscape, paving or materials.", image: "" },
      { title: "Generate", text: "The marked-up image and a structured prompt go to ChatGPT. It produces the final photorealistic render and keeps the exact architecture and viewpoint of the model.", image: "" }
    ]
  }
];


/* =====================================================================
   5. CERTIFICATES
   ---------------------------------------------------------------------
   image : file name in /Source (horizontal or vertical — it adapts).
   ===================================================================== */
const CERTIFICATES = [
  {
    title: "Autodesk Cert. Prof. in BIM Management for Building Design",
    text: "Demonstrate the knowledge on a variety of project typologies which include multidisciplinary project design, management, and collaboration; quality assurance; and toolset expertise.",
    hours: "7 hr. 30 min.",
    issuer: "Autodesk",
    year: "2026",
    image: "CERTIFICATE_BIM Management for Building"
  },
  {
    title: "BUILDING SMART - FOUNDATION",
    text: "Demonstrates knowledge and complete mastery of the fundamentals of OpenBIM.",
    hours: "16 h",
    issuer: "BuildingSMART International",
    year: "2025",
    image: "CERTIFICATE_BIM Foundation"
  },
  {
    title: "CDE MANAGER",
    text: "Demonstrates the verified technical skills, knowledge, and experience of the figure to configure, manage, and secure a Common Data Environment (CDE / ACDat) in Building Information Modeling (BIM) projects.",
    hours: "8 h",
    issuer: "CEPAS",
    year: "2026",
    image: "CERTIFICATE_CDE Manager"
  },
  {
    title: "BIM MANAGER - SECOND MASTER'S DEGREE",
    text: "Information management across the project lifecycle, WBS development, clash detection, project validation, tenders/procurement, and construction progress tracking. Coordination across architectural, structural, mechanical, and electrical disciplines, plus structural, energy, and acoustic analyses.  Cost estimating, quantity surveying (cost planning, commercial/cost management, risk management), financial analysis, and regulatory compliance.",
    hours: "1 Year",
    issuer: "Politecnico di Milano (Scuola Master Fratelli Pesenti)",
    year: "2020",
    image: "CERTIFICATE_BIM Manager"
  },
];


/* =====================================================================
   6. STORY  (Storyteller page)
   ---------------------------------------------------------------------
   Chapters I–III: the icons first appear scattered on the page.
   Scrolling (or clicking an icon) brings each item to the left with
   its text; the other icons line up on the right.

   Item fields (all optional except icon or label):
     icon    : image in /Source, e.g. "storyteller/ch1-palette.png"
     label   : a word instead of an icon, e.g. "Geometry!"
     at      : [x, y] where it floats at first (% of the page width / height)
     size    : icon width (default 6 = 6% of the page width)
     motion  : "bounce" | "tilt" | "toss" | "float" | "spin" | "pulse" | "draw"
     year, title, heading, text, small : the texts (bold allowed with <b>)
     grade   : { score: "108", of: "110" }
     lines   : ["line", "line"]            → simple list
     checks  : [{ title, text, see }]      → list with green checkmarks
     link    : { label: "↗", url: "https://..." }
     see     : { label: "+ See thesis", media: [ ... ] }
               media = images (.jpg/.png), web pages (.html), videos (.mp4)
               or YouTube links. The navy box opens ONLY when clicked.
               A media entry can also be { src: "...", title: "...", text: "..." }
               → the title/text replace the item's title/text while shown.

   Chapter IV: "gallery" is the order of projects and quotations.
     project : name   year, firm, role, image, text (description)
     size    : "L" | "M" | "S" | "XS"     side : "left" | "right" | "center"
     more    : extra images shown with the description
     list    : skills list (listTitle above it)
     quote   : a quotation between the projects
   ===================================================================== */
const STORY = {
  intro: {
    title: "STORYTELLER",
    text: "A journey shaped by <b>places</b>, <b>people</b>, <b>experiences</b>, and the constant desire to <b>learn</b>."
  },

  chapters: [
    /* ---------- CHAPTER I ---------- */
    {
      title: "LIFE BACK HOME",
      roman: "I",
      subtitle: "Roots are the facts that shaped my decisions and mindset.",
      items: [
        {
          icon: "storyteller/ch1-palette.png", at: [33, 52], size: 6, motion: "tilt",
          heading: "It all began with a passion for <b>drawing &amp; painting</b>.",
          text: "Discovered my passion for drawing by my loving parents, I started from the early age to learn how to draw and paint.",
          see: { label: "+ See some of my paintings", media: ["storyteller/ch1-painting-01.jpg", "storyteller/ch1-painting-02.jpg","storyteller/ch1-painting-03.jpg", "storyteller/ch1-painting-04.jpg", "storyteller/ch1-painting-05.jpg", "storyteller/ch1-painting-06.jpg", "storyteller/ch1-painting-07.jpg", "storyteller/ch1-painting-08.jpg", "storyteller/ch1-painting-09.jpg"]}
        },
        {
          label: "Geometry!", at: [47, 22], motion: "geometry",
          heading: "<b>Geometry!</b>",
          text: "I loved it always.<br>Combined with passion to drawing led me to choose <b>Architecture</b> at the university."
        },
        {
          icon: "storyteller/ch1-basketball.jpg", at: [56, 74], size: 4.4, motion: "bounce",
          heading: "<b>Basketball</b> is my favourite sport to play.",
          text: "I still play basketball at my free time and I was point guard at the university team in <b>Isfahan</b>."
        },
        {
          icon: "storyteller/ch1-graduation-cap.jpg", at: [66, 18], size: 7, motion: "toss",
          year: "2009",
          title: "Bachelor’s Degree<br>Architecture",
          text: "I graduated from Azad University of Isfahan, earning an honours distinction in my third year. My thesis was PREFABRICATED HOUSING SYSTEM; A house assembled from moulded glass-fibre reinforced concrete panels on a 1200 mm grid – bolted, not built, and able to move.",
          see: { label: "+ See thesis", media: ["storyteller/ch1-thesis-01.jpg", "storyteller/ch1-thesis-02.jpg", "storyteller/ch1-thesis-03.jpg", "storyteller/ch1-thesis-04.jpg", "storyteller/ch1-thesis-05.jpg", "storyteller/ch1-thesis-06.jpg", "storyteller/ch1-thesis-07.jpg", "storyteller/ch1-thesis-08.jpg", "storyteller/ch1-thesis-09.jpg", "storyteller/ch1-thesis-10.jpg", "storyteller/ch1-thesis-11.jpg", "storyteller/ch1-thesis-12.jpg", "storyteller/ch1-thesis-13.jpg", "storyteller/ch1-thesis-14.jpg", "storyteller/ch1-thesis-15.jpg", "storyteller/ch1-thesis-16.jpg"]}
        }
      ],
      end: { text: "I decided to study abroad.", goto: "+ Go to Chapter II" }
    },

    /* ---------- CHAPTER II ---------- */
    {
      title: "IMMIGRATION",
      roman: "II",
      subtitle: "Immigration was the turning point of my life.",
      items: [
        {
          icon: "storyteller/ch2-italian-book.jpg", at: [41, 22], size: 13, motion: "float",
          title: "Italian Language.",
          heading: "First step!",
          text: "To obtain a visa and secure university admission, I had to pass the Italian language examination at the Italian Embassy."
        },
        {
          icon: "storyteller/ch2-military-service.png", at: [64, 56], size: 10, motion: "float", round: true,
          title: "Military service.",
          heading: "Second step!",
          text: "I had to complete a major commitment:<br>nearly two years of mandatory military service."
        }
      ],
      end: { text: "First landing, Parma.", goto: "+ Go to Chapter III" }
    },

    /* ---------- CHAPTER III ---------- */
    {
      title: "STUDY ABROAD",
      roman: "III",
      subtitle: "Studying abroad opened the door, and BIM gave me the key.",
      items: [
        {
          icon: "storyteller/ch3-unipr.png", at: [19, 34], size: 5.6, motion: "spin",
          year: "2017",
          title: "Master’s Degree",
          text: "I graduated from <b>University of Parma</b>.",
          small: "University of Parma, Department of<br>Civil Engineering &amp; Architecture",
          grade: { score: "108", of: "110" },
          see: { 
             label: "+ See thesis",
             media: [
               { src: "storyteller/ch3-uni-thesis-01-1.png", title: "Transfiguration of Patterns", text: "A new residential district for the former Rossi & Catelli industrial area in Parma. Its layout is drawn from the Roman centuriation, the grid that once divided the land around the city."},
               { src: "storyteller/ch3-uni-thesis-01-2.jpg", title: "The Site Today", text: "About 30% of the planned floor area is already built, with residences by Cino Zucchi and Jo Coenen and social housing by Costi & Melli. The project completes what remains."},
               { src: "storyteller/ch3-uni-thesis-01-3.jpg", title: "Ex Rossi & Catelli from Above", text: "A former factory site between Sidoli and Budellungo streets, in Parma's Lubiana district, where the industrial use no longer fit the homes around it."},
               { src: "storyteller/ch3-uni-thesis-01-4.jpg", title: "Roman Land Division", text: "The Roman grid still survives in today's streets around Parma, such as Budellungo and Casa Bianca. The red dashed lines trace where the rest of the grid likely ran."},
               { src: "storyteller/ch3-uni-thesis-01-5.jpg", title: "Two Directions of Growth", text: "The Lubiana district grew along two directions: square to the Via Emilia (yellow) and along the Roman grid (orange)."},
               { src: "storyteller/ch3-uni-thesis-01-6.jpg", title: "The Via Emilia's Influence", text: "The buildings along the Roman road follow its direction, while the district behind them follows the centuriation."},
               { src: "storyteller/ch3-uni-thesis-01-7.jpg", title: "Extracted Pattern", text: "Two grids that differ by 8°, one from the Via Emilia and one from the centuriation, become the main concept, scaled down to fit the site."},
               { src: "storyteller/ch3-uni-thesis-01-8.jpg", title: "Urban Open Spaces", text: "The parks, green areas, sports fields and parking around the study zone."},
               { src: "storyteller/ch3-uni-thesis-01-9.jpg", title: "Urban Facilities", text: "Residential edges, mixed residential–commercial fronts and commercial areas around the site."},
               { src: "storyteller/ch3-uni-thesis-01-10.jpg", title: "Transit Linkages", text: "The suburban road of 1880, the Roman-age district road, and the neighbourhood and local streets that lead to the site."},
               { src: "storyteller/ch3-uni-thesis-01-11.jpg", title: "Sun Path", text: "Summer and winter solstice paths over the site, used to place and orient the buildings."},
               { src: "storyteller/ch3-uni-thesis-01-12.jpg", title: "Prevailing Wind", text: "The wind direction for each month and its yearly average, with a mean speed of about 4 knots."},
               { src: "storyteller/ch3-uni-thesis-01-13.jpg", title: "Quantitative Analysis", text: "Of the 38,300 m² of residential floor area allowed by the plan, about 21,000 m² are still to be built."},
               { src: "storyteller/ch3-uni-thesis-01-14.jpg", title: "Engagement Points", text: "The site meets the city at its side residential streets (red), while green buffers to the north and south filter noise and pollution."},
               { src: "storyteller/ch3-uni-thesis-01-15.jpg", title: "Dominant Axes", text: "Scaled down to the site, the Roman grid gives two dominant perpendicular axes that split the area into four parts."},
               { src: "storyteller/ch3-uni-thesis-01-16.jpg", title: "Roman Perpendicular Axes", text: "Like a Roman town's two main streets, the decumanus and cardo, two crossing axes set out the basic division of the site."},
               { src: "storyteller/ch3-uni-thesis-01-17.jpg", title: "Four Areas", text: "The two axes divide the site into four zones, which guide where and how to build."},
               { src: "storyteller/ch3-uni-thesis-01-18.jpg", title: "Two Grids Merged", text: "A base grid follows the Via Emilia and an upper grid follows the centuriation. They are 8° apart, and together they set the direction and position of the new buildings."},
               { src: "storyteller/ch3-uni-thesis-01-19.jpg", title: "Placing the Buildings", text: "Eight separate buildings are placed where the two grids meet, to keep views open between them."},
               { src: "storyteller/ch3-uni-thesis-01-20.jpg", title: "Floors Rotated by 8°", text: "Alternate floors switch between the two grids, so each building twists by 8° as it rises."},
               { src: "storyteller/ch3-uni-thesis-01-21.jpg", title: "Visual Connection", text: "Gaps between and through the buildings keep long views open across the whole site."},
               { src: "storyteller/ch3-uni-thesis-01-22.jpg", title: "Connectivity", text: "Buildings grouped around the two axes create a sequence of public, semi-private and private spaces that link the site with the city."},
               { src: "storyteller/ch3-uni-thesis-01-23.jpg", title: "The Proposed Master Plan", text: "The city's master plan for the area (Pizzarotti), with green areas, playgrounds, squares and parking, which this project reworks."},
               { src: "storyteller/ch3-uni-thesis-01-24.png", title: "Mixed-Use Building", text: "A glass base with shops and commercial space, and offices and services on the floors above."},
               { src: "storyteller/ch3-uni-thesis-01-25.jpg", title: "Master Plan Organization", text: "Homes are grouped around a central courtyard, and a public square in the middle is open for the whole city to meet, rest and walk through."},
               { src: "storyteller/ch3-uni-thesis-01-26.jpg", title: "Environmental Sustainability", text: "The 8° rotation leaves room for more greenery, the façades are bioactive ceramic and channel glass, and rainwater is reused inside the buildings."},
               { src: "storyteller/ch3-uni-thesis-01-27.jpg", title: "Social Sustainability", text: "Spaces for every age group: playgrounds for children, skate areas for teenagers, and quiet public space and shared services for adults."},
               { src: "storyteller/ch3-uni-thesis-01-28.png", title: "The Residential Buildings", text: "Light façades with vertical fins and terraces, along a tree-lined street with a cycle path."},
               { src: "storyteller/ch3-uni-thesis-01-29.jpg", title: "Residential Building – First and Third Floor Plan", text: "Apartments arranged around a central stair and lift core, with private gardens on the ground floor."},
               { src: "storyteller/ch3-uni-thesis-01-30.jpg", title: "Flexible Apartments", text: "A 57 m² one-bedroom and an 80 m² two-bedroom unit, each with an extra flexible room for work, a baby or sport."}
            ]
          }
        },
        {
          label: "University projects!", at: [51, 18], motion: "draw",
          title: "University projects",
          text: "Projects that show my ideas, and the logic I used to build knowledge around them.",
          see: {
            label: "+ See the projects",
            media: [
              { src: "storyteller/ch3-uni-project-01-1.jpg", title: "Project No.1 - 960 Avenue of the Americas — A New Skin for a 1928 Bank Tower", text: "Built as a bank in 1928 and converted to a hotel in 2011, 960 Avenue of the Americas sits at Herald Square with a 14-story steel-frame tower rising from a three-story Art Deco podium. Its original masonry infill — small, repetitive punched windows set within the steel skeleton — reflects the aesthetic priorities of its era rather than the daylight and air access the contemporary workforce now demands."},
              { src: "storyteller/ch3-uni-project-01-2.jpg", title: "Project No.1 - 960 Avenue of the Americas — A New Skin for a 1928 Bank Tower", text: "This proposal replaces the tower's non-load-bearing infill with a high-performance metal and glass curtain wall, installed within the existing structural grid rather than against it: the steel frame is exposed, cleaned, and read as the new façade's ordering system. Full-height glazing opens each bay to light and outside air, while a warm metal reveal — expressed in the window surrounds and continued down to a series of sculpted brackets at the podium line — ties the new enclosure back to the building's Art Deco datum instead of erasing it."},
              { src: "storyteller/ch3-uni-project-01-3.html", title: "Project No.1 - 960 Avenue of the Americas — A New Skin for a 1928 Bank Tower", text: "The three-story podium and its historic character remain untouched, anchoring the tower's more transparent, contemporary skin."},
              { src: "storyteller/ch3-uni-project-02-1.jpg", title: "Project No.2 - The Office & Gallery", text: "Office & Gallery is a five-storey mixed-use building that brings together public, cultural, and workplace functions. The first two levels accommodate the entrance lobby, bar, office reception, and art galleries, while the upper floors are dedicated to office spaces."},
              { src: "storyteller/ch3-uni-project-02-2.jpg", title: "Project No.2 - The Office & Gallery", text: "Throughout the project, I utilized Revit, parametric families, Dynamo, and pyRevit to develop the design, automate workflows, and produce high-quality visualizations."},
              { src: "storyteller/ch3-uni-project-02-3.jpg", title: "Project No.2 - The Office & Gallery", text: "I worked with parametric families and BIM-based modelling techniques to develop the building elements, while using Dynamo and custom pyRevit tools to automate repetitive tasks and improve modelling efficiency."},
              { src: "storyteller/ch3-uni-project-02-4.jpg", title: "Project No.2 - The Office & Gallery", text: "Lumion and Photoshop were used to produce architectural visualisations and communicate the design concept."},
              { src: "storyteller/ch3-uni-project-02-5.jpg", title: "Project No.2 - The Office & Gallery", text: "The project provided an opportunity to combine architectural design, parametric modelling, and digital workflows within a coordinated BIM environment."},
              { src: "storyteller/ch3-uni-project-03-1.jpg", title: "Project No.3 - The Lake House", text: "The Lake House is a two-storey weekend retreat conceived around the gradual transition from privacy to openness. The architectural concept explores the relationship between solid and transparent spaces, moving from enclosed volumes that provide intimacy and seclusion towards lighter, more open environments that establish a stronger connection with the surrounding natural landscape."},
              { src: "storyteller/ch3-uni-project-03-2.jpg", title: "Project No.3 - The Lake House", text: "The composition is based on a deliberate contrast between solidity and transparency, using architectural elements to control privacy, natural light, and views. As the spaces unfold, the boundaries between interior and exterior become increasingly subtle, allowing the landscape to become an integral part of the living experience."},
              { src: "storyteller/ch3-uni-project-03-3.jpg", title: "Project No.3 - The Lake House", text: "Rather than treating the building as an isolated object, the design seeks to establish a dialogue with its natural surroundings, creating a peaceful retreat where architecture, light, and nature come together. The result is a contemporary weekend house that balances privacy and openness while offering a gradual spatial experience between shelter and connection with the outdoors."}
            ]
          }
        },
        {
          icon: "storyteller/ch3-adesign.png", at: [33, 76], size: 3.2, motion: "float",
          year: "2016",
          title: "Bronze winner",
          text: "Awarded in architecture, building and structure design category for the project “Sunshade-deck canopy”.",
          see: { label: "+ See the project", media: ["https://youtu.be/Gc7RRU74RP0"] }
        },
        {
          icon: "storyteller/ch3-intergros.jpg", at: [66, 74], size: 2.6, motion: "float",
          text: "I had part time jobs as architect and, artistic carpet restoration",
          lines: ["Giandebiaggi Architettura | Parma", "Intergros Tappeti | Parma"]
        },
        {
          label: "Workshops!", at: [59, 50], motion: "draw",
          heading: "<b>Workshops!</b>",
          checks: [
            { title: "2018 – FLORENCE – WORKSHOP", text: "Design visual identities and narratives in architecture",
              see: { label: "+ See", media: ["storyteller/cha3-workshop-01.jpg"], text: "Design Visual Identities and Narrative in Architecture was a two-day architectural visualization workshop held in Florence, Italy, on September 29–30, 2018. It was hosted by the Florence-based studio MTSYS and led by guest speaker Karim Mousa El Ramly (founder of MOZSES). Core Focus: Custom creation of visual directions, post-production, and 3D experiences to give unbuilt architectural projects a distinct design identity and narrative rather than relying on generic rendering styles." } },
            { title: "2026 – COPENHAGEN – Workshop Henning Larsen at Ramboll’s", text: "AI for architects",
              see: { label: "+ See", media: ["storyteller/cha3-workshop-02.jpg"], text: "Thanks to L+Partners, I had the opportunity to participate in the “AI for Architecture” workshop organized by Henning Larsen at Ramboll’s headquarters in Copenhagen. The workshop, led by Nitsan Bartov, explored both the current and emerging applications of #ArtificialIntelligence in architecture, design, and digital workflows. What stood out most was not only the quality of the content, but also the openness in sharing knowledge. Rather than focusing solely on tools and use cases, the workshop emphasized the fundamental concepts behind AI—helping participants understand how to think with AI, not just how to use it. As someone working at the intersection of BIM, digital transformation, and architecture, it was inspiring to see how AI is beginning to reshape design processes, decision-making, and the way we interact with information throughout a project's lifecycle. A great opportunity to exchange ideas with professionals who are actively exploring the future of our industry through innovation, technology, and collaboration." } }
          ]
        },
        {
          icon: "storyteller/ch3-politecnico.png", at: [76, 40], size: 5.6, motion: "spin",
          year: "2020",
          title: "Postgraduate<br>Master’s Degree",
          text: "<b>Polytechnic University of Milan.</b>",
          small: "<i>Scuola di Fratelli Pesenti</i>",
          grade: { score: "110", of: "110" },
          see: { 
             label: "+ See thesis",
             media: [
               { src: "storyteller/ch3-uni-thesis-02-1.jpg", title: "Palais des Nations, Geneva", text: "The largest United Nations site in Europe, built in 1929–1938 and now under a BIM-based renovation. What follows is a snapshot of my thesis workflow, from the BIM model to an interactive dashboard." },
               { src: "storyteller/ch3-uni-thesis-02-2.jpg", title: "Building AC – The Case Study", text: "Part of the historic compound, chosen to test the thesis workflow on real model data." },
               { src: "storyteller/ch3-uni-thesis-02-3.jpg", title: "The Tools", text: "Revit, Graitec PowerPack, Excel and Power BI, linked in one cycle. Data flows both ways between the model and the analysis." },
               { src: "storyteller/ch3-uni-thesis-02-4.jpg", title: "Workflow in Four Phases", text: "Defining the data, preparing Revit, mapping the room shapes in Synoptic Designer, then interactive visual analysis in Power BI." },
               { src: "storyteller/ch3-uni-thesis-02-5.jpg", title: "Workflow Chart", text: "Parameters and plans are prepared in Revit, exported as linked Excel sheets and room shapes, then joined in Power BI tables, charts and interactive plans." },
               { src: "storyteller/ch3-uni-thesis-02-6.jpg", title: "Phase 1 – Shared Parameters", text: "FMS parameters for ceiling, floor and wall materials and colours, filled in through Revit schedules. A coded naming system (e.g. AC-CM-02-Beadboard Ceiling) keeps every value traceable." },
               { src: "storyteller/ch3-uni-thesis-02-7.jpg", title: "Phase 2 – Room Views", text: "Views in which everything is hidden except the room boundaries, ready to become selectable shapes." },
               { src: "storyteller/ch3-uni-thesis-02-8.png", title: "Phase 2 – Dynamo Script", text: "Converts room boundaries into filled regions, so each room can be exported as an image and selected one by one." },
               { src: "storyteller/ch3-uni-thesis-02-9.jpg", title: "Phase 2 – Filled Regions in Revit", text: "Every room becomes a filled region carrying its own data, linked to Excel through Graitec PowerPack, with updates in both directions." },
               { src: "storyteller/ch3-uni-thesis-02-10.jpg", title: "Phase 3 – Synoptic Designer", text: "The plan images are imported and each shape is given a room number, so Power BI can recognise every room." },
               { src: "storyteller/ch3-uni-thesis-02-11.jpg", title: "Phase 4 – Project Info Dashboard", text: "One page combining a room table, interactive plans of Basement 1 and Level 03, filters and charts." },
               { src: "storyteller/ch3-uni-thesis-02-12.jpg", title: "Filtering – Generators in the Basement", text: "Selecting the basement and the generator rooms shows at once where they are (A.07, A.09) and which activities apply to them." },
               { src: "storyteller/ch3-uni-thesis-02-13.jpg", title: "Filtering – Activities on Level 03", text: "Rooms involving ARC + MEP works turn orange; rooms without those activities turn black." },
               { src: "storyteller/ch3-uni-thesis-02-14.jpg", title: "Filtering – MEP Only", text: "Narrowing down to MEP activities isolates the four rooms concerned, on the plan and in the table." },
               { src: "storyteller/ch3-uni-thesis-02-15.jpg", title: "Filtering – A Single Room", text: "One click on a room (T.A2-1) highlights it on the plan and shows its function and activity." },
               { src: "storyteller/ch3-uni-thesis-02-16.jpg", title: "FMS Attributes Dashboard", text: "Ceiling, floor and wall materials and colours for every room, with areas in m², to find and track each finish in the as-built model." },
               { src: "storyteller/ch3-uni-thesis-02-17.jpg", title: "Room CV-A3-C8 – Finishes and Areas", text: "Selecting a room shows its ceiling and floor materials and their areas, which tells you what will be needed for future maintenance." },
               { src: "storyteller/ch3-uni-thesis-02-18.jpg", title: "Wall Colours per Room", text: "North, south, east and west wall colours for each room, coded by RAL number, with a chart of how often each colour is used." },
               { src: "storyteller/ch3-uni-thesis-02-19.jpg", title: "Filtering – Technology Room A.310", text: "Selecting a row in the table highlights the room and its wall finishes across the whole dashboard." },
               { src: "storyteller/ch3-uni-thesis-02-20.jpg", title: "Room C.045 – Basement 1", text: "A beadboard ceiling and an industrial floor coating, located on the plan and measured in m²." },
               { src: "storyteller/ch3-uni-thesis-02-21.jpg", title: "Electrical Equipment – Cost per Year", text: "A bar chart of yearly replacement and repair costs, next to each component's manufacturer, serial number, location and maintenance guide." },
               { src: "storyteller/ch3-uni-thesis-02-22.jpg", title: "Filtering – Photovoltaic Panel", text: "Selecting one component shows all its data and its maintenance costs over the years." }
            ]
          }
        },
        {
          icon: "storyteller/ch3-youtube.png", at: [41, 46], size: 3.4, motion: "pulse",
          text: "I started my Youtube channel, <b>AtelierPayamFahemi</b>",
          see: { label: "+ See more info", media: [] },
          link: { label: "↗", url: "https://www.youtube.com/@AtelierPayamFahemi" }
        }
      ],
      end: { text: "Before graduation I started my career as a <b>BIM Specialist</b>.", goto: "+ Go to Chapter IV" }
    },

    /* ---------- CHAPTER IV ---------- */
    {
      title: "PROFESSIONAL WORK",
      roman: "IV",
      subtitle: "A career told through projects, challenges and the decisions that shaped my way of working.",
      type: "work",
      gallery: [
        {
          project: "United Nations Office at Geneva", year: "2020", firm: "ATIProject", role: "Architect / BIM specialist",
          image: "storyteller/ch4-01-unog.jpg", size: "L", side: "left",
          text: "What began during my second-level Master’s degree in BIM Management became one of the most transformative experiences of my professional journey. As a BIM Specialist working on the renovation of the United Nations Office at Geneva (UNOG), I was introduced to the complexity of heritage projects, large-scale coordination, and the real connection between BIM and construction.",
          listTitle: "Skills acquired &amp; tools:",
          list: [
            "Developed BIM models and coordinated architectural deliverables",
            "Managed large-scale Revit models and architecture remodeling based on point cloud",
            "Worked with Recap files and point cloud",
            "Oversaw technical documentation from detail design to execution",
            "Supported IFC exports and structured information delivery",
            "Supported workflows using Dynamo",
          ]
        },
        {
          project: "Scialoia School Campus", year: "2022", firm: "ATIProject", role: "Architect / BIM specialist",
          image: "storyteller/ch4-02-scialoia-school.jpg", size: "M", side: "right",
          text: "Continuing my journey at ATIProject, I had the opportunity to become involved in the parametric modeling of complex façade systems in Revit. Although my time on the project was relatively short, it was an incredibly valuable learning experience. Working closely with project architects and BIM managers exposed me to advanced design methodologies, coordination workflows, and the practical application of parametric thinking in architecture. It was a formative experience that broadened my understanding of how digital tools can support both design intent and project delivery."
        },
        { quote: "Joining the dynamic environment of <b>ATIProject</b> was a turning point in my career." },
        {
          project: "United Nations Office at Geneva – Conference Hall", year: "2023", firm: "ATIProject", role: "Architect / BIM specialist",
          image: "storyteller/ch4-03-unog-conference-hall.jpg", size: "M", side: "left",
          more: ["storyteller/ch4-03-unog-site-visit.jpg"],
          text: "Continuing the main UNOG project, the same story of complexity and challenge unfolded here. The dismantling of the office tower, façade renovation, and enhancement of fire protection systems were among the core activities of this phase. Working on a heritage asset of such scale required a high level of coordination between design teams, contractors, and stakeholders, while ensuring compliance with strict operational and preservation requirements. All activities were supported through BIM methodologies and digital tools, enabling effective coordination, information management, construction planning, and progress tracking throughout the project lifecycle. In parallel, I was involved in site survey and field verification activities using Dalux, helping bridge the gap between digital models and on-site conditions. This experience further strengthened my understanding of how BIM can connect design intent, construction reality, and asset information within complex renovation projects."
        },
        {
          project: "Stamira Residential Complex", year: "2024", firm: "ATIProject", role: "Architect / BIM coordinator",
          image: "storyteller/ch4-04-stamira-residential.jpg", size: "L", side: "center",
          text: "This project marked the beginning of my journey as a BIM Coordinator. It was a significant step forward in my career, transitioning from a technical BIM role to one focused on leadership, coordination, and information management. The experience challenged me to look beyond modeling and understand how people, processes, and technology come together to deliver successful projects.",
          listTitle: "Skills acquired &amp; tools:",
          list: [
            "Set up BIM projects, coordinated workflows, and led teams",
            "Set up BIM projects within a CDE",
            "Coordinated interdisciplinary BIM workflows across architectural and engineering teams",
            "Map Revit categories to IFC classes and configure IFC exports to project information requirements (EIR)",
            "Managed workflow problems and digital glitches in authoring tools",
            "Supported workflows using Dynamo",
            "Used Navisworks for issue tracking and clash detection",
          ]     
        },
        { quote: "I was entrusted with the role of <b>BIM Coordinator</b> for this important <b>hospital project in Vercelli</b>." },
        {
          project: "Vercelli Hospital", year: "2025", firm: "ATIProject", role: "Architect / BIM coordinator",
          image: "storyteller/ch4-05-vercelli-hospital.jpg", size: "L", side: "right",
          text: "The project presented a high level of complexity, as it involved the expansion of an existing hospital and the integration of new facilities with operational healthcare buildings.Working on such a challenging project taught me the importance of precision, consistency, and attention to detail, particularly when collaborating with a demanding and highly engaged client. It reinforced the value of clear communication, rigorous coordination, and structured information management throughout the project lifecycle. As BIM Coordinator, I was responsible for managing and coordinating the project within a fully BIM-based environment, following the high standards and methodologies established by the organization. Through multidisciplinary coordination, model management, and quality control processes, I contributed to ensuring that information remained reliable, consistent, and aligned with project objectives. Looking back, this project significantly strengthened my coordination skills and deepened my understanding of how BIM can support the delivery of complex healthcare facilities, where accuracy and collaboration are critical to success.",
          listTitle: "Skills acquired &amp; tools:",
          list: [
            "Set up BIM projects, coordinated workflows, and led teams",
            "Set up BIM projects within a CDE",
            "Prepared the post-appointment BEP and engaged in peer-to-peer BIM coordination with the appointing party.",
            "Coordinated interdisciplinary BIM workflows across architectural and engineering teams",
            "Mapped Revit categories to IFC classes and configured IFC exports standard",
            "Managed workflow problems and digital glitches in authoring tools",
            "Managed model health threshold and data consistency and code checking",
            "Supported workflows using Dynamo",
            "Used Navisworks for issue tracking and clash detection",
          ]
        },
        {
          project: "Richard Tower", year: "2025", firm: "CEAS", role: "Architect / BIM coordinator",
          image: "storyteller/ch4-06-richard-tower.jpg", size: "S", side: "left",
          text: "I joined CEAS as a BIM Coordinator within the BIM & Integrated Design Department, entering an environment characterized by a high level of expertise, professionalism, and collaboration. Working alongside experienced architects, engineers, and BIM professionals provided an exceptional opportunity for both technical and professional growth. In addition to my responsibilities as a BIM Coordinator, I was entrusted with supporting the implementation and development of BIM processes across the Integrated Design Department. This included contributing to the development of company-wide BIM standards, templates, workflows, and best practices aimed at improving consistency, quality, and efficiency across projects. One of the most valuable lessons from this experience was gaining a deeper understanding of how architecture and structural engineering complement each other within an integrated design approach. Being involved in the setup and management of BIM processes from a multidisciplinary perspective helped me appreciate BIM not only as a coordination tool, but as a framework for collaboration, information management, and design integration.",
          listTitle: "Skills acquired &amp; tools:",
          list: [
            "Remodeled the existing structure and developed the BIM model for the new façade system",
            "Developed BIM models",
            "Supported workflows using Dynamo",
          ]
        },
        {
          project: "Ivory Office", year: "2025", firm: "CEAS", role: "Architect / BIM coordinator",
          image: "storyteller/ch4-07-ivory-office.jpg", size: "M", side: "right",
          text: "As part of my responsibilities at CEAS, I was entrusted with the role of BIM Coordinator during the construction phase of this shell-and-core project designed by PIUARCH. It was an extraordinary experience working alongside a highly experienced Project Architect, from whom I gained valuable insights into construction-phase BIM management, coordination, and project delivery."
        },
        { quote: "In CEAS I developed and implemented <b>company-wide BIM standards</b>, templates, and workflows." },
        {
          project: "Dante St. Hotel", year: "2025", firm: "STARCHING", role: "Architect / BIM coordinator",
          image: "storyteller/ch4-08-dante-st-hotel.jpg", size: "XS", side: "left",
          text: "I was entrusted with the role of BIM Coordinator at STARCHING. Although my time within the BIM Department was relatively short, the experience proved to be highly valuable. Beyond the technical aspects, it provided important insights into professional collaboration and the dynamics of working within multidisciplinary teams. Most importantly, I learned that successful project delivery relies not only on technical expertise, but also on effective communication, trust, and strong interpersonal relationships.",
          listTitle: "Skills acquired &amp; tools:",
          list: [
            "Worked with RCP and point cloud remodeling with Revit",
            "Worked on BIM project within a CDE (Autodesk Forma)",
            "Managed complex Revit families",
            "Evaluated project changes against the As-Is model, ensuring accurate tracking of modifications and alignment between existing conditions and updated design information",
          ]
        },
        {
          project: "Avezzano Hospital", year: "2025", firm: "L+Partners", role: "Architect / BIM coordinator",
          image: "storyteller/ch4-09-avezzano-hospital.jpg", size: "L", side: "center",
          text: "At L+Partners, one of my first responsibilities was developing and updating the Post-Appointment BIM Execution Plan (BEP). This involved reviewing the existing discipline models, identifying modelling issues, inconsistencies, and information gaps, and preparing the models for digital delivery, including IFC exports. Alongside this activity, I took the initiative to develop a standardised Pre-Appointment BEP template for tender projects. Based on the requirements set out in each Employer's Information Requirements (EIR), I prepared the pre-appointment BIM documentation for the various tenders the studio participated in. These tender opportunities covered different project stages, requiring me to adapt the BIM strategy, proposed workflows, information management procedures, and delivery requirements to the specific scope and expectations of each commission. This experience strengthened my understanding of BIM information management across different project stages, combining model quality assessment, digital delivery preparation, and the development of structured BIM processes for both ongoing projects and competitive tender submissions.",
          listTitle: "Skills acquired &amp; tools:",
          list: [
            "Developed post-appointment BEP",
            "Diagnosed BIM model's modeling problem and shortfalls",
            "Supported workflows using Dynamo",
            "Managed model health threshold and data consistency",
            "Worked on tender projects and developed Pre-Appointment BEP",
          ]
        },
        {
          project: "Geneva Hospital", year: "2026", firm: "L+Partners", role: "Architect / BIM and Digital Information Manager",
          image: "storyteller/ch4-10-geneva-hospital.jpg", size: "M", side: "right",
          text: "I prepared the models for the next design stage, verifying data consistency and information quality. I also developed custom rule sets for model and code checking, as well as clash matrices to support clash detection and coordination.",
          listTitle: "Skills acquired &amp; tools:",
          list: [
            "Set up BIM projects within a CDE",
            "Prepared the post-appointment BEP and all the information management attaches such as, naming convention standard, parameter standard, clash matrix and its flow.",
            "Mapped Revit categories to IFC classes and configured IFC exports standard",
            "Managed workflow problems and digital glitches in authoring tools",
            "Managed model health threshold and data consistency and code checking",
            "Supported workflows using Dynamo",
            "Used Navisworks for issue tracking and clash detection",
          ]
        }
      ]
    },

    /* ---------- CHAPTER V — TODAY ---------- */
    {
      title: "TODAY",
      roman: "V",
      type: "today",
      lead: "Today I work at <b>L+Partners</b>",
      sub: "<b>Healthcare Building Design</b>",
      big: "I am working on <b>BIM automation</b>, <b>pre-appointment and post-appointment BEP/</b> &amp;<br><b>AI – Assisted workflows</b>",
      closing: "THE JOURNEY CONTINUES"
    }
  ]
};
