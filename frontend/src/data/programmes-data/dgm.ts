import type { Programme, CurriculumSectionData } from "./types";
import { programmeFeeFaq, sharedPricingCard } from "./pricing";
import { dgmStudentCategories, dgmStudents } from "@/data/students";
import { facultyMembers } from "@/data/faculty";

const dgmCurriculumSection: CurriculumSectionData = {
  eyebrow: "WORLD-CLASS EDUCATION",
  titleHighlight: "AI-Ready:",
  titleRest: "Hands-on Learning",
  subtitle: "We trained to contribute in real business environments—earning recognition from managers",
  tabOrder: [
    "courses",
    "collaboration",
    "cultural",
    "business",
  ],
  skillsData: {
    previewSkills: ["Data-Driven Marketing", "SEO, GEO & AEO and ASO", "AI-Powered Content Strategy", "Growth Hack Strategy", "Social Media Strategy",
      "Google/Meta Ads - Scale & Measure ROI", "Google My Business Profile", "Peer publishing", "Email & Whatsapp Automation",
      "Analytics with Excel & Power BI", "Prompt Patterns", "Interviewing Skills", "Loyalty Programs", "Performance Measurement"],
    modalTitle: "Skills and tools you'll learn",
    modalSkillsGain: {
      title: "Skills you'll gain",
      skills: [
        "Data-Driven Marketing", "Marketing", "Data Storytelling", "Social Media Strategy",
        "Spreadsheet Software", "Campaign Management", "Paid media", "Email Marketing",
        "Online Advertising", "Social Media Marketing", "Prompt Patterns", "Interviewing Skills",
        "Social Media Management", "Order Fulfillment", "Search Engine Optimization",
        "Media Planning", "Loyalty Programs", "Performance Measurement", "E-Commerce"
      ]
    },
    modalToolsLearn: {
      title: "Tools you'll learn",
      tools: ["Google Ads", "Google Analytics", "Canva"]
    }
  },
  tabLabels: { cultural: "Tools & Technology" },
  items: [
    {
      id: "dubai",
      term: "Month 01",
      title: "Digital Marketing Foundation",
      termImage: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1784609214/Charters-classroom_g8znqy.avif",
      badges: [
        { text: "Beginner", className: "bg-black text-white text-xs px-2 py-1 font-semibold ml-2" },
      ],
      outcome: "Understanding AI impact on Marketing & Customer persona, Build a website + write SEO content, Google ranking best practices",
      project: undefined,
      courses: {
        initial: [
          { code: "MAST 101", title: "Digital Marketing Orientation & Consumer Sentiments, sales funnel & 4Ps/7Ps" },
          { code: "MAST 201", title: "Understanding AI - Gen AI and Agentic AI; Assistive and Autonomous Marketing (ChatGPT, Claude and Priplexity)" },
          { code: "MAST 301", title: "Introduction of ai-driven customer understanding & journey mapping" },
          { code: "MAST 401", title: "Website UX Principles + Tools, domains, hosting, DNS, browsers - Designing Landing Pages that Convert" },
          { code: "MAST 501", title: "AI-Powered Graphic design for websites & social media calender (Canva, adobe)" },
        ],
        more: [
          { code: "SAMA 101", title: "Website plugins - Ai-chatbot, lead form, WhatsApp button" },
          { code: "SAMA 201", title: "Introduction of SEO, AEO & GEO difference with ranking factors" },
          { code: "SAMA 301", title: "On-Page SEO — Titles, Meta, Topic Clusters, internal links" },
          { code: "SAMA 401", title: "Keyword research & Search-intent mapping, Google trands analysis" },
          { code: "FIFI 101", title: "AI-Powered competitor Analysis, google (E-E-A-T) model & google penalization" },
          { code: "PRTC 101", title: "Corporate english specking" },
          { code: "COMM 101", title: "Profesonal personal branding" },
          { code: "COMM 201", title: "Profesonal digital Networking" },
        ],
      },
      business: [
        { title: "Discuss sustainable solutions, renewable energy, green technology with world leaders, businesses, and investors.", subtitle: "The World Green Economy Summit" },
        { title: "Delve into the private luxury aviation market and understand the ins and outs of a $100B exclusive industry.", subtitle: "Middle East Business Aviation Summit" },
        { title: "Explore the niche laboratory and instrumentation industry and see how high-tech industries work.", subtitle: "ArabLAB Expo" },
        { title: "Get a taste of the global sweet, confectionery, bakery, and snack food industry.", subtitle: "Yummex Food Exhibition, Middle East" },
        { title: "Visit YallaMarket, which is redefining the grocery shopping experience, & Huspy, which is transforming the real estate landscape." },
        { title: "Learn about the Emirates airline's operations, logistics, and customer service strategies.", subtitle: "Emirates Airline Headquarters" },
      ],
      cultural: [
        { title: "Take a thrilling desert safari through the Dubai Desert & live the traditional Arabic life.", subtitle: "Dubai Inner Desert" },
        { title: "Cruise in a traditional wooden boat and witness the historical landmarks.", subtitle: "Dhow Cruise" },
        { title: "Soak in the history of Dubai from its beginnings as a fishing village to its modern metropolis.", subtitle: "Dubai Museum, Al Fahidi Fort" },
        { title: "Bargain for gold jewelry, learn about goldsmithing at the largest gold market in the world.", subtitle: "Dubai Gold Souk" },
        { title: "Get the inside hook on how the world's tallest building was planned, & constructed.", subtitle: "Burj Khalifa" },
      ],
      culturalVariant: "orange",
      culturalImage: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1784830095/chartersunion-digital-marketing-standard-tools_w8pezj.avif",
    },
    {
      id: "india",
      term: "Month 02",
      title: "AI-Powered SEO, GEO & AEO and ASO",
      termImage: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1786642832/chartersunion-student-hand-on-project_zguqdf.avif",
      badges: [],
      outcome: "Rank content on Google, grow organic social following",
      project: undefined,
      courses: {
        initial: [
          { code: "MAST 102", title: "Technical SEO, SERP, Keywords, On-Page SEO, Crawl engineering, Rendering,  Schema markup site speed, Core Web Vitals, sitemaps" },
          { code: "MAST 202", title: "Off-Page SEO, SEO Analytics & Reporting, SEO-Led Growth, Knowledge graph, EEAT engineering, Topical maps, Competitor web analysis with AI" },
          { code: "MAST 302", title: "Google Search Console & Tag Manager setup" },
          { code: "MAST 402", title: "Backlink building: white hat strategies" },
          { code: "MAST 502", title: "Locazation architecture & GBP domination" },
        ],
        more: [
          { code: "SAMA 102", title: "Instagram Marketing - Reels, hashtags, algorithm" },
          { code: "SAMA 202", title: "Facebook Page & Group marketing" },
          { code: "SAMA 302", title: "YouTube channel setup & video SEO" },
          { code: "SAMA 402", title: "LinkedIn for personal branding & B2B" },
          { code: "FIFI 102", title: "Structure thinking" },
          { code: "PRTC 102", title: "Personal Video creator studio" },
          { code: "COMM 102", title: "Body language training" },
        ],
      },
      collaboration: [
        { title: "Data-driven decision making" },
        { title: "Genetic engineering" },
      ],
      business: [
        { title: "See what makes Indian Unicorns truly special.", subtitle: "StartUp Grind New Delhi" },
        { title: "See how street vendors of India make more money than Silicon Valley startUps.", subtitle: "Gurgaon's Banjara Market" },
        { title: "Explore fashion & business at one of the largest leather fairs in Asia.", subtitle: "The Indian Leather Fair (May)" },
        { title: "Discover global F&B trends at India's largest food ingredients & flavoring fairs.", subtitle: "The Flagship AAHAR 204" },
        { title: "Visit Zomato, which is redefining the Food Delivery market, & PayTM, which is bringing electronic banking to 1B+ Indians" },
        { title: "Get up close with the management and see how the largest Indian conglomerates actually work.", subtitle: "Reliance & Tata HQs." },
      ],
      cultural: [
        { title: "Witness the spectacular military parade and cultural pageantry on India's Republic Day.", subtitle: "Republic Day Parade (New Delhi, Jan 26)" },
        { title: "Immerse in the vibrant Holi festivities, a celebration of spring with colorful powders, music, and dance.", subtitle: "Holi Festival of Colors (Pan-India)" },
        { title: "Travel through India's villages to uncover grassroot innovations.", subtitle: "'Shodh Yatra'" },
        { title: "Witness the majestic elephants participating in processions at this unique festival.", subtitle: "Elephant Festival, Jaipur" },
        { title: "Visit the landmark literature festival featuring talks, and readings by global authors.", subtitle: "Jaipur Literature Festival" },
      ],
      culturalImage: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1784830095/chartersunion-digital-marketing-ai-tools_vexjae.avif",
    },
    {
      id: "singapore",
      term: "Month 03",
      title: "AI-Powered Marketing Analytics with Excel & Power BI",
      termImage: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1786642832/chartersunion-student-build-ai-agent-for-scale_ifrulw.avif",
      badges: [
        { text: "Intermediate", className: "bg-black text-white text-xs px-2 py-1 font-semibold ml-2" },
      ],
      project: undefined,
      courses: {
        initial: [
          { code: "MAST 103", title: "Developing a Content with Flywheel Strategy, Goals, User Personas, Content Types, Channel Selection & Distributing and Promoting Content" },
          { code: "MAST 203", title: "Content Calendar creation & Optimization, Content Performance analysis Post, Email, WhatsApp(30-day plan)" },
          { code: "MAST 303", title: "Google Tag Manager and Google Analytics 4 — setup, events, goals" },
          { code: "MAST 403", title: "Whatsapp growth marketing & automation— list building, segmentation" },
          { code: "MAST 503", title: "Bulk Email marketing strategy, automation, analysis" },
        ],
        more: [
          { code: "SAMA 103", title: "ABM strategy + Campaign Content Calendar creation — subject lines, CTAs, design" },
          { code: "SAMA 203", title: "Conversion Rate Optimisation (CRO) & heatmaps" },
          { code: "SAMA 303", title: "Marketing funnel mapping (TOFU/MOFU/BOFU)" },
          { code: "SAMA 403", title: "Google Data Studio dashboards & reporting" },
          { code: "FIFI 103", title: "Mobile Marketing" },
          { code: "PRTC 103", title: "Viral Grwoth hack Gtrategy" },
          { code: "COMM 103", title: "Leadership social impact training" },
          { code: "COMM 203", title: "Personal Video grwoth strategy creator studio" },
        ],
      },
      moreCoursesGray: true,
      collaboration: [{ title: "Angel investing & alternate investments" }],
      business: [
        { title: "See how innovation meets inspiration in Singapore.", subtitle: "Singapore MetaExpo 2025." },
        { title: "Visit the world's leading Fintech company and step into the future of Finance.", subtitle: "Paypal Innovation Lab." },
        { title: "Unravel Financial Insights at IRAS Singapore.", subtitle: "Inland Revenue Authority of Singapore." },
        { title: "Discover Vertical Farming where Innovation meets Sustainability and experience the future of food.", subtitle: "Sky Greens Farm Tour." },
        { title: "Explore tomorrow's technology where ideas become reality.", subtitle: "Microsoft Technology Centre." },
      ],
      cultural: [
        { title: "Witness grand parades on Singapore National Day.", subtitle: "Singapore National Day (August 9)" },
        { title: "Immerse yourself in the history and heritage of Singapore.", subtitle: "Singapore National Museum." },
        { title: "Discover Asia's cultural mosaic at the", subtitle: "Asian Civilisations Museum." },
        { title: "Visit Singapore's cultural heartbeat where tradition meets modernity.", subtitle: "Chinatown Singapore." },
        { title: "Discover Singapore's military legacy.", subtitle: "Fort Siloso" },
      ],
      culturalImage: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1784830095/chartersunion-digital-marketing-ai-tools_vexjae.avif",
    },
    {
      id: "ghana",
      term: "Month 04",
      title: "Google/Meta Ads - Architecture, Plan, Validate, Auction, Bidding, Scale & Measure ROI ",
      termImage: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1784609214/Charters-classroom_g8znqy.avif",
      badges: [
        { text: "Advanced", className: "bg-black text-white text-xs px-3 py-1 font-semibold" },
      ],
      highlight: "Faculty Guided Internship Program ",
      outcome: "Set up & manage paid campaigns with real budgets",
      project: undefined,
      courses: {
        initial: [
          { code: "MAST 104", title: "Introduction to PPC: how ad auctions work" },
          { code: "MAST 204", title: "Google Search Ads: structure, match types, extensions, Account architecture for automation" },
          { code: "MAST 304", title: "Auction mechanics, Quality Score deep dive, Smart Bidding (tCPA, tROAS, MaxConv, MaxConvValue)" },
          { code: "MAST 404", title: "Portfolio strategies, Bid strategy testing, Budget pacing, Conversion value rules" },
          { code: "MAST 504", title: "Advanced Search (RSA pinning, AI Max, negatives, search themes)" },
        ],
        more: [
          { code: "SAMA 104", title: "Shopping feed engineering, custom labels, PMax asset groups" },
          { code: "SAMA 204", title: "Audience signals, Brand exclusions, PMax + Standard Shopping hybrid, Scripts for placement & search-term mining" },
          { code: "SAMA 304", title: "YouTube ABCDs creative framework, Video Reach, Video Action, Demand Gen campaigns, Display & Discovery" },
          { code: "SAMA 404", title: "Customer match + lookalikes, App Campaigns (ACi/ACe), Brand Lift & Search Lift studies, Full-funnel attribution" },
          { code: "FIFI 104", title: "Meta Ads Manager - Facebook & Instagram Account simplification" },
          { code: "PRTC 104", title: "Meta auction dynamics, Advantage+ Shopping (ASC) vs BAU, Advantage+ App, CBO vs ABO, Ad set consolidation" },
          { code: "COMM 104", title: "Learning phase exit, Cost cap vs bid cap vs lowest cost, ROAS-based scaling, Audience consolidation" },
          { code: "COMM 204", title: "Creative concept vs iteration framework, UGC pipeline & hook libraries, Dynamic creative" },
          { code: "COMM 304", title: "Frequency & CPMr management, CAPI + server-side GTM, Event Match Quality (EMQ)" },
          { code: "COMM 404", title: "Aggregated Event Measurement, iOS 17/18 attribution, Geo holdout testing" },
          { code: "COMM 504", title: "Custom audiences, lookalike, and retargeting, Ad copywriting - hook, body, CTA frameworks" },
          { code: "COMM 604", title: "Google partner Display & YouTube Ads" },
        ],
      },
      moreCoursesGray: true,
      business: [
        { title: "Understand how trade in Africa unfolds at a world record pace!", subtitle: "Ghana International Trade Fair" },
        { title: "Witness Africa's cutting edge agricultural technology and unique innovations.", subtitle: "AgriTech Ghana" },
        { title: "Meet early stage startups at MEST Accra, Meltwater Incubator & BlueSpace Ghana, pan-African incubators supporting tech startups" },
        { title: "Learn how Ghana's cocoa & cashews industry is thriving.", subtitle: "Nestle HQs, Accra" },
        { title: "Meet global investors bullish on Africa.", subtitle: "Ghana Investment Forum" },
      ],
      businessNote: "Summer: Teaching Fellowship or Internship",
      cultural: [
        { title: "Explore Ghana's vibrant second hand market.", subtitle: "Kantamanto Market, Accra" },
        { title: "Walk the British colonial history of Ghana on an Independence Tour.", subtitle: "Accra, Ghana" },
        { title: "See how small businesses become energy self-sufficient using BioGas plants.", subtitle: "Kumasi, Ghana" },
      ],
      culturalImage: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1784830094/chartersunion-digital-marketing-analysis-tool_eucpz5.avif",
    },
    {
      id: "usa",
      term: "Month 05",
      title: "CRM & Internship",
      termImage: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1786642832/chartersunion-student-build_-personal-brand_d135q4.avif",
      badges: [
        { text: "In-Class Faculty-Guided Internship", className: "bg-black text-white text-xs px-2 py-1 font-semibold" },
        { text: "PRO", className: "bg-black text-white text-xs px-2 py-1 font-semibold ml-2" },
      ],
      project: undefined,
      courses: {
        initial: [
          { code: "MAST 105", title: "E-Commerce landscape in India — Amazon, Flipkart, Shopify" },
          { code: "MAST 205", title: "Product listing optimization — titles, images, A+ content" },
          { code: "MAST 305", title: "Performance marketing for e-commerce (Shopping Ads)" },
          { code: "MAST 405", title: "Meta Catalog & dynamic product ads" },
          { code: "MAST 505", title: "Influencer marketing & Peer Publishing — micro vs macro, ROI" },
        ],
        more: [
          { code: "SAMA 105", title: "AI tools — ChatGPT, Canva AI, Jasper, Copy.ai" },
          { code: "SAMA 205", title: "Video marketing & Reels strategy" },
          { code: "SAMA 305", title: "Online Reputation Management (ORM)" },
          { code: "SAMA 405", title: "App Marketing & ASO basics" },
        ],
      },
      moreCoursesGray: true,
      collaboration: [
        { title: "AI driven entrepreneurship" },
        { title: "Healthcare management" },
      ],
      business: [
        { title: "Get a glimpse into new research and products at Google's HQ.", subtitle: "Googleplex" },
        { title: "See how animated blockbusters come to life at VFX studio Pixar.", subtitle: "Pixar HQs" },
        { title: "Get the BTS on Silicon Valley's top incubator behind Airbnb & Dropbox.", subtitle: "Y Combinator's Demo Day" },
        { title: "Get an immersive insight into cutting-edge space technology.", subtitle: "Space X HQs" },
        { title: "Delve into hackers' minds at the world's top hackers' conference.", subtitle: "Black Hat USA" },
        { title: "Dive into the latest in the world of Robots, AI, Metaverse, & Green tech.", subtitle: "Consumer Electronics Show, Vegas" },
      ],
      cultural: [
        { title: "Witness a live IPO at the", subtitle: "NASDAQ, New York" },
        { title: "Experience the historic American power centers.", subtitle: "Pentagon, & Capitol" },
        { title: "Experience the intersection of art and technology.", subtitle: "Berkeley Art Museum" },
        { title: "Traverse the American colonial & civil war history across the eat coast.", subtitle: "Various Cities (east coast)" },
        { title: "Volunteer at the world's largest music stage.", subtitle: "Ultra Music Festival" },
      ],
      culturalImage: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1784830095/chnarterunion-automation-tool_tvwboh.avif",
    },
    {
      id: "argentina",
      term: "Month 06",
      title: "Growth Engineer, PRO & Faculty guided internship",
      termImage: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1786642832/chartersunion-student-at-networking-events_iutdjm.avif",
      badges: [
        { text: "On Campus", className: "bg-black text-white text-xs px-2 py-1 font-semibold" },
        { text: "PRO", className: "bg-black text-white text-xs px-2 py-1 font-semibold ml-2" },
      ],
      project: undefined,
      courses: {
        initial: [
          { code: "MAST 106", title: "Full-funnel 360° campaign strategy" },
          { code: "MAST 206", title: "Digital marketing for local businesses" },
          { code: "MAST 306", title: "The Growth Engineer and growth hack" },
          { code: "MAST 406", title: "Freelancing — platforms, pricing, proposals" },
          { code: "MAST 506", title: "Portfolio building — case studies, personal brand" },
        ],
        more: [
          { code: "SAMA 106", title: "Agency model — client management, retainers" },
          { code: "SAMA 206", title: "Resume + LinkedIn optimization for DM jobs" },
          { code: "SAMA 306", title: "Interview preparation — mock rounds" },
          { code: "SAMA 406", title: "Emerging trends 2025 — AI, voice, short video" },
          { code: "FIFI 106", title: "CAPSTONE: Full campaign presentation" },
        ],
      },
      moreCoursesGray: true,
      business: [
        { title: "Learn how agribusiness is driving innovation at", subtitle: "Los Grobo Group's headquarters" },
        { title: "Understand Argentina's renewable energy transition at", subtitle: "YPF Luz" },
        { title: "Explore the entrepreneurial ecosystem of", subtitle: "Buenos Aires' Distrito Arcos and Palermo Soho." },
      ],
      cultural: [
        { title: "Experience the traditions of the", subtitle: "Pampas region, Argentina's agricultural heartland." },
        { title: "Immerse yourself in the passion of Argentine football at", subtitle: "La Bombonera Stadium." },
        { title: "Discover the artistic and cultural vibrancy of", subtitle: "San Telmo and La Boca." },
      ],
      culturalImage: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1784830095/chnarterunion-automation-tool_tvwboh.avif",
    },
    {
      id: "europe",
      term: "Month 07",
      title: "Capstone: Build & Launch a Digital Marketing Agency",
      termImage: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1784609214/Charters-classroom_g8znqy.avif",
      badges: [
        { text: "PRO", className: "bg-black text-white text-xs px-2 py-1 font-semibold ml-2" },
      ],
      outcome: "Pai-Lam help to build won digital company",
      project: undefined,
      courses: {
        initial: [],
        more: [],
      },
      moreCoursesGray: true,
      collaboration: [
        { title: "International trade & business" },
        { title: "Business of chemicals & bio-technology" },
      ],
      collaborationTextBlack: true,
      business: [
        { title: "Learn how Spain is innovating in renewable energy and sustainability at a global leader in clean power.", subtitle: "Iberdrola Headquarters, Madrid" },
        { title: "Immerse yourself in entrepreneurial creativity and emerging startups at Madrid's leading innovation hub.", subtitle: "La Nave Innovation Hub, Madrid" },
        { title: "Explore cutting-edge retail innovation and operations at Spain's largest department store group.", subtitle: "El Corte Inglés Headquarters, Madrid" },
      ],
      cultural: [
        { title: "Immerse yourself in Spain's rich artistic heritage at two of the world's most renowned museums.", subtitle: "Prado Museum and Reina Sofia Museum, Madrid, Spain" },
        { title: "Discover Madrid's vibrant street art, bohemian culture, and countercultural energy.", subtitle: "Lavapiés and Malasaña Districts, Madrid" },
        { title: "Step into royalty and explore Spain's rich history at the largest functioning palace in Europe.", subtitle: "Royal Palace of Madrid, Madrid" },
      ],
      culturalImage: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1784830095/chnarterunion-automation-tool_tvwboh.avif",
    },

  ],
};

