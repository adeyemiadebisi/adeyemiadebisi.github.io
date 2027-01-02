// All site content lives here. Edit this file to update both pages.
// Leave link as "" until a project has a public page; the button then hides.
window.SITE = {
  name: "Michael Adebisi Adeyemi",
  short: "Michael Adeyemi",
  title: "Remote Sensing & GIS Specialist · Geospatial Data Analyst · Geo-Web Developer",
  mission: "I'm a Remote Sensing and GIS professional who combines satellite analysis, spatial data science and geo-web development to solve real-world problems in public health, agriculture, environment and urban planning. I have led 75+ GIS projects across Nigeria, from NASA Harvest crop mapping to vaccination and disease surveillance, turning field and satellite data into maps, dashboards and web apps that people can act on.",
  location: "Ikorodu, Lagos, Nigeria",
  email: "adeyemi.adebisimichael@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/michael-adebisi-adeyemi-ba8154166/",
    github: "https://github.com/adeyemiadebisi",
    scholar: ""                               // add Google Scholar / ResearchGate URL if you have one
  },
  photo: "assets/michael-adeyemi.jpg",
  cv: "", // e.g. "assets/Michael-Adeyemi-CV.pdf" once you add the file

  // Spotlight shown near the top of both pages. Change id to feature a different project.
  current: {
    id: "vaccination",
    status: "Current project",
    title: "Ama Geospatial Dashboard Monitoring System",
    image: "assets/projects/ama-platform.jpg", // screenshot of the live platform
    text: "What started as a vaccination coverage dashboard is now a multi-project monitoring platform I am building and running. Each field data project gets its own dashboard and map, with secure sign-in and live updates.",
    points: [
      "Projects, each with its own dashboard, map and widget builder",
      "Data validation by assigned area, with role-based accounts",
      "Live sync from ArcGIS Online feature services",
      "FastAPI + React + PostgreSQL, deployed on Vercel"
    ]
  },

  stats: [
    ["75+", "GIS project plans delivered"],
    ["5,000+", "field data collectors managed"],
    ["60+", "professionals led"],
    ["1B+", "data records managed"]
  ],

  competencies: [
    ["Remote sensing & earth observation", "Google Earth Engine, image processing, land use / land cover, urban mapping, vegetation indices"],
    ["Climate & environment", "Drought monitoring, climate change analysis, environmental hazard assessment"],
    ["GIS for public health", "Vaccination and disease mapping, health-facility access, mass drug administration studies"],
    ["Programming", "Python, SQL, JavaScript, Arcade, REST API integration"],
    ["Data analysis", "Pandas, NumPy, GeoPandas, Rasterio, Power BI, Excel 365"],
    ["WebGIS & mapping", "ArcGIS Online, Pro & Enterprise, ArcGIS API for JavaScript, Leaflet, Mapbox, GeoServer"],
    ["Spatial databases", "PostgreSQL / PostGIS, Microsoft SQL Server, spatial SQL, enterprise geodatabases"],
    ["Field data & project management", "ODK, KoboToolbox, Survey123, form design and validation, SOPs, enumerator training"]
  ],

  experience: [
    { when: "Apr 2025 — present", role: "Associate Manager, GIS/Data Analyst (Consultant)", org: "eHealth Africa", points: [
      "Design and deploy ODK/KoboToolbox forms with geospatial fields and validation constraints for mortality, antimicrobial resistance (AMR), pharmacy, census and assessment surveys.",
      "Test every form thoroughly before deployment to make sure it holds up in the field.",
      "Write SOPs and train field staff so data is collected the same way everywhere.",
      "Oversee data quality and the full data lifecycle: secure collection, storage and retrieval.",
      "Run spatial analyses and build geospatial models, keeping data accurate, compliant and in scalable repositories.",
      "Build and maintain ETL pipelines and data quality frameworks on cloud platforms (AWS, Azure, GCP), Esri tools and Power BI.",
      "Deliver insights through dashboards, reports and visualisations.",
      "Projects: mortality and AMR in Kano, AMR in Jigawa, and mass drug administration in Kano (SARMAAN II)."] },
    { when: "Feb 2021 — present", role: "GIS Project Manager", org: "Milsat Technologies Ltd", points: [
      "Planned and delivered 75+ GIS projects, covering scope, budget and timelines.",
      "Work with internal teams to set project requirements and objectives; track progress and clear roadblocks so projects finish on time.",
      "Managed over a billion data records collected by 5,000+ field collectors in agriculture, environment and health, and integrated them into the GIS database to agreed standards.",
      "Built web maps and monitoring dashboards for technical and non-technical audiences, following cartographic best practice.",
      "Ran geoprocessing, spatial modelling and statistical analysis to find patterns and trends that support decisions.",
      "Led a team of 60+ GIS analysts, cartographers and data scientists, and reported progress to stakeholders and senior management.",
      "Ran quality control on the team's spatial datasets, maps and visualisations.",
      "Field coordinator for the US-CDC zero-dose vaccination mapping and NASA Harvest “Helmets” crop labelling projects."] },
    { when: "2 weeks", role: "GIS Project Manager (Consultant)", org: "Direct Consulting and Logistics Ltd", points: [
      "SHARP (Strengthening HPV Vaccination and Adolescent Health Research Programme): kept the state dashboard fully working and in sync with the Enumeration Pad app.",
      "Monitored incoming data for real-time integration and accurate reporting; joined strategy meetings to improve enumeration and advised on enumeration planning.",
      "Delivered on-the-spot and refresher training on the dashboard and Enumeration Pad, and helped prepare training materials.",
      "Checked field data for completeness and accuracy, made spot checks during enumeration, and fixed data and app problems reported by field staff."] },
    { when: "Nov 2020 — Jan 2021", role: "GIS Support Staff", org: "Power Build Nigeria Ltd", points: [
      "Helped create the enterprise geospatial infrastructure for the Department of Urban and Regional Planning, Federal Ministry of Works and Housing.",
      "Helped design and implement an enterprise geodatabase and document management system on SQL Server for storing, archiving and retrieving digital building plans.",
      "Helped deploy an advanced GIS analysis workstation and standard workflows for data management, analysis, visualisation and maintenance.",
      "Support trainer for two weeks of advanced training: enterprise geodatabases, the custom EDMS application and ArcGIS Online administration.",
      "Supported the deployed system for three months, handing over skills so department staff could run and manage it."] },
    { when: "Mar 2020 — Mar 2021", role: "GIS Project Assistant", org: "Spatial Layer Limited", points: [
      "Abaji customer enumeration: profiled customers using Esri Survey123.",
      "Building enumeration for the World Bank–funded Abia State SFTAS programme, where I led a team of five GIS analysts.",
      "Helped plan and run cadastral mapping and land administration projects, making sure spatial data was collected and integrated accurately.",
      "Worked with GIS analysts and field survey teams to improve geospatial workflows for land administration."] },
    { when: "Mar 2020 — Mar 2021", role: "GIS Analyst (NYSC)", org: "Nigerian Meteorological Agency (NiMet)", points: [
      "Used GIS to analyse climate change patterns: temperature variation, rainfall trends and extreme weather events.",
      "Processed and visualised meteorological data to monitor climate changes and where they occur.",
      "Supported climate impact assessments by mapping vulnerable areas and modelling future climate scenarios.",
      "Produced geospatial products for drought monitoring, early warning and environmental reporting."] },
    { when: "Jun 2018 — Dec 2019", role: "Intern", org: "Practical GIS International", points: [
      "Supplied high-resolution satellite imagery for the National Population Commission's enumeration area demarcation.",
      "Processed and analysed geospatial data so census boundaries were drawn accurately, and prepared maps and datasets for enumeration planning.",
      "Set up and maintained the geographic files, databases and records for mapping projects.",
      "Ad hoc staff for USAID and the Society for Family Health, mapping hotspots across all of Abuja's local governments.",
      "Georeferenced and digitised satellite imagery and built a file geodatabase."] }
  ],

  education: [
    { when: "2024 — 2025", degree: "M.Sc. Remote Sensing and GIS", school: "University of Lagos", note: "Thesis: drought monitoring and machine-learning prediction, Yobe State" },
    { when: "2014 — 2019", degree: "B.Tech. Remote Sensing and Geoscience Information Systems", school: "Federal University of Technology, Akure", note: "Dean's list, 5.0 CGPA (2017–2019)" }
  ],

  categories: [
    ["gis", "GIS & Remote Sensing", "GIS & RS"],
    ["dev", "Development", "Development"],
    ["eng", "Data Engineering", "Data Engineering"],
    ["ana", "Data Analysis", "Data Analysis"]
  ],

  catBlurb: {
    gis: "Satellite analysis, field mapping and monitoring dashboards.",
    dev: "Geospatial web apps, dashboards and APIs.",
    eng: "Pipelines, databases and data quality from the field to the server.",
    ana: "Spatial statistics, epidemiology and machine learning."
  },

  projects: [
    { id: "trees", cat: "gis", featured: true, meta: "Milsat Technologies · Kaduna State",
      title: "Tree health monitoring dashboard",
      text: "An interactive Esri web map and dashboard that tracks tree health over time using EVI, LAI, NDVI and NDMI.",
      more: "Built to support environmental monitoring, forest management and sustainable land use by tracking changes in tree condition over time.",
      tools: ["ArcGIS Dashboards", "Web Map", "Vegetation indices"], link: "", image: "assets/projects/trees.svg" },
    { id: "zerodose", cat: "gis", featured: true, meta: "US-CDC · Milsat Technologies · Niger State",
      title: "Mapping zero-dose children in Niger State",
      text: "Mapped children aged 0–5 who had never received a vaccine, starting in Gbakogi Ward, Katcha LGA, then expanding to Rafi, Mariga and Kontagora LGAs.",
      more: "Role: project field coordinator. Zero-dose children face a higher risk of preventable disease, so locating them guides outreach.",
      tools: ["Field enumeration", "Web maps"], link: "", image: "assets/projects/zerodose.svg" },
    { id: "helmets", cat: "gis", featured: true, meta: "NASA Harvest · Milsat Technologies",
      title: "“Helmets” crop labelling",
      text: "Scalable field collection of geo-referenced crop labels, paired with satellite imagery for crop-type mapping.",
      more: "Role: project field coordinator.",
      tools: ["Geo-tagged labels", "Crop mapping"], link: "", image: "assets/projects/helmets.svg" },
    { id: "heat", cat: "gis", featured: true, meta: "Google Earth Engine · Nigerian cities",
      title: "Land surface temperature & urban heat islands",
      text: "Landsat-based land surface temperature and urban heat island analysis for Nigerian cities.",
      more: "", tools: ["Earth Engine", "Landsat"], link: "", image: "assets/projects/heat.svg" },
    { id: "access", cat: "gis", meta: "ArcPy · Niger State",
      title: "Health facility accessibility, Kontagora",
      text: "Network service-area analysis of how far communities are from health facilities.",
      more: "", tools: ["ArcPy", "Network Analyst"], link: "", image: "assets/projects/access.svg" },
    { id: "sftas", cat: "gis", meta: "2021 — 2022 · World Bank SFTAS · Abia State",
      title: "Abia State building enumeration",
      text: "Large-scale building enumeration under the Abia State Fiscal Transparency, Accountability and Sustainability programme; led a team of five GIS analysts.",
      more: "", tools: ["Survey123", "Enumeration"], link: "", image: "assets/projects/sftas.svg" },
    { id: "itakpe", cat: "gis", meta: "2019 · B.Tech. thesis, FUTA",
      title: "Mapping iron ore deposits, Itakpe",
      text: "Geospatial mapping of iron ore deposits in the Itakpe mineralised zone, Kogi State.",
      more: "", tools: ["Remote sensing", "Geology"], link: "", image: "assets/papers/itakpe.svg" },

    { id: "livestock", cat: "dev", featured: true, meta: "FastAPI · React · Vercel",
      title: "Livestock disease surveillance platform",
      text: "A web platform for reporting and mapping animal disease cases, with dashboards for field officers and administrators.",
      more: "", tools: ["FastAPI", "React", "PostgreSQL"], link: "",
      links: [["View Dashboard", "https://milsat-4irt-zoonotic-db.vercel.app"], ["FastAPI Docs", "https://milsat-4irt-zoonotic-db.vercel.app/docs"]], image: "assets/projects/livestock.svg" },
    { id: "vaccination", cat: "dev", meta: "FastAPI · React",
      title: "Vaccination coverage dashboard",
      text: "An interactive dashboard for tracking vaccination activity by area, with filters, charts and a map.",
      more: "", tools: ["FastAPI", "React"], link: "https://vaccination-monitoring-dashboard.vercel.app/", linkText: "View Dashboard", image: "assets/projects/vaccination.svg" },
    { id: "puapi", cat: "dev", meta: "Python · FastAPI",
      title: "Polling unit search API",
      text: "A searchable API over a national polling unit dataset, filterable by state, LGA and ward.",
      more: "", tools: ["FastAPI", "Python"], link: "", image: "assets/projects/puapi.svg" },

    { id: "sarmaan", cat: "eng", featured: true, meta: "2025 · eHealth Africa · Kano & Jigawa",
      title: "SARMAAN II data pipelines",
      text: "Data collection and ETL for the safety and antimicrobial resistance study of azithromycin mass drug administration in children aged 1–59 months.",
      more: "Partnered with NIMR and state governments across 11 northern states. Forms, validation, pipelines and dashboards for Kano and Jigawa.",
      tools: ["ODK / Kobo", "ETL", "Power BI"], link: "", image: "assets/projects/sarmaan-kano.jpg",
      links: [["Kano dashboard", "https://app.powerbi.com/view?r=eyJrIjoiODA3ZTU4YmItYjQ2OS00MjUxLTkyYzQtY2ZiYWY2MWMzYjM1IiwidCI6IjE0NjYyNDQ1LWY4NjktNDc5OS1hNjlhLTA4Zjk2YzA4ZGQ3NiIsImMiOjZ9"], ["Jigawa dashboard", "https://app.powerbi.com/view?r=eyJrIjoiNDk2MzcxMGYtOWU5Ny00NjIyLWFkNzAtY2YyYzNlYzQ4MjBhIiwidCI6IjE0NjYyNDQ1LWY4NjktNDc5OS1hNjlhLTA4Zjk2YzA4ZGQ3NiIsImMiOjZ9"]] },
    { id: "edms", cat: "eng", meta: "2020 — 2021 · Federal Ministry of Works and Housing",
      title: "Enterprise geodatabase & EDMS",
      text: "Enterprise geodatabase and document management system on SQL Server for digital building plans, with staff training.",
      more: "", tools: ["SQL Server", "Enterprise GDB", "ArcGIS Online"], link: "", image: "assets/projects/edms.svg" },
    { id: "scraper", cat: "eng", meta: "Python",
      title: "Polling unit scraper to geodatabase",
      text: "A long-running scraper that compiled polling unit records into a file geodatabase, with handling for missing pages and inconsistent names.",
      more: "", tools: ["Python", "File geodatabase"], link: "", image: "assets/projects/scraper.svg" },
    { id: "sync", cat: "eng", meta: "ArcPy · ArcGIS Online",
      title: "Field survey sync pipeline",
      text: "An automated job that appends new and updates changed survey records into a hosted feature service, using key and fill rules.",
      more: "", tools: ["ArcPy", "ArcGIS Online"], link: "", image: "assets/projects/sync.svg" },

    { id: "drought", cat: "ana", meta: "Completed · M.Sc. thesis, University of Lagos",
      title: "Drought monitoring & prediction, Yobe State",
      text: "Spatio-temporal monitoring and machine-learning prediction of meteorological and agricultural drought using SPEI, VHI, EVI and crop yield.",
      more: "Published: “Integrating vegetation health indices and machine learning for early prediction of agricultural drought”, Hydrological Sciences Journal, Oct 2026. XGBoost reached 86.9% accuracy; all three models point to the northern LGAs as the highest-risk zone by 2030.",
      tools: ["SPEI", "VHI", "Machine learning"], link: "https://doi.org/10.1080/02626667.2026.2740781", linkText: "Read Paper", image: "assets/projects/drought.svg" },
    { id: "wnv", cat: "ana", meta: "2024 · EMCEI & GGT conferences",
      title: "West Nile virus incidence, New Mexico",
      text: "A five-year spatial analysis of West Nile virus incidence using Poisson kriging.",
      more: "", tools: ["Poisson kriging", "Spatial epidemiology"], link: "https://drive.google.com/file/d/1J_9hTcicagUsKg4qScHJl1nEx1TbpEYg/view?usp=sharing", linkText: "Read Paper", image: "assets/papers/west-nile.jpg" },
    { id: "obesity", cat: "ana", meta: "2024 · EMCEI conference",
      title: "Determinants of adolescent obesity, New Mexico",
      text: "Community-level determinants of adolescent obesity using a Bayesian belief network.",
      more: "", tools: ["Belief networks", "AI"], link: "https://drive.google.com/file/d/1mMn4uL6YR5jlV_zi5xkZz9xMkxlUHR60/view?usp=sharing", linkText: "Read Paper", image: "assets/papers/obesity.jpg" },
    { id: "smoking", cat: "ana", meta: "Dec 2024 · MedLIFE, Istanbul",
      title: "Smoking behaviour in New Mexico school districts",
      text: "Spatial dependence and determinants of smoking behaviour using spatial lag models.",
      more: "", tools: ["Spatial lag models", "Regression"], link: "https://drive.google.com/file/d/1734525R8w7nK7ACv1X705S3hBwaWA1FA/view?usp=sharing", linkText: "Read Paper", image: "assets/papers/smoking.svg" }
  ],

  publications: [
    { title: "Integrating vegetation health indices and machine learning for early prediction of agricultural drought", authors: "Badru G., Odunuga S. & Adeyemi M.A.", venue: "Hydrological Sciences Journal (Taylor & Francis) · Oct 2026 · doi:10.1080/02626667.2026.2740781", type: "Journal article", link: "https://doi.org/10.1080/02626667.2026.2740781", image: "assets/papers/drought-hsj.jpg" },
    { title: "Spatial dependence and determinants of smoking behavior in New Mexico school districts: an application of spatial lag models", authors: "Okeke O.J., Adeyemi M.A., et al.", venue: "Mediterranean Life Science Union (MedLIFE) Annual Meeting, Istanbul · Dec 2024", link: "https://drive.google.com/file/d/1734525R8w7nK7ACv1X705S3hBwaWA1FA/view?usp=sharing", image: "assets/papers/smoking.svg" },
    { title: "Elucidating community-level determinants of adolescent obesity in New Mexico: an artificial intelligence approach using belief network", authors: "Okeke O.J., Adeyemi M.A., et al.", venue: "6th Euro-Mediterranean Conference for Environmental Integration (EMCEI) · May 2024", link: "https://drive.google.com/file/d/1mMn4uL6YR5jlV_zi5xkZz9xMkxlUHR60/view?usp=sharing", image: "assets/papers/obesity.jpg" },
    { title: "Modeling the spatial incidence of West Nile virus in New Mexico: a 5-year analysis using Poisson kriging and mean squared error assessment", authors: "Okeke O.J., Adeyemi M.A., et al.", venue: "EMCEI · May 2024, and COEUS Institute GGT Conference · Feb 2024", link: "https://drive.google.com/file/d/1J_9hTcicagUsKg4qScHJl1nEx1TbpEYg/view?usp=sharing", image: "assets/papers/west-nile.jpg" },
    { title: "Geospatial mapping of iron ore deposits in Itakpe mineralized zone, Kogi State, North Central Nigeria", authors: "Akinwumiju A.S. & Adeyemi M.A.", venue: "B.Tech. thesis, Federal University of Technology, Akure · 2019", link: "", image: "assets/papers/itakpe.svg" }
  ],

  certifications: [
    ["Nov 2026", "Spatial Data Science: The New Frontier in Analytics", "Esri"],
    ["Jan 2025", "Free certification", "Matt Forrest"],
    ["Jul 2024", "Geo Web App Building with Open-Source Tools", "Geoversity"],
    ["Feb 2024", "GIS Mapping and Spatial Analysis", "University of Toronto"],
    ["Jun 2023", "Google Project Management", "Google"],
    ["Mar 2023", "The Complete 2023 Web Development Bootcamp", ""],
    ["Nov 2022", "Geospatial Developer Mentorship Program", ""],
    ["Jul 2022", "ArcGIS Pro Basic and Advanced", "Esri"],
    ["Jul 2022", "Getting Started with Spatial Analysis", "Esri"],
    ["Dec 2020", "Introduction to Drone Mapping", "Esri"],
    ["Nov 2020", "Geospatial Applications for Disaster Risk Management", "IIRS"],
    ["Jun 2020", "Introduction to Data Science", "Coursera"]
  ],

  talks: [
    ["Dec 2024", "MedLIFE Annual Meeting, Istanbul", "Spatial determinants of smoking behaviour"],
    ["May 2024", "6th Euro-Mediterranean Conference for Environmental Integration", "West Nile virus incidence; adolescent obesity determinants"],
    ["Feb 2024", "COEUS Institute — 1st International Conference on Geo-science and Geospatial Technology", "West Nile virus incidence"],
    ["2018", "3rd Annual Nigeria Mining Week, Abuja", "Participant"]
  ],

  awards: [
    ["2023 — present", "Team lead, Milsat Aspirant Programme (MAP)", "Training aspiring analysts in geospatial skills"],
    ["2017 — 2019", "Dean's list, FUTA", "5.0 CGPA"],
    ["2022 — present", "Member, Spatial and Data Science Society of Nigeria", ""],
    ["2018", "Member, Geo-information Society of Nigeria (GEOSON)", ""]
  ]
};
