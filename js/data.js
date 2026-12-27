// All site content lives here. Edit this file to update both pages.
// Leave link as "" until a project has a public page; the button then hides.
window.SITE = {
  name: "Michael Adebisi Adeyemi",
  short: "Michael Adeyemi",
  title: "Geospatial Data Analyst · GIS Project Manager",
  mission: "I plan and run large field-data and mapping programmes, then turn the results into spatial analyses, web maps and dashboards that help health, agriculture and environment teams across Nigeria make decisions.",
  location: "Ikorodu, Lagos, Nigeria",
  email: "adeyemi.adebisimichael@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/",   // replace with your profile URL
    github: "https://github.com/",           // replace with your GitHub URL
    scholar: ""                               // add Google Scholar / ResearchGate URL if you have one
  },
  photo: "assets/michael-adeyemi.jpg",
  cv: "", // e.g. "assets/Michael-Adeyemi-CV.pdf" once you add the file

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
      "Design and deploy ODK/KoboToolbox forms with geospatial fields and validation for mortality, AMR, pharmacy and census surveys; test forms before launch.",
      "Write SOPs, train field staff and oversee data quality across the full data lifecycle.",
      "Build ETL pipelines and dashboards using cloud platforms, Esri tools and Power BI.",
      "Projects: mortality and AMR in Kano, AMR in Jigawa, mass drug administration in Kano."] },
    { when: "Feb 2021 — present", role: "GIS Project Manager", org: "Milsat Technologies Ltd", points: [
      "Planned and delivered 75+ GIS projects, covering scope, budget and timelines.",
      "Managed over a billion data records collected by 5,000+ field collectors in agriculture, environment and health.",
      "Led a team of 60+ GIS analysts, cartographers and data scientists; ran quality control on datasets, maps and visualisations.",
      "Built web maps and monitoring dashboards for technical and non-technical audiences."] },
    { when: "2 weeks", role: "GIS Project Manager (Consultant)", org: "Direct Consulting and Logistics Ltd", points: [
      "SHARP (HPV vaccination and adolescent health research): kept the state dashboard in sync with the enumeration app, checked incoming data and trained enumerators in the field."] },
    { when: "Nov 2020 — Jan 2021", role: "GIS Support Staff", org: "Power Build Nigeria Ltd", points: [
      "Helped build an enterprise geodatabase and document management system on SQL Server for the Department of Urban and Regional Planning, Federal Ministry of Works and Housing.",
      "Support trainer for two weeks of enterprise geodatabase, EDMS and ArcGIS Online training."] },
    { when: "Mar 2020 — Mar 2021", role: "GIS Project Assistant", org: "Spatial Layer Limited", points: [
      "Abaji customer enumeration with Survey123, and building enumeration for the World Bank–funded Abia State SFTAS programme, where I led a team of five GIS analysts.",
      "Supported cadastral mapping and land administration projects."] },
    { when: "Mar 2020 — Mar 2021", role: "GIS Analyst (NYSC)", org: "Nigerian Meteorological Agency (NiMet)", points: [
      "Mapped temperature, rainfall and extreme weather trends; produced geospatial products for drought monitoring and early warning."] },
    { when: "Jun 2018 — Dec 2019", role: "Intern", org: "Practical GIS International", points: [
      "Supplied and processed high-resolution imagery for the National Population Commission's enumeration area demarcation.",
      "Ad hoc staff for USAID and the Society for Family Health, mapping hotspots across Abuja's local governments."] }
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
      tools: ["ArcGIS Dashboards", "Web Map", "Vegetation indices"], link: "" },
    { id: "zerodose", cat: "gis", featured: true, meta: "US-CDC · Milsat Technologies · Niger State",
      title: "Mapping zero-dose children in Niger State",
      text: "Mapped children aged 0–5 who had never received a vaccine, starting in Gbakogi Ward, Katcha LGA, then expanding to Rafi, Mariga and Kontagora LGAs.",
      more: "Role: project field coordinator. Zero-dose children face a higher risk of preventable disease, so locating them guides outreach.",
      tools: ["Field enumeration", "Web maps"], link: "" },
    { id: "helmets", cat: "gis", featured: true, meta: "NASA Harvest · Milsat Technologies",
      title: "“Helmets” crop labelling",
      text: "Scalable field collection of geo-referenced crop labels, paired with satellite imagery for crop-type mapping.",
      more: "Role: project field coordinator.",
      tools: ["Geo-tagged labels", "Crop mapping"], link: "" },
    { id: "heat", cat: "gis", featured: true, meta: "Google Earth Engine · Nigerian cities",
      title: "Land surface temperature & urban heat islands",
      text: "Landsat-based land surface temperature and urban heat island analysis for Nigerian cities.",
      more: "", tools: ["Earth Engine", "Landsat"], link: "" },
    { id: "access", cat: "gis", meta: "ArcPy · Niger State",
      title: "Health facility accessibility, Kontagora",
      text: "Network service-area analysis of how far communities are from health facilities.",
      more: "", tools: ["ArcPy", "Network Analyst"], link: "" },
    { id: "sftas", cat: "gis", meta: "2021 — 2022 · World Bank SFTAS · Abia State",
      title: "Abia State building enumeration",
      text: "Large-scale building enumeration under the Abia State Fiscal Transparency, Accountability and Sustainability programme; led a team of five GIS analysts.",
      more: "", tools: ["Survey123", "Enumeration"], link: "" },
    { id: "itakpe", cat: "gis", meta: "2019 · B.Tech. thesis, FUTA",
      title: "Mapping iron ore deposits, Itakpe",
      text: "Geospatial mapping of iron ore deposits in the Itakpe mineralised zone, Kogi State.",
      more: "", tools: ["Remote sensing", "Geology"], link: "" },

    { id: "livestock", cat: "dev", featured: true, meta: "FastAPI · React · Vercel",
      title: "Livestock disease surveillance platform",
      text: "A web platform for reporting and mapping animal disease cases, with dashboards for field officers and administrators.",
      more: "", tools: ["FastAPI", "React", "PostgreSQL"], link: "" },
    { id: "vaccination", cat: "dev", meta: "FastAPI · React",
      title: "Vaccination coverage dashboard",
      text: "An interactive dashboard for tracking vaccination activity by area, with filters, charts and a map.",
      more: "", tools: ["FastAPI", "React"], link: "" },
    { id: "puapi", cat: "dev", meta: "Python · FastAPI",
      title: "Polling unit search API",
      text: "A searchable API over a national polling unit dataset, filterable by state, LGA and ward.",
      more: "", tools: ["FastAPI", "Python"], link: "" },

    { id: "sarmaan", cat: "eng", featured: true, meta: "2025 · eHealth Africa · Kano & Jigawa",
      title: "SARMAAN II data pipelines",
      text: "Data collection and ETL for the safety and antimicrobial resistance study of azithromycin mass drug administration in children aged 1–59 months.",
      more: "Partnered with NIMR and state governments across 11 northern states. Forms, validation, pipelines and dashboards for Kano and Jigawa.",
      tools: ["ODK / Kobo", "ETL", "Power BI"], link: "" },
    { id: "edms", cat: "eng", meta: "2020 — 2021 · Federal Ministry of Works and Housing",
      title: "Enterprise geodatabase & EDMS",
      text: "Enterprise geodatabase and document management system on SQL Server for digital building plans, with staff training.",
      more: "", tools: ["SQL Server", "Enterprise GDB", "ArcGIS Online"], link: "" },
    { id: "scraper", cat: "eng", meta: "Python",
      title: "Polling unit scraper to geodatabase",
      text: "A long-running scraper that compiled polling unit records into a file geodatabase, with handling for missing pages and inconsistent names.",
      more: "", tools: ["Python", "File geodatabase"], link: "" },
    { id: "sync", cat: "eng", meta: "ArcPy · ArcGIS Online",
      title: "Field survey sync pipeline",
      text: "An automated job that appends new and updates changed survey records into a hosted feature service, using key and fill rules.",
      more: "", tools: ["ArcPy", "ArcGIS Online"], link: "" },

    { id: "drought", cat: "ana", meta: "In progress · M.Sc. thesis",
      title: "Drought monitoring & prediction, Yobe State",
      text: "Spatio-temporal monitoring and machine-learning prediction of meteorological and agricultural drought using SPEI, VHI, EVI and crop yield.",
      more: "", tools: ["SPEI", "VHI", "Machine learning"], link: "" },
    { id: "wnv", cat: "ana", meta: "2024 · EMCEI & GGT conferences",
      title: "West Nile virus incidence, New Mexico",
      text: "A five-year spatial analysis of West Nile virus incidence using Poisson kriging.",
      more: "", tools: ["Poisson kriging", "Spatial epidemiology"], link: "" },
    { id: "obesity", cat: "ana", meta: "2024 · EMCEI conference",
      title: "Determinants of adolescent obesity, New Mexico",
      text: "Community-level determinants of adolescent obesity using a Bayesian belief network.",
      more: "", tools: ["Belief networks", "AI"], link: "" },
    { id: "smoking", cat: "ana", meta: "Dec 2024 · MedLIFE, Istanbul",
      title: "Smoking behaviour in New Mexico school districts",
      text: "Spatial dependence and determinants of smoking behaviour using spatial lag models.",
      more: "", tools: ["Spatial lag models", "Regression"], link: "" }
  ],

  publications: [
    { title: "Spatial dependence and determinants of smoking behavior in New Mexico school districts: an application of spatial lag models", authors: "Okeke O.J., Adeyemi M.A., et al.", venue: "Mediterranean Life Science Union (MedLIFE) Annual Meeting, Istanbul · Dec 2024", link: "" },
    { title: "Elucidating community-level determinants of adolescent obesity in New Mexico: an artificial intelligence approach using belief network", authors: "Okeke O.J., Adeyemi M.A., et al.", venue: "6th Euro-Mediterranean Conference for Environmental Integration (EMCEI) · May 2024", link: "" },
    { title: "Modeling the spatial incidence of West Nile virus in New Mexico: a 5-year analysis using Poisson kriging and mean squared error assessment", authors: "Okeke O.J., Adeyemi M.A., et al.", venue: "EMCEI · May 2024, and COEUS Institute GGT Conference · Feb 2024", link: "" },
    { title: "Geospatial mapping of iron ore deposits in Itakpe mineralized zone, Kogi State, North Central Nigeria", authors: "Akinwumiju A.S. & Adeyemi M.A.", venue: "B.Tech. thesis, Federal University of Technology, Akure · 2019", link: "" }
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
