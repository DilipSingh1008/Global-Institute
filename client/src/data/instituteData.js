export const instituteMeta = {
  name: "Bluevera Global Institute",
  shortName: "Bluevera",
  tagline: "Where ambitious learners become globally fluent innovators.",
  location: "Knowledge District, Bengaluru, India",
  email: "admissions@bluevera.edu",
  phone: "+91 80 6123 8800",
};

export const navigationLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Academics", to: "/academics" },
  { label: "Faculty", to: "/faculty" },
  { label: "Programs", to: "/programs" },
  { label: "Admissions", to: "/admissions" },
  { label: "Contact", to: "/contact" },
];

export const instituteStats = [
  {
    value: "18:1",
    label: "Student-Faculty Ratio",
    detail: "High-touch mentoring in every cohort.",
  },
  {
    value: "94%",
    label: "Graduate Placement",
    detail: "Roles, fellowships, and funded ventures within 6 months.",
  },
  {
    value: "72",
    label: "Global Research Partners",
    detail: "Studios, labs, universities, and policy collaborators.",
  },
  {
    value: "30+",
    label: "Innovation Studios",
    detail: "Prototype labs, design ateliers, and immersive learning spaces.",
  },
];

export const academicTracks = [
  {
    id: "future-tech",
    label: "Future Tech",
    eyebrow: "Applied intelligence",
    title: "Engineering leadership for AI-native industries.",
    description:
      "Students prototype real systems in robotics, AI strategy, cybersecurity, and product design while learning to balance technical depth with ethics and governance.",
    highlights: [
      "AI systems studio with industry-backed capstones",
      "Cyber resilience lab and red-team simulation",
      "Human-centered product design sprints",
    ],
    metrics: [
      { label: "Studios", value: "12" },
      { label: "Internship Partners", value: "85+" },
      { label: "Cohort Intake", value: "120" },
    ],
  },
  {
    id: "business",
    label: "Business & Policy",
    eyebrow: "Global strategy",
    title: "Business, finance, and public policy built for uncertain markets.",
    description:
      "Learners sharpen decision-making through consulting labs, venture studios, and policy simulations designed around emerging economies and global networks.",
    highlights: [
      "Live market labs with startup and enterprise mentors",
      "Policy communication and negotiation workshops",
      "Entrepreneurship pathways with incubation support",
    ],
    metrics: [
      { label: "Global Treks", value: "9" },
      { label: "Mentors", value: "140+" },
      { label: "Ventures Incubated", value: "61" },
    ],
  },
  {
    id: "design",
    label: "Design & Humanities",
    eyebrow: "Creative intelligence",
    title: "Culture-shaping design, storytelling, and critical inquiry.",
    description:
      "From communication design to immersive media and public humanities, students learn to craft ideas that move audiences, institutions, and industries.",
    highlights: [
      "Editorial labs with digital and physical showcases",
      "Mixed-reality storytelling residencies",
      "Interdisciplinary critique-led studio model",
    ],
    metrics: [
      { label: "Studios", value: "8" },
      { label: "Showcases", value: "24 / year" },
      { label: "Global Fellows", value: "45" },
    ],
  },
];

