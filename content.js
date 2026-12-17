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
          see: { label: "+ See thesis", media: [] }
        },
        {
          label: "University projects!", at: [51, 18], motion: "draw",
          title: "University projects",
          text: "Projects that show my ideas, and the logic I used to build knowledge around them.",
          see: {
            label: "+ See the projects",
            media: [
              { src: "storyteller/ch3-uni-project-01-1.jpg", title: "Project No.1 - 960 Avenue of the Americas — A New Skin for a 1928 Bank Tower", text: "Built as a bank in 1928 and converted to a hotel in 2011, 960 Avenue of the Americas sits at Herald Square with a 14-story steel-frame tower rising from a three-story Art Deco podium. Its original masonry infill — small, repetitive punched windows set within the steel skeleton — reflects the aesthetic priorities of its era rather than the daylight and air access the contemporary workforce now demands. This proposal replaces the tower's non-load-bearing infill with a high-performance metal and glass curtain wall, installed within the existing structural grid rather than against it: the steel frame is exposed, cleaned, and read as the new façade's ordering system. Full-height glazing opens each bay to light and outside air, while a warm metal reveal — expressed in the window surrounds and continued down to a series of sculpted brackets at the podium line — ties the new enclosure back to the building's Art Deco datum instead of erasing it. The three-story podium and its historic character remain untouched, anchoring the tower's more transparent, contemporary skin." },
              { src: "storyteller/ch3-uni-project-01-2.jpg", title: "Project No.1 - 960 Avenue of the Americas — A New Skin for a 1928 Bank Tower", text: "Built as a bank in 1928 and converted to a hotel in 2011, 960 Avenue of the Americas sits at Herald Square with a 14-story steel-frame tower rising from a three-story Art Deco podium. Its original masonry infill — small, repetitive punched windows set within the steel skeleton — reflects the aesthetic priorities of its era rather than the daylight and air access the contemporary workforce now demands. This proposal replaces the tower's non-load-bearing infill with a high-performance metal and glass curtain wall, installed within the existing structural grid rather than against it: the steel frame is exposed, cleaned, and read as the new façade's ordering system. Full-height glazing opens each bay to light and outside air, while a warm metal reveal — expressed in the window surrounds and continued down to a series of sculpted brackets at the podium line — ties the new enclosure back to the building's Art Deco datum instead of erasing it. The three-story podium and its historic character remain untouched, anchoring the tower's more transparent, contemporary skin." },
              { src: "storyteller/ch3-uni-project-01-3.html", title: "Project No.1 - 960 Avenue of the Americas — A New Skin for a 1928 Bank Tower", text: "Built as a bank in 1928 and converted to a hotel in 2011, 960 Avenue of the Americas sits at Herald Square with a 14-story steel-frame tower rising from a three-story Art Deco podium. Its original masonry infill — small, repetitive punched windows set within the steel skeleton — reflects the aesthetic priorities of its era rather than the daylight and air access the contemporary workforce now demands. This proposal replaces the tower's non-load-bearing infill with a high-performance metal and glass curtain wall, installed within the existing structural grid rather than against it: the steel frame is exposed, cleaned, and read as the new façade's ordering system. Full-height glazing opens each bay to light and outside air, while a warm metal reveal — expressed in the window surrounds and continued down to a series of sculpted brackets at the podium line — ties the new enclosure back to the building's Art Deco datum instead of erasing it. The three-story podium and its historic character remain untouched, anchoring the tower's more transparent, contemporary skin." },
              { src: "storyteller/ch3-uni-project-02-1.jpg", title: "Project No.2 - The Office & Gallery", text: "The Office & Gallery project is a five-storey mixed-use building that combines public and workplace functions. The first two levels accommodate the entrance lobby, bar, office reception, and art galleries, while the upper floors are dedicated to office spaces. Throughout the project, I utilized Revit, parametric families, Dynamo, pyRevit, and Lumion to develop the design, automate workflows, and produce high-quality visualizations." },
              { src: "storyteller/ch3-uni-project-02-2.jpg", title: "Project No.2 - The Office & Gallery", text: "The Office & Gallery project is a five-storey mixed-use building that combines public and workplace functions. The first two levels accommodate the entrance lobby, bar, office reception, and art galleries, while the upper floors are dedicated to office spaces. Throughout the project, I utilized Revit, parametric families, Dynamo, pyRevit, and Lumion to develop the design, automate workflows, and produce high-quality visualizations." },
              { src: "storyteller/ch3-uni-project-02-3.jpg", title: "Project No.2 - The Office & Gallery", text: "The Office & Gallery project is a five-storey mixed-use building that combines public and workplace functions. The first two levels accommodate the entrance lobby, bar, office reception, and art galleries, while the upper floors are dedicated to office spaces. Throughout the project, I utilized Revit, parametric families, Dynamo, pyRevit, and Lumion to develop the design, automate workflows, and produce high-quality visualizations." },
              { src: "storyteller/ch3-uni-project-02-4.jpg", title: "Project No.2 - The Office & Gallery", text: "The Office & Gallery project is a five-storey mixed-use building that combines public and workplace functions. The first two levels accommodate the entrance lobby, bar, office reception, and art galleries, while the upper floors are dedicated to office spaces. Throughout the project, I utilized Revit, parametric families, Dynamo, pyRevit, and Lumion to develop the design, automate workflows, and produce high-quality visualizations." },
              { src: "storyteller/ch3-uni-project-02-5.jpg", title: "Project No.2 - The Office & Gallery", text: "The Office & Gallery project is a five-storey mixed-use building that combines public and workplace functions. The first two levels accommodate the entrance lobby, bar, office reception, and art galleries, while the upper floors are dedicated to office spaces. Throughout the project, I utilized Revit, parametric families, Dynamo, pyRevit, and Lumion to develop the design, automate workflows, and produce high-quality visualizations." },
              { src: "storyteller/ch3-uni-project-03-1.jpg", title: "Project No.3 - The Lake House", text: "The Lake House is a two-storey weekend retreat designed around the transition from privacy to openness. The architectural concept moves from solid, enclosed volumes that provide seclusion to transparent spaces that gradually connect the interior with the surrounding natural landscape." },
              { src: "storyteller/ch3-uni-project-03-2.jpg", title: "Project No.3 - The Lake House", text: "The Lake House is a two-storey weekend retreat designed around the transition from privacy to openness. The architectural concept moves from solid, enclosed volumes that provide seclusion to transparent spaces that gradually connect the interior with the surrounding natural landscape." },
              { src: "storyteller/ch3-uni-project-03-3.jpg", title: "Project No.3 - The Lake House", text: "The Lake House is a two-storey weekend retreat designed around the transition from privacy to openness. The architectural concept moves from solid, enclosed volumes that provide seclusion to transparent spaces that gradually connect the interior with the surrounding natural landscape." }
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
              see: { label: "+ See more info", media: [] } },
            { title: "2026 – COPENHAGEN – Workshop Henning Larsen at Ramboll’s", text: "AI for architects",
              see: { label: "+ See more info", media: [] } }
          ]
        },
        {
          icon: "storyteller/ch3-politecnico.png", at: [76, 40], size: 5.6, motion: "spin",
          year: "2020",
          title: "Postgraduate<br>Master’s Degree",
          text: "<b>Polytechnic University of Milan.</b>",
          small: "<i>Scuola di Fratelli Pesenti</i>",
          grade: { score: "110", of: "110" },
          see: { label: "+ See thesis", media: [] }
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
            "Supported workflows using Dynamo"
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
          text: "This project marked the beginning of my journey as a BIM Coordinator. It was a significant step forward in my career, transitioning from a technical BIM role to one focused on leadership, coordination, and information management. The experience challenged me to look beyond modeling and understand how people, processes, and technology come together to deliver successful projects."
        },
        { quote: "I was entrusted with the role of <b>BIM Coordinator</b> for this important <b>hospital project in Vercelli</b>." },
        {
          project: "Vercelli Hospital", year: "2025", firm: "ATIProject", role: "Architect / BIM coordinator",
          image: "storyteller/ch4-05-vercelli-hospital.jpg", size: "L", side: "right",
          text: "The project presented a high level of complexity, as it involved the expansion of an existing hospital and the integration of new facilities with operational healthcare buildings.Working on such a challenging project taught me the importance of precision, consistency, and attention to detail, particularly when collaborating with a demanding and highly engaged client. It reinforced the value of clear communication, rigorous coordination, and structured information management throughout the project lifecycle. As BIM Coordinator, I was responsible for managing and coordinating the project within a fully BIM-based environment, following the high standards and methodologies established by the organization. Through multidisciplinary coordination, model management, and quality control processes, I contributed to ensuring that information remained reliable, consistent, and aligned with project objectives. Looking back, this project significantly strengthened my coordination skills and deepened my understanding of how BIM can support the delivery of complex healthcare facilities, where accuracy and collaboration are critical to success."
        },
        {
          project: "Richard Tower", year: "2025", firm: "CEAS", role: "Architect / BIM coordinator",
          image: "storyteller/ch4-06-richard-tower.jpg", size: "S", side: "left",
          text: "As part of my responsibilities at CEAS, I was entrusted with the role of BIM Coordinator during the construction phase of this shell-and-core project designed by PIUARCH. It was an extraordinary experience working alongside a highly experienced Project Architect, from whom I gained valuable insights into construction-phase BIM management, coordination, and project delivery."
        },
        {
          project: "Ivory Office", year: "2025", firm: "CEAS", role: "Architect / BIM coordinator",
          image: "storyteller/ch4-07-ivory-office.jpg", size: "M", side: "right",
          text: "As part of my responsibilities at CEAS, I was entrusted with the role of BIM Coordinator during the construction phase of this shell-and-core project designed by PIUARCH. It was an extraordinary experience working alongside a highly experienced Project Architect, from whom I gained valuable insights into construction-phase BIM management, coordination, and project delivery."
        },
        { quote: "I developed and implemented <b>company-wide BIM standards</b>, templates, and workflows." },
        {
          project: "Dante St. Hotel", year: "2025", firm: "STARCHING", role: "Architect / BIM coordinator",
          image: "storyteller/ch4-08-dante-st-hotel.jpg", size: "XS", side: "left",
          text: "Write the project description here."
        },
        {
          project: "Avezzano Hospital", year: "2025", firm: "L+Partners", role: "Architect / BIM coordinator",
          image: "storyteller/ch4-09-avezzano-hospital.jpg", size: "L", side: "center",
          text: "Write the project description here."
        },
        {
          project: "Geneva Hospital", year: "2026", firm: "L+Partners", role: "Architect / BIM and Digital Information Manager",
          image: "storyteller/ch4-10-geneva-hospital.jpg", size: "M", side: "right",
          text: "Write the project description here."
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
      big: "I am working on <b>BIM automation</b> &amp;<br><b>AI – Assisted workflows</b>",
      closing: "THE JOURNEY CONTINUES"
    }
  ]
};