// DGM — Digital Growth & Marketing course data
export const dgm: Programme = {
  id: "2",
  slug: "digital-growth-and-marketing",
  // Dropdown Data
  dropdown: {
    title: "DGM™ (Digital Growth & Marketing)",
    description:
      "Industry-focused program that bridges the gap between academic learning and corporate requirements. Emphasis on practical skills, live projects, and leadership development through hands-on experience with real business challenges.",
    duration: "7 Months Full-time",
    stats: [
      { value: "24", label: "MONTHS" },
      { value: "200+", label: "CASE STUDIES" },
      { value: "127+", label: "COMPANIES" },
      { value: "93%", label: "SUCCESS RATE" },
    ],
    link: "/post-graduate-diploma-in-management",
    imageUrl: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1784310639/class-of-DGM_Digital_Growth_Marketing_kilwdn.avif",
  },

  // Card Data
  card: {
    image: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1784310639/class-of-DGM_Digital_Growth_Marketing_kilwdn.avif",
    hasVideo: false,
    title: "DGM™(Digital Growth & Marketing)",
    level: "Certified",
    certificateType: "Corporate Certificate",
    description:
      "Master AI-driven performance marketing, SEO, social media, e-commerce growth, brand strategy, and media planning with top industry mentors.",
    format: { type: "On Campus" },
    eligibility: { type: "12 Pass-out & Early under graduates." },
    duration: { type: "~3 Months Foundation + 4 Months Paid Internship" },
    deadline: { type: "Round 1: 30th Oct '25" },
    careerOutcomes: [
      "Fundamentals of AI-Reday Digital Marketing, Data-Draven Marketing and Growth Engineer Framework of Goggle Digital/Meta blueprint/Hubspot/Growth School",
      "Foundation of SEO/AEO/GEO - Gen AI and Agentic AI; Marketing Autonomous  with (ChatGPT, Claude & Gemini).",
      "AI-Powered Marketing Analytics(GA, Pixel) with Excel & Power BI.",
      "Google/Meta Ads - Architecture, Plan, Validate, Auction, Bidding, Scale & Measure ROI.",
      "In-class faculty guided intranship with top Startup & MNC from India, USA, CANADA, SAUDI, QATAR and Singapore.",
      "Personal devlopment prep with English communication, Personal Branding, Corporate Body Language and Placement cell.",

    ],
    jobOpenings: "175912 (kolkata)",
    expectedCtc: {
      traditional: "₹1.8L",
      cmp: "₹835,500",
      label: "DGM™",
    },
  },
  // Hero Data
  hero: {
    badge: "100% job guarantee program",
    categoryLabel: "Digital Marketing",
    title: {
      main: "AI-Ready, Internship-Driven Training for Digital Marketing",
    },
    description:
      "Learn AI-Ready SEO, Email Marketing, Data Driven Growth, Run a Live Paid Campaign for a Real Business + Google Digital | Meta Blueprint | HubSpot - Framework Aligned Curriculum + 4-Month Paid Internship.",
    stats: [
      { label: "93% Avg Placement", value: "7.5 LPA" },
      { label: "+3X Internship Offer Per Student", value: "97%" },
    ],
    alumniLabel: "Find our student at -",
    alumniCompanies: [
      { name: "KPMG", logo: "/images/companies/kpmg.png" },
      { name: "TCS", logo: "/images/companies/tcs.png" },
      { name: "Infosys", logo: "/images/companies/infosys.png" },
    ],
    actions: {
      primaryText: "Apply Now",
      secondaryText: "Download Brochure",
    },
    enrolledCount: "1,127",
    instructors: {
      badge: "India's top 1%",
      title: "CMO/Sr Ads Specialist/Growth Hacker Industry Leaders",
      aiSkills: {
        title: "New AI skills",
        description: "This Professional Certificate includes new videos on how to use AI in digital marketing & e-commerce.",
        skills: [
          "Boost your digital marketing skills with AI",
          "Use AI to help you understand your audience",
          "Kickstart marketing strategy ideas with AI",
          "Use AI to compare two campaign proposals",
          "Improve your email marketing using AI",
          "Brainstorm website copy ideas with AI"
        ]
      }
    },
    heroImage: "https://res.cloudinary.com/ducgcl4dg/image/upload/f_auto,q_auto,c_limit,w_1200/v1784641527/DGM_sashank-_dabjani-place-top-company_h8okn7.avif",
    floatingCards: {
      topRight: {
        badge: "Live Sessions",
        students: "1,800+",
      },
      bottomLeft: {
        label: "Placement Rate",
        percentage: "93%",
        subLabel: "Career Growth",
        ctcIncrease: "↗ 2.5x Salary Hike",
      },
    },
  },
  // Program Info
  programInfo: {
    duration: "7 Month",
    details: [
      { label: "DURATION", value: "7 Month (~3 Months Practical Training + 4 Months Internship)", dotColor: "bg-cyan-500" },
      { label: "FORMAT", value: "Levels I, II and III (~9 hrs/week)", dotColor: "bg-yellow-500" },
      {
        label: "ELIGIBILITY",
        value: "12th/Undergraduate(B.Tech, B.Sc, B.Com, B.A., BBA, BCA). No age limit",
        dotColor: "bg-pink-500",
      },
      { label: "INTERNSHIP", value: "Paid internship (Rs 5,000-Rs 75,000/month stipend)", dotColor: "bg-yellow-500" },
      { label: "PROGRAM FEES", value: "₹3,200/Months", dotColor: "bg-green-500" },
    ],
  },

  // Track Record
  trackRecord: {
    stats: [
      { value: "24.5", unit: "LPA", label: "Average CTC" },
      { value: "2.5", unit: "x", label: "Average CTC Jump" },
      { value: "15-40", unit: "LPA", label: "CTC Salary Range" },
      { value: "93", unit: "%", label: "Students Placed" },
    ],
    experienceData: [
      { label: "0-1 YRS", value: 12, percentage: "12%" },
      { label: "1-3 YRS", value: 45, percentage: "45%" },
      { label: "3-5 YRS", value: 28, percentage: "28%" },
      { label: "5-8 YRS", value: 10, percentage: "10%" },
      { label: "8-10YR", value: 3, percentage: "3%" },
      { label: "10+ YRS", value: 2, percentage: "2%" },
    ],
    backgroundData: [
      { label: "GENERALISTS", value: 28, percentage: "28%" },
      { label: "MARKETING", value: 18, percentage: "18%" },
      { label: "SALES_DEV", value: 16, percentage: "16%" },
      { label: "ENTREPRENEURS", value: 12, percentage: "12%" },
      { label: "ENGINEERING", value: 9, percentage: "9%" },
      { label: "FINANCE", value: 10, percentage: "10%" },
      { label: "PRODUCT", value: 7, percentage: "7%" },
    ],
    impactCards: [
      {
        title: "Fast-track career growth through practical learning",
        description:
          "Management Trainee, Project Manager, Business Development roles designed for rapid career progression in leading companies.",
      },
      {
        title: "Industry-ready skills through live projects",
        description:
          "Work on real business challenges with 200+ live projects, case studies, and hands-on assignments that prepare you for corporate roles.",
      },
      {
        title: "Strong industry network and placement support",
        description:
          "Connect with 127+ recruiting companies, industry mentors, and successful alumni network for career opportunities.",
      },
    ],
    companyLogos: [

    ],
  },

  degreeProgram: {
    badge: "CERTIFICATION & ACCREDITATION",
    title: {
      prefix: "Global Recognized",
      highlight: "DGM™",
      suffix: "Certification",
    },
    auditorText: "Our placement reports are audited by <a href=\"https://zivanta-analytics.com/\" target=\"_blank\" rel=\"noopener noreferrer\"><strong>Zivanta Analytics</strong></a>, auditor for IIM and follow the IPRS Revision 2.2 framework for transparent and consistent compensation data.",
    accordions: [
      {
        id: "placement",
        title: "Outstanding Placement Record and Career Support",
        items: [
          "**93% placement** rate with top companies across diverse industries",
          "**2.5x average salary** jump DGM™ Certified with CTC ranging from 5-12.7 LPA",
          "Alumni at **Flipkart, TCS, Infosys, Wipro, Zomato, Ayatrio** in managerial roles",
          "**127+ recruiting partners** including IT giants, consulting firms, and FMCG companies",
          "**100% placement assistance** with dedicated support until job placement",
        ],
      },
      {
        id: "practical",
        title: "Industry-Focused Practical Learning Approach",
        items: [
          "**100+ live projects** with real companies providing practical management experience",
          "**Mandatory summer internship** with stipend at leading companies",
          "**Industry mentorship program** - learn from practicing managers and business leaders",
          "**Guest lectures** by 50+ CMOs, entrepreneurs, and senior executives annually",
          "**Simulation exercises** for supply chain, finance, marketing, and operations management",
        ],
      },
      {
        id: "curriculum",
        title: "Flexible and Industry-Relevant Curriculum",
        items: [
          "**Internship base curriculum** - updated every 6 months based on industry requirements",
          "**Specialization tracks** in AI in Marketing, Paid Ads, Marketing Operations & Analytics",
          "**Skill development modules** in Excel, PowerBI, SQL, Python, and business tools",
          "**Soft skills training** - communication, leadership, negotiation, presentation skills",
          "**Capstone project** in final term solving real business problems",
        ],
      },
      {
        id: "recognition",
        title: "Global Recognition and Career Advantages",
        items: [
          "*7 globally recognized bodies Patnard** DGM™(Digital Growth & Marketing)",
          "**Equivalent to MBA** as per AICTE and accepted by all employers",
          "**Industry preferred** due to practical focus and updated curriculum",
          "**Fast career growth** - DGM™ Certified reach managerial positions 20% faster",
          "**Higher education ready** - eligible for PGDM and executive programs",
        ],
      },
    ],
    academicPartners: [{ name: "Charters' Union" }],
    immersions: [{ name: "Industry Visits" }],
    campusImage: {
      src: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1784840455/Sanjana-recived-digital-growth-_-marketing-certification_z2hkzv.avif",
      alt: "How weeks look like at Charters'Union",
    },
  },
  // Curriculum Section (per-programme, isolated copy)
  curriculumSection: dgmCurriculumSection,

  // Curriculum
  curriculum: {
    categories: [
      { id: "core", label: "CORE", title: "Core Management Courses" },
      { id: "specialization", label: "SPEC", title: "Specialization Tracks" },
    ],
    courseData: {
      core: [
        {
          term: "TERM 1",
          location: "India",
          courses: [
            { code: "PGDM 101", title: "Principles of Management" },
            { code: "PGDM 102", title: "Business Economics" },
            { code: "PGDM 103", title: "Accounting for Managers" },
            { code: "PGDM 104", title: "Marketing Fundamentals" },
            { code: "PGDM 105", title: "Organizational Behavior" },
          ],
        },
        {
          term: "TERM 2",
          location: "India",
          courses: [
            { code: "PGDM 201", title: "Financial Management" },
            { code: "PGDM 202", title: "Operations & Supply Chain" },
            { code: "PGDM 203", title: "Business Analytics" },
            { code: "PGDM 204", title: "Human Resource Management" },
            { code: "PGDM 205", title: "Strategic Management" },
          ],
        },
      ],
      specialization: [
        {
          term: "TERM 3",
          location: "Mumbai",
          courses: [
            { code: "SPEC 301", title: "Advanced Marketing Strategy" },
            { code: "SPEC 302", title: "Financial Analysis & Planning" },
            { code: "SPEC 303", title: "Operations Excellence" },
            { code: "SPEC 304", title: "HR Analytics" },
          ],
        },
      ],
    },
  },

  // Learn Apply
  learnApply: {
    title: {
      prefix: "Learn. Apply. Reflect.",
      highlight: "Repeat.",
    },
    subtitle: `Six tracks across three terms: corporate communication and English fluency (CCEF), executive presence (EPPC), MSME social contribution, research and journal publishing (RJP), career readiness (CRWP) and entrepreneurial thinking (ETVD).`,
    categories: [
      { id: "strategy", label: "AIDMF", title: "AI-integrated Marketing on Real Company" },
      { id: "finance", label: "AISAG", title: "AI-Fast SEO/AEO/GEO Strategy" },
      { id: "marketing", label: "AIDGA", title: "Digital Strategies: Data, Automation, AI & Analytics" },
      { id: "operations", label: "ADGM", title: "Optimize Multi-channel Paid Campaigns" },
      { id: "tech", label: "TECH", title: "Marketing Automation & Agentic AI" },
      { id: "entrepreneur", label: "PRG", title: "Entrepreneurship & Innovation", },

    ],
    courseData: {
      strategy: [
        {
          term: "WEEK 1",
          location: "Kolkata Startup",
          courses: [
            {
              code: "AIPDMF 101",
              title: "Digital + Marketing apply on real company",
            },
            {
              code: "AIPDMF 102",
              title: "Digital channel + Customer segmentation on real brand",
            },
            {
              code: "AIPDMF 103",
              title: "AI Tool + Digital integration on real brand",
            },
            {
              code: "AIPDMF 104",
              title: "Personal Digital Braning + Business Communication",
            },

          ],
        },
        {
          term: "WEEK 2",
          location: "Singapore ECommerce Brand",
          courses: [
            {
              code: "STRAT 201",
              title: "AI Poward Design Thinking (User-centered design) on ECommerce Brand",
            },
            {
              code: "STRAT 202",
              title: "Using AI for Image, Video, and Audio Content for ECommerce Brand",
            },
            {
              code: "STRAT 203",
              title: "AI in Search Algorithms and Consumer Behavior — I (AEO/GEO I)",
            },
            {
              code: "STRAT 204",
              title: "AI in Search Algorithms and Consumer Behavior — II (AEO/GEO II)",
            },
            {
              code: "STRAT 205",
              title: "Personal Digital Braning + Business Communication",
            },
          ],
        },
        {
          term: "WEEK 3",
          location: "Mumbai MSME Startup",
          courses: [
            {
              code: "STRAT 301",
              title: "Content Marketing Lifecycle, Competitor Analysis, Brand Guideline on Company",
            },
            {
              code: "STRAT 302",
              title: "AI and Customer Experience Management",
            },
            {
              code: "STRAT 303",
              title: "How to implement strategic initiatives",
            },
            {
              code: "STRAT 304",
              title: "Personal Digital Braning + Business Communication",
            },
          ],
        },
      ],
      finance: [
        {
          term: "WEEK 4",
          location: "Mumbai",
          courses: [
            {
              code: "FIN 101",
              title: "How to analyze financial statements comprehensively",
            },
            {
              code: "FIN 102",
              title: "How to value companies using DCF models",
            },
            {
              code: "FIN 103",
              title: "How to build financial forecasting models",
            },
            {
              code: "FIN 104",
              title: "How to manage working capital efficiently",
            },
            {
              code: "FIN 105",
              title: "How to understand corporate finance fundamentals",
            },
          ],
        },
        {
          term: "WEEK 4",
          location: "Delhi",
          courses: [
            {
              code: "FIN 201",
              title: "How to structure investment portfolios",
            },
            {
              code: "FIN 202",
              title: "How to assess and manage financial risks",
            },
            {
              code: "FIN 203",
              title: "How to analyze mergers and acquisitions deals",
            },
            { code: "FIN 204", title: "How to raise capital for businesses" },
            {
              code: "FIN 205",
              title: "How to conduct due diligence for investments",
            },
          ],
        },
        {
          term: "WEEK 5",
          location: "Singapore",
          courses: [
            {
              code: "FIN 301",
              title: "How to structure private equity deals",
            },
            { code: "FIN 302", title: "How to manage hedge fund strategies" },
            {
              code: "FIN 303",
              title: "How to analyze derivatives and options",
            },
            {
              code: "FIN 304",
              title: "How to implement treasury management systems",
            },
            { code: "FIN 305", title: "How to prepare companies for IPOs" },
          ],
        },
      ],
      marketing: [
        {
          term: "WEEK 6",
          location: "Mumbai",
          courses: [
            {
              code: "MKT 101",
              title: "How to build compelling brand narratives",
            },
            {
              code: "MKT 102",
              title: "How to design customer acquisition funnels",
            },
            {
              code: "MKT 103",
              title: "How to conduct market research effectively",
            },
            {
              code: "MKT 104",
              title: "How to develop product positioning strategies",
            },
            {
              code: "MKT 105",
              title: "How to create integrated marketing campaigns",
            },
          ],
        },
        {
          term: "WEEK 7",
          location: "Bangalore",
          courses: [
            {
              code: "MKT 201",
              title: "How to master digital marketing channels",
            },
            {
              code: "MKT 202",
              title: "How to optimize conversion rates systematically",
            },
            {
              code: "MKT 203",
              title: "How to build social media strategies that work",
            },
            {
              code: "MKT 204",
              title: "How to create viral content campaigns",
            },
            {
              code: "MKT 205",
              title: "How to implement marketing automation tools",
            },
          ],
        },
        {
          term: "WEEK 8",
          location: "Dubai",
          courses: [
            {
              code: "MKT 301",
              title: "How to expand into international markets",
            },
            {
              code: "MKT 302",
              title: "How to build influencer partnerships",
            },
            {
              code: "MKT 303",
              title: "How to create omnichannel customer experiences",
            },
            {
              code: "MKT 304",
              title: "How to measure and optimize marketing ROI",
            },
            {
              code: "MKT 305",
              title: "How to manage brand portfolios effectively",
            },
          ],
        },
      ],
      operations: [
        {
          term: "WEEK 9",
          location: "Mumbai",
          courses: [
            {
              code: "OPS 101",
              title: "How to build efficient supply chains",
            },
            {
              code: "OPS 102",
              title: "How to optimize production processes",
            },
            {
              code: "OPS 103",
              title: "How to implement lean manufacturing principles",
            },
            { code: "OPS 104", title: "How to manage inventory effectively" },
            { code: "OPS 105", title: "How to design service operations" },
          ],
        },
        {
          term: "WEEK 10",
          location: "Delhi",
          courses: [
            {
              code: "OPS 201",
              title: "How to implement Six Sigma methodologies",
            },
            {
              code: "OPS 202",
              title: "How to manage global supply chain networks",
            },
            {
              code: "OPS 203",
              title: "How to optimize logistics and distribution",
            },
            {
              code: "OPS 204",
              title: "How to implement quality management systems",
            },
            {
              code: "OPS 205",
              title: "How to manage supplier relationships",
            },
          ],
        },
        {
          term: "WEEK 11",
          location: "Singapore",
          courses: [
            {
              code: "OPS 301",
              title: "How to build resilient supply chains",
            },
            {
              code: "OPS 302",
              title: "How to implement Industry 4.0 technologies",
            },
            { code: "OPS 303", title: "How to manage project portfolios" },
            {
              code: "OPS 304",
              title: "How to optimize warehouse operations",
            },
            {
              code: "OPS 305",
              title: "How to implement sustainable operations",
            },
          ],
        },
      ],
      entrepreneur: [
        {
          term: "WEEK 12",
          location: "Bangalore",
          courses: [
            {
              code: "ENT 101",
              title: "How to identify and validate business ideas",
            },
            {
              code: "ENT 102",
              title: "How to create minimum viable products",
            },
            { code: "ENT 103", title: "How to write winning business plans" },
            {
              code: "ENT 104",
              title: "How to pitch to investors effectively",
            },
            { code: "ENT 105", title: "How to build founding teams" },
          ],
        },
        {
          term: "WEEK 13",
          location: "Mumbai",
          courses: [
            {
              code: "ENT 201",
              title: "How to raise seed and Series A funding",
            },
            { code: "ENT 202", title: "How to achieve product-market fit" },
            { code: "ENT 203", title: "How to scale startups rapidly" },
            {
              code: "ENT 204",
              title: "How to build startup culture and values",
            },
            { code: "ENT 205", title: "How to manage startup finances" },
          ],
        },
        {
          term: "WEEK 14",
          location: "Silicon Valley",
          courses: [
            {
              code: "ENT 301",
              title: "How to navigate exits and acquisitions",
            },
            {
              code: "ENT 302",
              title: "How to build venture-backable businesses",
            },
            { code: "ENT 303", title: "How to create innovation frameworks" },
            {
              code: "ENT 304",
              title: "How to manage high-growth organizations",
            },
            {
              code: "ENT 305",
              title: "How to build sustainable competitive advantages",
            },
          ],
        },
      ],
      tech: [
        {
          term: "WEEK 15",
          location: "Bangalore",
          courses: [
            {
              code: "TECH 101",
              title: "How to understand technology trends",
            },
            {
              code: "TECH 102",
              title: "How to build digital business models",
            },
            {
              code: "TECH 103",
              title: "How to implement cloud computing solutions",
            },
            {
              code: "TECH 104",
              title: "How to leverage artificial intelligence",
            },
            { code: "TECH 105", title: "How to design user experiences" },
          ],
        },
        {
          term: "WEEK 16",
          location: "Mumbai",
          courses: [
            {
              code: "TECH 201",
              title: "How to build data analytics capabilities",
            },
            {
              code: "TECH 202",
              title: "How to implement blockchain solutions",
            },
            { code: "TECH 203", title: "How to manage cybersecurity risks" },
            {
              code: "TECH 204",
              title: "How to develop mobile-first strategies",
            },
            {
              code: "TECH 205",
              title: "How to implement agile methodologies",
            },
          ],
        },
        {
          term: "WEEK 17",
          location: "Singapore",
          courses: [
            { code: "TECH 301", title: "How to build IoT ecosystems" },
            {
              code: "TECH 302",
              title: "How to implement machine learning models",
            },
            { code: "TECH 303", title: "How to manage API economies" },
            {
              code: "TECH 304",
              title: "How to scale technical infrastructure",
            },
            { code: "TECH 305", title: "How to build platform businesses" },
          ],
        },
      ],
    },
  },

  // Scholarships
  scholarshipConfig: {
    subtitle: "Financial Aid",
    title: { prefix: "Empowering Dreams Through ", highlight: "Scholarships" },
    description: "We never let financial hardships stand in the way of quality education. Scholarships cover up to 100% of the tuition."
  },
  scholarships: [
    {
      id: "merit",
      title: "The Merit Scholarship",
      description:
        "For outstanding academic achievers with exceptional entrance exam scores and strong academic records.",
      eligibility: "High entrance exam scores",
    },
    {
      id: "diversity",
      title: "The Diversity Scholarship",
      description:
        "Supporting diverse backgrounds and perspectives in management education.",
      eligibility: "Underrepresented backgrounds",
    },
    {
      id: "women",
      title: "Women Leadership Scholarship",
      description:
        "Empowering women to take leadership roles in business and management.",
      eligibility: "Women candidates with leadership potential",
    },
  ],
  // FAQ
  faq: {
    subtitle: "FAQS",
    title: "DGM™ Course FAQs?",
    // faq_description:"Answers to what B.Com, BBA and other graduates ask before joining, grouped by Program, Curriculum, Teaching, Mentors, Internships, Placement Support, Tuition Fee and Admission.",
    categories: [
      {
        id: "program",
        name: "Program",
        faqs: [
          {
            id: "what-is-DGM",
            question: "What is the Digital Growth & Marketing(DGM™) program by Charters' Union?",
            answer:
              "The Digital Growth & Marketing course by Charters' Union is an advanced, job-ready certification program designed to bridge the gap between traditional marketing theory and modern, data-driven digital growth. It combines performance marketing, AI-powered growth tactics, search engine optimization (SEO), social media strategy, and marketing analytics into an integrated execution framework.",
          },
          {
            id: "dgm-vs-mba",
            question: "What is the total duration and structure of the Digital Growth & Marketing(DGM™) course?",
            answer:
              "The program follows a 7-month structured career track: Phase 1. (3 Months) Intensive core training, practical growth labs, AI marketing tool mastery, and live ad campaign execution. phase 2. (4 Months) A 100% guaranteed paid corporate internship working on real brand campaigns and growth analytics.",
          },
          {
            id: "certification-recognized",
            question: "Is the Digital Growth & Marketing(DGM™) certification industry-recognized?",
            answer:
              "Yes. The certification is awarded by Charters' Union, audited for industry relevance, and aligned with global performance standards. It is recognized by top digital agencies, tech startups, e-commerce brands, and multinational corporate marketing teams.",
          },
          {
            id: "practical-learning",
            question: "How does this growth marketing course differ from traditional digital marketing diplomas?",
            answer:
              "Traditional courses focus heavily on organic social posts and basic SEO theory. The Charters' Union program emphasizes growth engineering, funnel optimization, paid acquisition (Meta/Google Ads), conversion rate optimization (CRO), and AI-driven automation, utilizing Harvard and Columbia business case study methodologies.",
          },
        ],
      },
      {
        id: "curriculum",
        name: "Curriculum",
        faqs: [
          {
            id: "curriculum-structure",
            question: "What modules are included in the Digital Growth & Marketing(DGM™) syllabus?",
            answer:
              "The curriculum is structured into five core growth pillars: 1st (Performance Marketing & Paid Acquisition): Google Ads (Search, Display, Shopping), Meta Ads Manager, LinkedIn Ads, and media buying.  2nd (Search & Content Engineering): Technical SEO, Generative Engine Optimization (GEO), keyword strategy, and content marketing funnels. 3th (Growth Hacking & Analytics): Google Analytics 4 (GA4), Google Tag Manager (GTM), Conversion Rate Optimization (CRO), and A/B testing. 4th(Social Media & Influencer Strategy): Brand positioning, viral content frameworks, copy strategy, and creator management. 5th (AI & Automation Tool): Leveraging AI for automated ad copy generation, audience segmentation, predictive analytics, and workflow automation.",
          },
          {
            id: "specializations",
            question: "What software tools and analytics platforms will I master during the course?",
            answer:
              "Students gain hands-on proficiency in industry-standard marketing tools, including Google Ads, Meta Business Suite, GA4, Semrush, Ahrefs, WordPress/Shopify SEO tools, Canva Pro, Mailchimp/Klaviyo, and generative AI platforms for copy and creative testing.",
          },
          {
            id: "curriculum-include-real-world",
            question: "Does the DGM™ curriculum include real-world case studies?",
            answer:
              "Yes. Practical learning is anchored in live corporate datasets and case study methodologies from Harvard and Columbia, preparing students to solve real business finance challenges.",
          },
          {
            id: "live-campaign-management",
            question: "Does the curriculum involve real money ad spending and live campaign management?",
            answer:
              "Yes. Students manage live simulated and real-budget campaigns, optimizing return on ad spend (ROAS), cost per acquisition (CPA), and click-through rates (CTR) to gain verifiable agency-level experience.",
          },
          {
            id: "growth-automation",
            question: "Will I learn AI tools for Digital Growth & Marketing(DGM™) automation?",
            answer:
              "Yes. The program integrates AI workflows throughout the funnel, teaching students how to use AI for audience persona generation, automated copywriting, ad creative variation testing, and automated email marketing sequence setup.",
          },
        ],
      },
      {
        id: "teaching",
        name: "Teaching",
        faqs: [
          {
            id: "teaching-methodology",
            question: "Are Digital Growth & Marketing classes conducted online or on-campus?",
            answer:
              "Charters' Union provides flexible delivery formats: 1st On-Campus Batches: Classroom lectures and practical growth labs at the Kolkata campus (Camac Street). 2nd Live Online Interactive Batches: Real-time online sessions with interactive Q&A designed for working professionals and remote students nationwide.",
          },
          {
            id: "instructor-quality",
            question: "What is the practical teaching approach used by Charters' Union?",
            answer:
              "Learning follows a Learn by Doing framework: 20% core strategic concepts paired with 80% practical execution. Students build real marketing funnels, run A/B split tests, analyze live traffic logs, and present campaign audits.",
          },
          {
            id: "projects-evaluated",
            question: "How are practical assignments and growth projects evaluated?",
            answer:
              "Projects are evaluated against real performance metrics (CTR, Conversion Rate, CAC, and ROAS) by experienced growth marketers, providing actionable feedback to refine your marketing portfolio.",
          },
          {
            id: "guest-lectures",
            question: "What happens if I miss a live class?",
            answer:
              "All live online sessions are recorded and made available on the student portal, accompanied by class notes, practical datasets, and dedicated doubt-clearing sessions.",
          },
        ],
      },
      {
        id: "mentors",
        name: "Mentors & Faculty",
        faqs: [
          {
            id: "instructors-for-gdm",
            question: "Who are the instructors for the Digital Growth & Marketing(DGM™) program?",
            answer:
              "Training is led by top 1% industry growth practitioners, including Performance Marketing Directors, CMOs, Agency Founders, Senior SEO Strategists, and Growth Leads from top D2C brands and tech unicorns.",
          },
          {
            id: "mentor-sessions",
            question: "Will I get 1:1 mentorship and guidance during the program?",
            answer:
              "Yes. Every student is paired with an industry mentor for personalized 1:1 guidance on academic progress, portfolio reviews, and career roadmap building through CareerPathx™.",
          },
          {
            id: "industry-mentors",
            question: "Do mentors assist in building a professional digital marketing portfolio?",
            answer:
              "Yes. Mentors help students document live campaign results, SEO audit reports, and growth case studies into a verified digital portfolio that demonstrates proven ROI to prospective employers.",
          },
          {
            id: "industry-mentors",
            question: "Can students interact directly with mentors for doubt resolution?",
            answer:
              "Yes. Students have direct access to mentors during live lab sessions, dedicated weekly Q&A hours, and offline faculty hours on campus.",
          },
        ],
      },
      {
        id: "internships",
        name: "Internships",
        faqs: [
          {
            id: "internship-opportunities",
            question: "Is the corporate internship guaranteed for all DGM™ students?",
            answer:
              "Yes. Charters' Union provides a 100% guaranteed 4-month corporate internship as an integral part of the 7-month program structure.",
          },
          {
            id: "internship-stipend",
            question: "Is the DGM™ internship paid, and how much stipend can I expect?",
            answer:
              "Yes, the internship is paid, with a stipend of Rs 5,000-Rs 75,000 per month. Company allocation is based on first-term performance: students scoring above 65% in the first term are eligible for top companies, and the top 4 students go to MNCs.",
          },
          {
            id: "international-internships",
            question: "Can I do international internships?",
            answer:
              "Yes, students can apply for international internships with our global partner companies. We have partnerships with firms in Singapore, Dubai, QATAR, and USA. However, international internships are competitive and require strong academic performance and relevant skills.",
          },
          {
            id: "internships-responsibilities",
            question: "What real-world projects will I handle during the corporate internship?",
            answer:
              "Interns execute live tasks such as Google & Meta ad account management, SEO/GEO/AEO content audits, GA4 tracking setup, email automation workflows, and social media growth strategies for partner enterprises and high-growth startups.",
          },
          {
            id: "internship convert-job-offer",
            question: "Can the 4-month internship convert into a full-time job offer?",
            answer:
              "Yes. A significant portion of Charters' Union interns receive direct Pre-Placement Offers (PPOs) or full-time conversion offers from their host companies before completing the 4-month internship period.",
          },
        ],
      },
      {
        id: "placement",
        name: "Placement Support",
        faqs: [
          {
            id: "placement-assistance",
            question: "What kind of placement assistance is provided?",
            answer:
              "We provide comprehensive placement support including resume workshops, mock interviews, group discussions, case interview preparation, and soft skills training. Our placement cell maintains relationships with 300+ recruiting companies and facilitates on-campus interviews, pre-placement talks, and networking sessions throughout the year.",
          },
          {
            id: "placement-record",
            question: "What is the placement success rate for DGM™ graduates?",
            answer:
              "93% of DGM™ students secure full-time job offers by their 4th month of internship, achieving an average salary increase of 2.35x.",
          },
          {
            id: "placement-guarantee",
            question: "Do you guarantee placements?",
            answer:
              "While we cannot guarantee placements, our track record shows that 93% of students receive job offers with significant salary improvements. We provide extensive support and opportunities, but final placement depends on individual performance, skills, and market conditions. Students must actively participate in the placement process and maintain good academic standing.",
          },
          {
            id: "placement-companies",
            question: "Which top companies recruit Digital Growth & Marketing(DGM™) from Charters' Union?",
            answer:
              "Graduates are placed at leading companies and financial networks, including AYATRIO, Deloitte, Accenture, Razorpay, Swiggy, PhonePe, and HSBC.",
          },
          {
            id: "career-acceleration-services",
            question: "What career acceleration services are provided by CareerPathx™?",
            answer:
              "The CareerPathx™ provides end-to-end career support: Offers Corporate English Speaking, Body Language & presentation skills, 1:1 resume builder tools, Barsonal Branding, LinkedIn optimization, mock HR/technical interviews, domain-specific interview prep, and direct employer referral drives.",
          },
          {
            id: "job-roles-certification",
            question: "What job roles can I apply for after completing the DGM™ certification?",
            answer:
              "Graduates qualify for high-demand job roles such as Performance Marketing Specialist, Growth Engineering Executive, Digital Growth Associate, SEO Analyst, Paid Media Specialist, Conversion Rate Specialist, Content Marketing Manager, and Digital Marketing Executive.",
          },
          {
            id: "career-services",
            question: "Do you offer lifetime career services?",
            answer:
              "Yes! Alumni have lifetime access to our career services including job postings, networking events, skill development workshops, and career counseling. Many alumni return for mid-career transitions and entrepreneurship support.",
          },
        ],
      },
      {
        id: "fees",
        name: "Tuition Fee",
        faqs: [
          {
            id: "fee-structure",
            question: "What is the course fee for the Digital Growth & Marketing(DGM™) program?",
            answer: programmeFeeFaq,
          },
          {
            id: "payment-options",
            question: "Does Charters' Union offer scholarships for the CBA™ program?",
            answer:
              "Yes. Charters' Union provides merit-based and need-based scholarships covering up to 100% of the tuition fee for eligible undergraduate and postgraduate applicants.",
          },
          {
            id: "scholarships",
            question: "How can I apply for the up to 100% tuition scholarship?",
            answer:
              "Applicants must complete the online registration form and take the 1:1 Career Assessment Test (CareerPathx™) to determine scholarship eligibility.",
          },
        ],
      },
      {
        id: "admission",
        name: "Admission",
        faqs: [
          {
            id: "how-to-apply",
            question: "What are the eligibility criteria for enrolling in the CBA™ program?",
            answer:
              "1. Open to undergraduates and graduates in BA, B.Com, BBA, Economics, Finance, or related business tracks, 2. Graduates from non-Marketing backgrounds seeking a structured transition into corporate digital Marketer are also eligible, 3. Basic numerical literacy; prior advanced marketing experience is not required as training starts from fundamental principles.",
          },
          {
            id: "entrance-exams",
            question: "can i do digital marketing course after 12th?",
            answer:
              "Yes, if you are currently pursuing your graduation (final year), you can apply for Charters' Union DGM™(Digital Growth & Marketing). The program is open to graduates from any discipline as well as final-year undergraduate students. No prior digital marketing experience is required. It is not available for students who have only completed Class 12 and are not enrolled in a graduation program.",
          },
          {
            id: "entrance-exams",
            question: "How do I submit an application for the DGM™ course?",
            answer:
              "1. Visit the official page at https://chartersunion.com/digital-growth-and-marketing, 2. Fill out the application form with your academic details, 3. Schedule your 1:1 Career Assessment Test, 4. Attend the counseling call to finalize your cohort seat and financial aid",
          },
          {
            id: "application-deadline",
            question: "Is there an entrance exam for admission into the DGM™ cohort?",
            answer:
              "Admission includes an initial Career Assessment via CareerPathx™ to evaluate analytical capability, learning goals, and scholarship brackets rather than a strict competitive elimination exam.",
          },
        ],
      },

    ],
  },
  students: {
    eyebrow: "OUR STUDENTS",
    title: { prefix: "Meet our", highlight: "Achievers" },
    subtitle: "Real students. Real placements. See where our graduates are working today.",
    categories: dgmStudentCategories,
    students: dgmStudents,
  },
  faculty: {
    eyebrow: "INSTRUCTORS & MENTORS at CHARTERS’ UNION",
    title: { prefix: "Learn from", highlight: "Top 0.1% of Practitioners" },
    subtitle: "At Charters' Union, your classroom is powered by top 1% business leaders, from Harvard IIMC to Flipkart, from Harvard MBA to Google. Our Mentors don't just teach the playbook. They help to build it.",
    categories: [
      { id: "leadership", name: "AI-Fast Digital Marketing" },
      { id: "finance", name: "Digital Growth & Scale" },
      { id: "consulting", name: "Leadership & Branding" },
    ],
    faculty: [
      // Map 'technology' (Digital Marketing) to the 'leadership' tab
      ...facultyMembers.filter(m => m.category === 'technology').map(m => ({ ...m, category: 'leadership' })),

      // Map 'consulting' (Digital Growth Engineer) to the 'finance' tab
      ...facultyMembers.filter(m => m.category === 'consulting').map(m => ({ ...m, category: 'finance' })),

      // Map 'leadership' (Accountancy) to the 'consulting' tab (since consulting data is missing)
      ...facultyMembers.filter(m => m.category === 'leadership').map(m => ({ ...m, category: 'consulting' })),
    ],
  },

  // =========================================================================
  // DIGITAL GROWTH & MARKETING (DGM) LAYOUT ASSETS CONFIGURATION
  // Renders on: /digital-growth-and-marketing
  // =========================================================================
  assets: {
    // Renders as the main student hero cover image in ProgramHero
    heroImage: "/images/certified-business-accountant-student-sunitha-raj-got-jobs.png",

    // Renders under "Find our faculty at -" banner in ProgramHero
    internshipPartnerLogo: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1784554664/digital_growth_marketing_internship_partner_dwus3s.avif",

    // Renders as the industrial faculty partnership logo badge in ProgramHero
    industrialFacultyLogo: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1784539836/charters-faculty-member_tlvkib.avif",

    // Renders as the list of placement partner logos in TrackRecord
    hiredCompaniesBanner: "https://res.cloudinary.com/ducgcl4dg/image/upload/f_auto,q_auto,c_limit,w_1200/v1784891196/DGM_Hired_Company_me01cr.avif",
    campusImage: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1784840455/Sanjana-recived-digital-growth-_-marketing-certification_z2hkzv.avif",
    academicPartnerLogo: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1784554663/digital_growth_marketing_curriculum_partner_x7c7y3.avif",
    disclaimerText: "Every DGM™ (Digital Growth & Marketing) completed student who fulfils the minimum requirements will be eligible to apply for professional certifications, international marketing credentials, and global job placement opportunities.",
    timetableImage: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1784606398/day_to_day_at_charters-digital_marketing_f4kdtc.avif",

    // Renders cityscapes in CurriculumSection
    curriculumCityscapes: {
      dubai: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1784609214/Charters-classroom_g8znqy.avif",
      india: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1784609214/Charters-classroom_g8znqy.avif",
      singapore: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1784609214/Charters-classroom_g8znqy.avif",
      ghana: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1784609214/Charters-classroom_g8znqy.avif",
      usa: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1784609214/Charters-classroom_g8znqy.avif",
      argentina: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1784609214/Charters-classroom_g8znqy.avif",
      europe: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1784609214/Charters-classroom_g8znqy.avif",
      internship: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1784609214/Charters-classroom_g8znqy.avif",
    },

    // Renders as ChartCard headers in TrackRecord
    chartTitles: {
      card1: "Paid Internship in 127+ Companies Across 7 Countries",
      card2: "93% of students received full-time job offers before the end of their internship"
    },

    pricing: {
      jobTracks: [
        { name: "SEO & Growth Marketing" },
        { name: "Brand & Product Management" },
        { name: "Marketing Analytics & Automation", badge: "Seats filled. Next batch starts on", badgeDate: "01 Jul 2026" }
      ],
      title: "Admission Process & Course Included ",
      features: {
        fundamentals: "Fundamentals",
        classes: "3 Hours classes and 3 Hours Labs Everyday",
        trainers: "Trainers: IIM alumni and Ex-Flipkart/Zomato/Phonepe"
      },
      placementSupport: {
        title: "100% Placement Support",
        items: [
          "Aptitude Training",
          "Soft Skills Training",
          "Resume Preparation",
          "AI-Powered Mock Interviews",
          "Mock Interviews by Tech and HR Panels",
          "300+ Senior Interview Experiences",
          "Scheduling Interviews",
          "Access to Placement Portal",
          "Mega Offline Placement Drives",
          "Negotiation with companies for higher salaries"
        ]
      },
      benefits: [
        { text: "9AM - 9PM Doubt Clarification. 100+ Mentors to help you." },
        { text: "10+ Real-time Projects for strong resume" },
        { text: "24/7 Online CareerPathx™ Access" },
        { text: "Charters' 100% Job Ready Program.", isDisclaimer: true }
      ],
      cardFeatures: {
        freeTrial: { title: "A Free Trial Session", subtitle: "No Fee Required" },
        scholarships: { title: "Assured Scholarships", subtitle: "After Free Trial" }
      },
      pricingCard: {
        ...sharedPricingCard,
        highlightFeatures: [
          "Live Instruction From IIM Alumni & Ex-Flipkart/Zomato/PhonePe",
          "Vibrant Community Of Growth Marketers & Brand Builders",
          "Hands-On Curriculum With 12+ Live Marketing Campaigns",
          "Official Certification In Digital Growth & Marketing"
        ],
      }
    }
  },
  weekAtUnion: {
    title: "What's a Week at Charters' Union Like?",
    subtitle: "Start your day with ambition and end it with impact. At Charters' Union, every week pushes boundaries.",
    schedule: [
      {
        day: "Monday", items: [
          { tag: "Foundation · Beginner", title: "Gen AI & Agentic AI", description: "Assistive and autonomous marketing, AI chatbot, lead form, WhatsApp button. Introduction of SEO, AEO & GEO", tone: "yellow" },
          { tag: "1:1 Coaching", title: "Professional personal branding", tone: "mint" },
          { image: "/images/schedule/mon.jpg", tag: "Case Study Business", title: "Exploring the future of aviation with Emirates", tone: "blue" },
        ]
      },
      {
        day: "Tuesday", items: [
          { image: "/images/schedule/tue.jpg", tag: "CMO Lesson", title: "Mr. Sven Hering, CMO, Talabat", tone: "pink" },
          { tag: "Personal Development", title: "Corporate English speaking & critical thinking", tone: "mint" },
          { tag: "Academic Immersion", title: "How to develop a product mindset", tone: "yellow" },
          { tag: "Digital Networking", title: "LinkedIn Workshop", tone: "white" },
        ]
      },
      {
        day: "Wednesday", items: [
          { image: "/images/schedule/wed1.jpg", tag: "Intermediate", title: "Core Foundation", description: "Semantic SEO, Topical Authority & Social Media Mastery", tone: "blue" },
          { image: "/images/schedule/wed2.jpg", tone: "yellow" },
        ]
      },
      {
        day: "Thursday", items: [
          { tag: "Personal Development", title: "Meditation Sprint", tone: "mint" },
          { image: "/images/schedule/thu.jpg", tag: "Personal Development", title: "Weekly Reflection Seminar", description: "Job search engine, future company exploration", tone: "white" },
          { tag: "Tools You Will Master", title: "ChatGPT, Claude, GoDaddy, Yoast SEO, Canva, Google Docs", tone: "yellow" },
        ]
      },
      {
        day: "Friday", items: [
          { image: "/images/schedule/fri.jpg", tag: "Academic Immersion", title: "Consumer Behavior & Research", tone: "mint" },
          { tag: "Personal Development", title: "How to become a better leader", tone: "yellow" },
          { tag: "Tools You Will Master", title: "Crawl engineering, rendering, schema markup, Core Web Vitals, sitemaps, knowledge graph, EEAT engineering, competitor web analysis with AI", tone: "blue" },
        ]
      },
      { day: "Saturday", optional: true, items: [{ image: "/images/schedule/sat.jpg", tall: true, tone: "pink" }] },
      { day: "Sunday", optional: true, items: [{ image: "/images/schedule/sun.jpg", tone: "pink" }] },
    ],
  },
  learningOutcomes: {
    eyebrow: "WHAT YOU'LL MASTER",
    sidebarTitle: "LEARNING OUTCOMES",
    sidebarSubtitle: "Navigate through our mastery areas",

    comparisonTable: {
      title: "What Makes This Program Stand Out?",
      subtitle: "DGM™(Digital Growth & Marketing) VS TRADITIONAL EDUCATION",
      headers: ["", "DGM™ (Digital Growth & Marketing)", "Other Digital Marketing Courses"],
      rows: [
        { icon: "/Charters-icon/fundamental.svg", parameter: "Learning Focus", column1: "✓ End-to-end campaign execution with measurable ROI + AI", column2: "Theory-heavy modules" },
        { icon: "/Charters-icon/study.svg", parameter: "Coverage", column1: "✓ SEO, Paid Ads, Social Media, Automation, Analytics, GenAI", column2: "Limited platform exposure" },
        { icon: "/Charters-icon/institution-partner.svg", parameter: "Hands-on Depth", column1: "✓ 12+ live campaigns with Harvard case studies", column2: "Assignment-based learning" },
        { icon: "/Charters-icon/libaberyicon.svg", parameter: "Tools Exposure", column1: "✓ 15+ industry tools including Google Ads, Meta & GA4", column2: "Basic tool walkthroughs" },
        { icon: "/Charters-icon/careerroadmap.svg", parameter: "Industry Alignment", column1: "✓ Paid-Internship Aligned Curriculum ", column2: "Outdated or generic syllabus" },
        { icon: "/Charters-icon/jobs.svg", parameter: "Internship & Live Experience", column1: "✓ Faculty Guided in-class internship with real campaign", column2: "Simulated projects only" },
        { icon: "/Charters-icon/lifetime.svg", parameter: "Career Support", column1: "✓ 360° career support with 1:1 mock interviews & placement assistance", column2: "Limited placement guidance" },
        { icon: "/Charters-icon/graduate.svg", parameter: "Outcome", column1: "✓ 100% Job-Ready Digital Marketing Professional", column2: "Concept familiarity" }
      ]
    },
    title: {
      prefix: "The",
      highlight: "7 Learning Outcomes",
      suffix: ""
    },
    description: "We interviewed 100+ founders, CEO, CXOs,COO with one question: What makes someone genuinely useful in a Top Company globally within 5–7 months?",
    items: [
      {
        title: 'Data-driven decision making',
        description: "In today's digital age, data and the digital footprint it leaves are everywhere. The ability to use it effectively for evidence-backed decisions can truly set you apart.",
        highlight: 'The ability to use it effectively for evidence-backed decisions can truly set you apart.',
        subtitle: 'At Charters, by the end of the program, you will:',
        outcomes: [
          'Identify relevant data to solve problems, extract and analyze datasets, and generate actionable insights',
          'Effectively communicate insights through clear visualizations and a compelling narrative',
          'Align business decisions, experiments, or hypotheses with data-driven insights for impactful outcomes.',
        ],
        images: [
          {
            src: '',
            caption: 'Learn tools like Excel, Powerquery, SQL, Python and PowerBI',
          },
          {
            src: '',
            caption: 'Work on 25+ real-world startup datasets and get your hands dirty',
          },
          {
            src: '',
            caption: 'Get regular 1:1 mentorship, support and practice',
          },
        ],
        salaryTable: {
          headers: ["Job Role", "Entry-Level Salary", "Mid-Level Salary", "Senior / Lead Salary"],
          rows: [
            { role: "Digital Marketing Executive", entry: "~₹3 L – ₹6 L per year", mid: "~₹6 L – ₹12 L per year", senior: "₹12 L – ₹20 L+ per year" },
            { role: "Performance Marketing Specialist", entry: "~₹4 L – ₹8 L per year", mid: "~₹8 L – ₹18 L per year", senior: "₹18 L – ₹30 L+ per year" },
            { role: "SEO Specialist", entry: "~₹3 L – ₹7 L per year", mid: "~₹7 L – ₹15 L per year", senior: "₹15 L – ₹25 L+ per year" },
            { role: "Social Media Manager", entry: "~₹3 L – ₹6 L per year", mid: "~₹6 L – ₹14 L per year", senior: "₹14 L – ₹25 L+ per year" }
          ]
        },
      },
      {
        title: 'Customer Obsession',
        description: "One of Amazon's key leadership principles is deeply understanding your customer—their pain points, motivations, and alternatives—as the foundation for building effective solutions.",
        highlight: 'deeply understanding your customer',
        subtitle: 'At Charters, by the end of the program, you will:',
        outcomes: [
          'Define and communicate clear customer personas for a product or service',
          'Conduct thorough user research, interpret insights, and understand customer messaging',
          'Use frameworks like JTBD (Job-To-Be-Done), User Stories, and User Quotes to define user requirements',
        ],
        images: [
          {
            src: '',
            caption: 'Learn marketing and user research from top professors',
          },
          {
            src: '',
            caption: 'Interact with real customers while building a business',
          },
          {
            src: '',
            caption: 'Conduct customer discovery with early-stage startups',
          },
        ],
        mainImage: "",
      },
      {
        title: 'Effective Communication',
        description: 'Effective communication with team members, senior leadership, and external stakeholders is the most important predictor of career growth—especially as automation increases.',
        highlight: 'most important predictor of career growth',
        subtitle: 'At Charters, by the end of the program, you will:',
        outcomes: [
          'Confidently represent yourself and your ideas with clear and concise articulation',
          'Write compelling, brief and purpose driven documents',
          'Influence without authority at the workplace',
        ],
        images: [
          {
            src: '',
            caption: 'Learn the art of business storytelling, negotiations and presentations',
          },
          {
            src: '',
            caption: 'Gain 50+ public speaking opportunities and present ideas to top startup leaders',
          },
          {
            src: '',
            caption: 'Receive 1:1 coaching on executive presence and crafting your elevator pitch',
          },
        ],
        salaryTable: {
          headers: ["Job Role", "Entry-Level Salary", "Mid-Level Salary", "Senior / Lead Salary"],
          rows: [
            { role: "Digital Marketing Executive", entry: "~₹3 L – ₹6 L per year", mid: "~₹6 L – ₹12 L per year", senior: "₹12 L – ₹20 L+ per year" },
            { role: "Performance Marketing Specialist", entry: "~₹4 L – ₹8 L per year", mid: "~₹8 L – ₹18 L per year", senior: "₹18 L – ₹30 L+ per year" },
            { role: "SEO Specialist", entry: "~₹3 L – ₹7 L per year", mid: "~₹7 L – ₹15 L per year", senior: "₹15 L – ₹25 L+ per year" },
            { role: "Social Media Manager", entry: "~₹3 L – ₹6 L per year", mid: "~₹6 L – ₹14 L per year", senior: "₹14 L – ₹25 L+ per year" }
          ]
        },
      },
      {
        title: 'First Principles Problem Solving',
        description: 'As Elon Musk says, this is "the only thing worth mastering." Understanding problems at their core and building solutions is vital in startups\' ambiguous environments.',
        highlight: 'the only thing worth mastering',
        subtitle: 'At Charters, by the end of the program, you will:',
        outcomes: [
          'Deeply understand and communicate core problems',
          'Break down problems using frameworks like MECE and 80/20',
          'Identify key problem-solving levers and prioritize efforts on identified issues',
        ],
        images: [
          {
            src: '',
            caption: 'Analyze & break 100+ real startup business cases',
          },
          {
            src: '',
            caption: 'Access 50+ hours of workshops on structured problem-solving with examples',
          },
          {
            src: '',
            caption: 'Join bi-monthly moderated group discussions on trending business topics',
          },
        ],
        mainImage: "",
      },
      {
        title: 'Business Acumen',
        description: '"What will it really take for this business to be successful?" is a nuanced question that lies at the intersection of core business domains like marketing, finance, operations, and strategy.',
        highlight: 'What will it really take for this business to be successful?',
        subtitle: 'At Charters, by the end of the program, you will:',
        outcomes: [
          'Grasp and apply essential business frameworks and concepts',
          'Understand core business models, metrics, and flywheels',
          'Analyze revenue, cost, LTV, CAC and other levers that move the needle',
        ],
        images: [
          {
            src: '',
            caption: 'Attend 500+ hours of lectures by top B-school professors',
          },
          {
            src: '',
            caption: 'Work on live startup projects with leadership on real-world business challenges',
          },
          {
            src: '',
            caption: 'Solve 100+ renowned business cases in teams of 3-4',
          },
        ],
        mainImage: "",
      },
      {
        title: 'Agile Product Thinking',
        description: 'To succeed in high-growth startups, the key is to launch fast, fail fast; listen to customers, and continuously iterate on your product. This agile approach is fundamental to startup success.',
        highlight: 'launch fast, fail fast',
        subtitle: 'At Charters, by the end of the program, you will:',
        outcomes: [
          'Define hypotheses, launch experiments, and build solutions based on customer needs',
          'Develop a Minimum Viable Product and craft a GTM strategy to secure your first 100 customers',
          'Create clear success metrics, track them and iterate solutions based on feedback',
        ],
        images: [
          {
            src: '',
            caption: 'Attend 40+ hours of Product Management coursework',
          },
          {
            src: '',
            caption: 'Launch real products and go to market with Charters Startup Lab',
          },
          {
            src: '',
            caption: 'Gain an Agile scrum certification',
          },
        ],
        mainImage: "",
      },
      {
        title: 'Sales',
        description: 'The ability to effectively sell products or services is crucial for any business success. Understanding customer psychology, building relationships, and closing deals are essential startup skills.',
        highlight: 'crucial for any business success',
        subtitle: 'At Charters, by the end of the program, you will:',
        outcomes: [
          'Understand the process of selling in both B2C & B2B contexts',
          'Work backwards from an audience and product to create an efficient sales funnel',
          'Create a sales strategy for acquiring the first 100 customers for any product/service',
        ],
        images: [
          {
            src: '',
            caption: 'Undergo 40+ hours of sales coursework',
          },
          {
            src: '',
            caption: 'Get real exposure to selling via 1-day sales challenges with popular brands',
          },
          {
            src: '',
            caption: 'Make upwards of 5L in revenue via the dropshipping challenge in Term 1',
          },
        ],
        mainImage: "",
      },
      {
        title: 'Process Thinking',
        description: 'The ability to plan, execute and monitor a process is often overlooked. It is a key muscle to build if you want to be indispensable at the workplace and deliver end outcomes.',
        highlight: 'indispensable at the workplace',
        subtitle: 'At Charters, our goal is that by the end of the program every student will be able to:',
        outcomes: [
          'Understand what goes behind setting up business processes from scratch',
          'Deconstruct a customer journey funnel, conversion metrics and interventions required at every stage',
          'Build comprehensive trackers, define micro success metrics and create task distributions',
        ],
        images: [
          {
            src: '',
            caption: '25+ hours of workshops on program managing processes',
          },
          {
            src: '',
            caption: 'Internships at startups where you get to own a process end-to-end',
          },
          {
            src: '',
            caption: 'Manage business processes for your small business in term 1',
          },
        ],
        mainImage: "",
      },
    ]
  },
  layoutBanner: {
    placement: {
      imageSrc: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1784656491/charters-placement-report_yj1uj9.avif",
      imageAlt: "Charters Union Career Report 2025",
      heading: {
        highlight1: " 93%'",
        text1: " of students secured full time job offer by their ",
        highlight2: "4",
        text2: "th month of Internship, with \nthe highest CTC being ",
        highlight3: " ₹12:3",
        text3: "LPA"
      },
      subtext: "100% Internship Rate • Average Salary Jump 2.35x • Proven track record verified by Zivanta Analytics.",
      buttonText: "Placement Report",
      downloadUrl: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1784656491/charters-placement-report_yj1uj9.avif",
      downloadFilename: "charters-placement-report-2025.avif"
    },
    brochure: {
      imageSrc: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1784840455/digital-growth-_-marketing-brochure_egxnfk.avif",
      imageAlt: "Charters'Union Brochure",
      programName: "Digital Growth & Marketing (DGM™)",
      shortProgramname: "(DGM™)",
      subtext: "AI-First Curriculums • 4-6 Month Paid Internships • Global Placements",
      buttonText: "Download Brochure",
      downloadUrl: "https://res.cloudinary.com/ducgcl4dg/image/upload/v1789986281/DGM_Digital_Growth_Marketing_efmume.pdf",
      downloadFilename: "charters-dgm-brochure.pdf"
    },
    advisor: {
      heading: "Ready to join Charters' Union and take your first step towards success?",
    }
  },
  certificateOverviewData: {
    title: "What is the DGM™ (Digital Growth & Marketing) from Charters' Union?",
    descriptionParagraphs: [
      "Today, brands use search engines, social media, paid advertising, email marketing, and content marketing to reach the right audience and drive business growth. Digital Marketing has changed the way businesses operate.",
      "The Job-Ready AI-Powered Certificate in  DGM™ (Digital Growth & Marketing) at the Charters' Union Learning Support Centre helps learners build Job-ready skills through instructor-led digital marketing classes, Harvard Level Case Study, Live projects, in-class faculty Guided internship and CareerPathx™ AI-Powered English Communication, Personal Branding, Corporate Body Language and AI-Powered Mock-interview, AI-ready Profile Base Jobs Search Engine.",
      "3-month theory foundation + 4-month in-class faculty guided internship program teaches modern AI-ready marketing strategies using real brand projects, marketing tools, and live campaign experience.. so that learners can confidently apply their knowledge in professional roles."
    ],
    whyChooseTitle: "Why Choose the Advanced Certificate in DGM™ (Digital Growth & Marketing)?",
    whyChooseDescription: "Right now, there is a huge demand for digital marketing professionals in the market. Those with the right skills can enter a dynamic marketing field. This program helps learners understand complete digital marketing skills while gaining practical experience with industry tools and live projects.",
    whyChoosePostTableDescription: "From building a strong foundation to running performance campaigns, every module combines theory with practical implementation. This curriculum combines the top digital marketing skills which the industry hires for.",
    offlineVsOnlineTitle: "Online vs Offline Digital Marketing Course: Why Classroom Training Works",
    offlineVsOnlineDescription: "Although both offline learning and online learning carry their own advantages, they suit people differently. For learners who prefer practical training and immediate feedback, classroom sessions can make learning more engaging and effective.",
    offlineVsOnlinePostTableDescription: "From building a strong foundation to running performance campaigns, every module combines theory with practical implementation. This curriculum combines the top digital marketing skills which the industry hires for.",
    offlineReasonsTitle: "Many learners prefer offline digital marketing classes because they offer:",
    programHighlights: [
      "Certificate issued by Charters' Union",
      "Learn 70+ digital marketing tools",
      "Real brand case studies and live campaign practice",
      "Career mentorship with 1:1 guidance",
      "Choose from 5 in-demand specializations across key marketing domains",
      "Access to live sessions and doubt-clearing support",
      "Learn through flexible online classes designed for working professionals"
    ],

    syllabusTitle: "Syllabus & Curriculum of the DGM™ (Digital Growth & Marketing)",
    syllabusDescription: "From building a strong foundation to running performance campaigns, every module combines theory with practical implementation. This curriculum combines the top digital marketing skills which the industry hires for.",
    syllabusPostTableDescription: "From building a strong foundation to running performance campaigns, every module combines theory with practical implementation. This curriculum combines the top digital marketing skills which the industry hires for.",
    skillsTitle: "Skills You Will Learn in the DGM™ (Digital Growth & Marketing)",
    skillsDescription: "The program helps learners build both technical marketing skills and business skills that are useful across industries.",
    skillsPostTableDescription: "From building a strong foundation to running performance campaigns, every module combines theory with practical implementation. This curriculum combines the top digital marketing skills which the industry hires for.",
    careerTitle: "Career Opportunities After Completing the DGM™ (Digital Growth & Marketing)",
    careerDescriptionParagraphs: [
      "Digital marketing has become one of the fastest-growing career fields in India. Today, every business wants to invest in their online presence to get leads.",
      "As a result, skilled digital marketers are in demand all over India. You’ll find a huge number of opportunities in this vast field."
    ],
    careerJobRolesTitle: "Job Roles:",
    careerJobRolesDescription: "Digital Marketing in India is amongst the top skills you can master. Some popular career opportunities after completing this digital marketing course include:",
    idealLearners: [
      {
        label: "Students and Fresh Graduates",
        text: "Build strong foundations in digital marketing, branding, and analytics to start your career sooner."
      },
      {
        label: "Marketing Professionals",
        text: "Upgrade your skills with advanced training in SEO, paid ads, automation, and campaign strategy."
      },
      {
        label: "Entrepreneurs and Business Owners",
        text: "Learn how to grow your brand online, increase visibility, and run performance-driven campaigns."
      },
      {
        label: "Freelancers",
        text: "Expand your service portfolio with skills in content marketing, social media, and performance marketing."
      },
      {
        label: "Career Changers",
        text: "Shift into digital marketing roles with practical projects, exposure to real campaigns, and industry-recognized certification."
      }
    ],
    careerTopJobRolesTitle: "Top Job Roles You Can Pursue:",
    certificationTitle: "Certification and Recognition",
    certificationDescription: "The certificate is issued by Charters' Union. The curriculum is aligned with CA/CPA/CMA/ACCA.",
    youWillReceiveTitle: "You Will Receive:",
    youWillReceive: [
      {
        label: "Certificate of Completion issued by Charters' Union",
        text: "Awarded on completion of the programme."
      },
      {
        label: "Access to Career Services",
        text: "Guidance for job applications, interview preparation, and skill improvement."
      },
      {
        label: "Executive Alumni Status from Charters' Union",
        text: "Connect with a wide network of marketing professionals and industry leaders."
      }
    ],
    // worthItTitle: "Is this Certification Worth It?",
    // worthItDescriptionParagraphs: [
    //   "Many learners want to grow in digital marketing, and this certificate is one of the most trusted ways to build strong skills.",
    //   "But is it truly worth investing in?",
    //   "Here are the reasons why this program can be a valuable choice for your career:"
    // ],
    receivebenefitTitle: "Why Choose Charters'Union Learning Support Centre for the DGM™(Digital Growth & Marketing)?",
    programreceivebenefit: "The Advanced Certificate in Digital Growth & Marketing focuses on practical learning through classroom sessions, industry projects, and mentor guidance. Every module is designed to help learners build skills that can be applied in real marketing campaigns.",
    receivebenefitTitlePostTableDescription: "Along with practical digital marketing classes, you will also build a portfolio through projects and campaign-based assignments. The program also helps learners prepare for interviews and entry-level marketing roles through dedicated career support.",

    // worthItReasons: [
    //   {
    //     label: "Learn Key Digital Marketing Skills",
    //     text: "You gain hands-on practice with SEO, social media, Google Ads, content strategy, analytics, and automation tools."
    //   },
    //   {
    //     label: "Improved Job Opportunities",
    //     text: "The certification helps you stand out during job applications and shows companies that you are trained in modern marketing methods."
    //   },
    //   {
    //     label: "Career Growth Potential",
    //     text: "Whether you are a fresher or a working professional, this course supports your move into digital marketing roles."
    //   },
    //   {
    //     label: "Flexible Learning Experience",
    //     text: "The online format allows you to learn at your own pace while managing work, studies, or personal commitments."
    //   },
    //   {
    //     label: "Networking and Industry Exposure",
    //     text: "The program offers access to expert mentors, professionals, and peers, helping you grow your network."
    //   }
    // ],

    hiringIndustriesTitle: "Industries Hiring Digital Marketing Professionals",
    hiringIndustries: [
      {
        label: "E-Commerce",
        text: "Focus on paid ads, SEO, social commerce, and influencer-led growth."
      },
      {
        label: "EdTech",
        text: "Demand for lead generation, performance campaigns, and content-driven marketing."
      },
      {
        label: "BFSI",
        text: "Branding, digital acquisition, personal finance content, and analytics-led targeting."
      },
      {
        label: "Healthcare",
        text: "Awareness campaigns, reputation management, and customer education online."
      },
      {
        label: "Media & Entertainment",
        text: "Content planning, audience engagement, and community growth."
      },
      {
        label: "Retail & D2C",
        text: "Conversion-focused ads, product marketing, and customer retention."
      }
    ],
    topCompaniesTitle: "Top Companies Hiring",
    topCompaniesDescriptionParagraphs: [
      "Graduates with strong digital skills are in demand across startups, agencies, and global tech giants."
    ],
    topCompaniesSubtitle: "Companies hiring certified marketers include:",
    topCompanies: [
      "Google",
      "Meta",
      "Amazon",
      "Deloitte",
      "Zomato",
      "Nykaa",
      "Adobe",
      "Tata Digital",
      "Accenture",
      "Ogilvy"
    ],
    table1: [
      {
        role: "Learning Format",
        salary: "Offline classroom training"
      },
      {
        role: "Duration",
        salary: "7 Months"
      },
      {
        role: "Learning Approach",
        salary: "~3 Months Foundation + 4 Months Internship, Harvard case studies, live projects, Local MSME project"
      },
      {
        role: "Projects",
        salary: "Real company campaign-based learning"
      },
      {
        role: "Career Support",
        salary: "CareerPathx™: Career Identity Engineering, Corporate English & Presentation Training, Paid internship in 7 countries, Jobs search engine"
      },
      {
        role: "Skills Covered",
        salary: "AI Powered-SEO, Google/Meta Ads, Customer Acquisition & A/B test, Viral Marketing Campaigns, Social Media Marketing, Growth Engineering, Performance Marketing, AI Powered-Content Marketing, Whatsapp/Email Automation, Marketing Analytics,"
      }
    ],
    table2: [
      {
        role: "Live instructor-led sessions",
        salary: "Mostly recorded lectures"
      },
      {
        role: "Real-time doubt solving",
        salary: "Limited live interaction"
      },
      {
        role: "Practical campaign activities",
        salary: "Individual learning"
      },
      {
        role: "Corporate Personality Development",
        salary: "Self-paced progress"
      },
      {
        role: "Faculty guide in-class internship",
        salary: "Independent practice"
      },
      {
        role: "1:1 with CareerLab on profile base career preparation ",
        salary: "Limited collaboration"
      },
    ],
    table3: [
      {
        role: "Marketing Fundamentals",
        salary: "Consumer behaviour, digital marketing ecosystem, branding fundamentals"
      },
      {
        role: " Search Engine Optimisation (SEO) ",
        salary: "Keyword research, on-page SEO, off-page SEO, technical SEO"
      },
      {
        role: "Search Engine Marketing (SEM)",
        salary: "Google Ads, paid campaigns, bidding strategies"
      },
      {
        role: "Social Media Marketing",
        salary: "Meta Ads, Instagram, LinkedIn, YouTube marketing"
      },
      {
        role: "Performance Marketing",
        salary: "Campaign optimisation, lead generation, conversion tracking"
      },
      {
        role: "Content & Email Marketing",
        salary: "Content strategy, copywriting, email campaigns"
      },
      {
        role: "Marketing Analytics & AI",
        salary: "Google Analytics, reporting dashboards, AI-powered marketing tools"
      },
    ],
    table4: [
      {
        role: "Search Engine Optimization (SEO)",
        salary: "Communication"
      },
      {
        role: "Google/Meta Ads",
        salary: "Strategic Thinking"
      },
      {
        role: "Performance Marketing",
        salary: "Problem Solving"
      },
      {
        role: "Social Media Marketing",
        salary: "Campaign Planning"
      },
      {
        role: "AI-Powered Content Marketing",
        salary: "Business Understanding"
      },
      {
        role: "Marketing Analytics",
        salary: "Data Interpretation"
      },
      {
        role: "Email Marketing",
        salary: "Collaboration"
      },
      {
        role: "AI-powered Marketing Tools",
        salary: "Presentation Skills"
      }
    ],
    table5: [
      {
        role: "Digital Marketing Executive",
        salary: "INR 5.2L"
      },
      {
        role: "SEO Specialist",
        salary: "INR 5.1L"
      },
      {
        role: "Social Media Strategist",
        salary: "INR 4.7L"
      },
      {
        role: "Performance Marketing Manager",
        salary: "INR 8.3L"
      },
      {
        role: "Growth Manager",
        salary: "INR 10.3L"
      }
    ],
    table6: [
      { role: "Instructor-led classroom sessions", salary: "Learn directly from experienced trainers" },
      { role: "Practical projects", salary: "Apply concepts through live campaigns" },
      { role: "Industry case studies", salary: "Understand real business scenarios" },
      { role: "Career support", salary: "Resume building, interview preparation, placement assistance" },
      { role: "Learning platform access", salary: "Revise lessons and practice anytime" },
      { role: "Mentor guidance", salary: "Continuous support throughout the digital marketing course" }
    ],
  },
};