export const featuredPrograms = [
  {
    id: "ai-systems",
    title: "B.Tech in Intelligent Systems",
    category: "Future Tech",
    level: "Undergraduate",
    duration: "4 Years",
    format: "On campus",
    intake: "August 2026",
    lead: "Dr. Kavya Nair",
    credits: "160 credits",
    image:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80",
    tagline:
      "Build machine intelligence with research discipline and product focus.",
    description:
      "An engineering-first degree covering intelligent systems, robotics, ML operations, ethics, and product architecture.",
    outcomes: [
      "Research pathways",
      "Product engineering",
      "AI strategy",
      "Robotics prototyping",
    ],
  },
  {
    id: "data-policy",
    title: "MBA in Data, Strategy & Governance",
    category: "Business & Policy",
    level: "Postgraduate",
    duration: "2 Years",
    format: "Hybrid",
    intake: "January 2027",
    lead: "Prof. Arvind Sen",
    credits: "72 credits",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
    tagline:
      "Lead high-stakes organizations with analytical clarity and strategic confidence.",
    description:
      "A leadership program built around decision labs, global immersion, venture strategy, and data governance.",
    outcomes: [
      "Strategy consulting",
      "Product leadership",
      "Operations excellence",
      "Policy innovation",
    ],
  },
  {
    id: "immersive-media",
    title: "M.Des in Immersive Media",
    category: "Design & Humanities",
    level: "Postgraduate",
    duration: "2 Years",
    format: "Studio intensive",
    intake: "August 2026",
    lead: "Prof. Mira Banerjee",
    credits: "64 credits",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    tagline:
      "Create cinematic, interactive, and spatial narratives for future audiences.",
    description:
      "Students combine storytelling, interaction design, spatial computing, and cultural research into high-impact creative work.",
    outcomes: [
      "XR design",
      "Creative direction",
      "Experience strategy",
      "Digital storytelling",
    ],
  },
  {
    id: "cyber-security",
    title: "B.Sc in Cyber Resilience",
    category: "Future Tech",
    level: "Undergraduate",
    duration: "3 Years",
    format: "On campus",
    intake: "August 2026",
    lead: "Dr. Ethan Roy",
    credits: "128 credits",
    image:
      "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=1200&q=80",
    tagline:
      "Train across defensive security, digital forensics, and cyber policy.",
    description:
      "A rigorous program for analysts and builders who want to secure critical systems and infrastructure.",
    outcomes: [
      "Security engineering",
      "Threat intelligence",
      "Digital forensics",
      "Risk management",
    ],
  },
  {
    id: "venture-lab",
    title: "Executive Program in Venture Building",
    category: "Business & Policy",
    level: "Executive",
    duration: "9 Months",
    format: "Weekend hybrid",
    intake: "Rolling",
    lead: "Rhea Mehta",
    credits: "Certificate",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
    tagline:
      "Turn bold ideas into fundable ventures with investor-ready discipline.",
    description:
      "Founders and operators work through customer discovery, finance, storytelling, and growth systems.",
    outcomes: [
      "Startup launch",
      "Innovation leadership",
      "Go-to-market planning",
      "Fundraising readiness",
    ],
  },
  {
    id: "public-storytelling",
    title: "B.A. in Public Storytelling",
    category: "Design & Humanities",
    level: "Undergraduate",
    duration: "3 Years",
    format: "Studio intensive",
    intake: "August 2026",
    lead: "Aanya Dutta",
    credits: "132 credits",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80",
    tagline:
      "Shape narratives across journalism, documentary, digital media, and civic communication.",
    description:
      "A future-facing storytelling degree combining reporting, design systems, and audience strategy.",
    outcomes: [
      "Media strategy",
      "Brand storytelling",
      "Documentary development",
      "Editorial leadership",
    ],
  },
];

export const facultyMembers = [
  {
    name: "Dr. Kavya Nair",
    title: "Dean, Intelligent Systems",
    specialty: "AI governance and human-machine systems",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
    quote: "We teach our students to engineer for trust, not just performance.",
  },
  {
    name: "Prof. Arvind Sen",
    title: "Chair, Global Strategy",
    specialty: "Market design, policy, and digital transformation",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
    quote: "Leadership becomes real the moment theory meets consequence.",
  },
  {
    name: "Prof. Mira Banerjee",
    title: "Director, Immersive Media Studio",
    specialty: "Experience design and spatial storytelling",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80",
    quote:
      "Creative work becomes transformative when it is both brave and precise.",
  },
  {
    name: "Dr. Ethan Roy",
    title: "Head, Cyber Resilience Lab",
    specialty: "Security operations and digital forensics",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80",
    quote:
      "Preparation is the quiet advantage behind every resilient institution.",
  },
];

export const campusFacilities = [
  {
    id: "library",
    title: "Knowledge Atrium",
    type: "Library & Research",
    image:
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=80",
    summary:
      "A double-height research library designed for deep work, collaborative review, and digital scholarship.",
    features: [
      "24/7 quiet zones",
      "Digital research pods",
      "Rare archive lounge",
    ],
  },
  {
    id: "innovation",
    title: "Innovation Foundry",
    type: "Labs & Prototyping",
    image:
      "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80",
    summary:
      "Rapid prototyping labs, robotics benches, and simulation systems for student-led experimentation.",
    features: ["Robotics floor", "Fabrication corner", "Applied AI sandbox"],
  },
  {
    id: "forum",
    title: "Global Forum",
    type: "Lecture & Events",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
    summary:
      "An immersive auditorium built for international speaker series, policy forums, and founder showcases.",
    features: ["1,200 seat hall", "Broadcast suite", "Translation support"],
  },
  {
    id: "residences",
    title: "Skyline Residences",
    type: "Student Life",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
    summary:
      "Hospitality-inspired student residences with wellness lounges, study salons, and city views.",
    features: ["Mentor commons", "Fitness studio", "Dining terraces"],
  },
];

export const events = [
  {
    date: "05 Apr",
    title: "Global Futures Summit",
    type: "Conference",
    location: "Bluevera Forum",
    image:
      "https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&w=1200&q=80",
    description:
      "A signature summit bringing together founders, policy thinkers, and researchers to discuss the future of education, AI, and sustainable growth.",
    agenda: [
      "Keynotes from global leaders",
      "Student innovation showcases",
      "Private mentoring circles",
    ],
  },
  {
    date: "19 Apr",
    title: "Open Studio Week",
    type: "Campus Experience",
    location: "Design & Media Wing",
    image:
      "https://images.unsplash.com/photo-1516321310764-8d7af7284aa4?auto=format&fit=crop&w=1200&q=80",
    description:
      "Prospective learners step inside our creative and technical studios to preview project-based learning in action.",
    agenda: [
      "Faculty-led walkthroughs",
      "Live class drop-ins",
      "Portfolio review sessions",
    ],
  },
  {
    date: "02 May",
    title: "Scholarship Interview Day",
    type: "Admissions",
    location: "Admissions Centre",
    image:
      "https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?auto=format&fit=crop&w=1200&q=80",
    description:
      "An invitation-only day for shortlisted applicants pursuing merit and leadership scholarships.",
    agenda: [
      "Interview coaching",
      "Panel conversations",
      "Financial aid consultations",
    ],
  },
];

export const testimonials = [
  {
    name: "Ishita Rao",
    role: "Product Designer at Nova Labs",
    program: "M.Des in Immersive Media",
    quote:
      "Bluevera felt intentionally designed around growth. The studio model pushed my craft, but the mentorship changed my confidence as a leader.",
    result: "Built a thesis that became a funded mixed-reality startup.",
  },
  {
    name: "Rohan Das",
    role: "Security Analyst at Sentinel Grid",
    program: "B.Sc in Cyber Resilience",
    quote:
      "The labs were demanding in the best way. By the time I graduated, I already had the experience and composure expected in high-stakes security teams.",
    result:
      "Completed two live incident response residencies before graduation.",
  },
  {
    name: "Maya Kapoor",
    role: "Associate Consultant at StratEdge",
    program: "MBA in Data, Strategy & Governance",
    quote:
      "Every class connected frameworks to real decisions. It felt less like studying business and more like rehearsing the future.",
    result:
      "Transitioned from operations to strategy consulting with a leadership scholarship.",
  },
];

export const admissionsSteps = [
  {
    title: "Discovery conversation",
    duration: "Week 1",
    description:
      "Talk through your goals, portfolio, and best-fit programs with an admissions advisor.",
  },
  {
    title: "Application submission",
    duration: "Week 2",
    description:
      "Share academic records, statements, and any supporting creative or technical work.",
  },
  {
    title: "Interview & review",
    duration: "Week 3",
    description:
      "Selected applicants complete a faculty interview or project discussion.",
  },
  {
    title: "Offer & onboarding",
    duration: "Week 4",
    description:
      "Receive your decision, scholarship outcome, and a guided onboarding plan.",
  },
];

export const admissionsFaqs = [
  {
    question: "Do you offer scholarships or financial aid?",
    answer:
      "Yes. Merit scholarships, need-sensitive aid, and founder fellowships are available across undergraduate, postgraduate, and executive programs.",
  },
  {
    question: "Can international students apply?",
    answer:
      "Absolutely. Bluevera welcomes international learners and provides visa guidance, housing support, and pre-arrival advising.",
  },
  {
    question: "Is prior work experience required for postgraduate programs?",
    answer:
      "Some postgraduate and executive programs prefer prior experience, but strong applicants with outstanding academic or creative work are also considered.",
  },
  {
    question: "What makes the admissions process different?",
    answer:
      "We review both capability and intent. Alongside grades, we look for curiosity, initiative, collaboration, and the ability to articulate future impact.",
  },
];

export const footerGroups = [
  {
    title: "Explore",
    links: [
      { label: "About Bluevera", to: "/#about" },
      { label: "Academics", to: "/#academics" },
      { label: "Faculty", to: "/#faculty" },
      { label: "Campus Life", to: "/#campus" },
    ],
  },
  {
    title: "Admissions",
    links: [
      { label: "Apply Now", to: "/admissions" },
      { label: "Scholarships", to: "/admissions" },
      { label: "Visit Campus", to: "/#contact" },
      { label: "Request Prospectus", to: "/admissions" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: instituteMeta.location, to: "/#contact" },
      { label: instituteMeta.email, to: "mailto:admissions@bluevera.edu" },
      { label: instituteMeta.phone, to: "tel:+918061238800" },
    ],
  },
];
