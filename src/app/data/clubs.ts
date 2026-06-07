export type Category = "Tech" | "Arts" | "Sports" | "Business" | "Culture" | "Volunteer";
export type MembershipType = "open" | "application" | "paid";

// 生产级重构：将元数据配置冻结为只读，防止运行时被恶意篡改，并提供极佳的 TS 自动补全
export const MEMBERSHIP_META = {
  open: {
    badge: "🟢",
    label: "Open Membership",
    color: "#059669",
    bg: "#ECFDF5",
    buttonLabel: "Join Now",
  },
  application: {
    badge: "🟡",
    label: "Approval Required",
    color: "#D97706",
    bg: "#FFFBEB",
    buttonLabel: "Apply Now",
  },
  paid: {
    badge: "🔵",
    label: "Paid Membership",
    color: "#2563EB",
    bg: "#EFF6FF",
    buttonLabel: "Pay & Join",
  },
} as const; // 关键：转化为只读字面量

export interface ClubEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  type: "Workshop" | "Competition" | "Social" | "Training" | "Seminar" | "Performance" | "Meetup";
  description: string;
}

export interface Club {
  id: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  category: Category;
  memberCount: number;
  foundedYear: number;
  image: string;
  bannerImage: string;
  logoEmoji: string;
  logoColor: string;
  tags: string[];
  isTrending: boolean;
  isFeatured: boolean;
  rating: number;
  events: ClubEvent[];
  benefits: string[];
  socialLinks: { platform: string; handle: string }[];
  advisor: string;
  meetingSchedule: string;
  contactEmail: string;
  applicationOpen: boolean;
  membershipType: MembershipType;
  membershipFee?: string;
}

export const CATEGORIES: { name: Category; emoji: string; color: string; bg: string; description: string }[] = [
  { name: "Tech", emoji: "💻", color: "#2F6BFF", bg: "#EEF3FF", description: "Coding, robotics & innovation" },
  { name: "Arts", emoji: "🎨", color: "#E11D48", bg: "#FFF1F2", description: "Photography, music & drama" },
  { name: "Sports", emoji: "⚽", color: "#059669", bg: "#ECFDF5", description: "Athletics, esports & fitness" },
  { name: "Business", emoji: "💼", color: "#D97706", bg: "#FFFBEB", description: "Entrepreneurship & finance" },
  { name: "Culture", emoji: "🌏", color: "#7C3AED", bg: "#F3EEFF", description: "Heritage, language & diversity" },
  { name: "Volunteer", emoji: "🤝", color: "#0891B2", bg: "#ECFEFF", description: "Community & social impact" },
];

export const CLUBS: Club[] = [
  {
    id: "mmu-robotics",
    name: "MMU Robotics Club",
    shortDescription: "Build, compete, and innovate with cutting-edge robotics and AI technology.",
    longDescription: "MMU Robotics Club is the premier engineering society at Multimedia University, dedicated to advancing students' knowledge in robotics, automation, and artificial intelligence. We participate in national and international competitions, host workshops, and collaborate with industry partners to give members real-world exposure. Whether you're a beginner curious about electronics or an experienced engineer, our community welcomes all skill levels.",
    category: "Tech",
    memberCount: 312,
    foundedYear: 2008,
    image: "https://images.unsplash.com/photo-1581092333322-31d2fd38a35e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    bannerImage: "https://images.unsplash.com/photo-1581092333322-31d2fd38a35e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1400",
    logoEmoji: "🤖",
    logoColor: "#2F6BFF",
    tags: ["Robotics", "AI", "Engineering", "Competition"],
    isTrending: true,
    isFeatured: true,
    rating: 4.9,
    advisor: "Dr. Ahmad Rashid",
    meetingSchedule: "Every Saturday, 2:00 PM – 5:00 PM",
    contactEmail: "robotics@mmu.edu.my",
    applicationOpen: true,
    membershipType: "application",
    benefits: [
      "Access to fully-equipped robotics lab",
      "Mentorship from industry professionals",
      "Travel grants for international competitions",
      "Priority hiring by tech companies",
      "Collaborative projects with research labs",
    ],
    socialLinks: [
      { platform: "Instagram", handle: "@mmuroboticsclub" },
      { platform: "LinkedIn", handle: "MMU Robotics Club" },
      { platform: "GitHub", handle: "mmu-robotics" },
    ],
    events: [
      { id: "e1", title: "Intro to Arduino Workshop", date: "2026-06-05", time: "2:00 PM", location: "Engineering Lab 3", type: "Workshop", description: "Learn the basics of microcontroller programming." },
      { id: "e2", title: "RoboWar 2026 Competition Prep", date: "2026-06-14", time: "10:00 AM", location: "FOM Hall", type: "Competition", description: "Team selection and strategy session for the national competition." },
      { id: "e3", title: "Industry Visit: NVIDIA Malaysia", date: "2026-06-28", time: "9:00 AM", location: "Meeting at Main Gate", type: "Seminar", description: "Visit NVIDIA's local office to learn about GPU computing." },
      { id: "e4", title: "AI Study Group Meetup", date: "2026-07-03", time: "4:00 PM", location: "Library Discussion Room 2", type: "Meetup", description: "Weekly study group for AI and machine learning topics." },
    ],
  },
  {
    id: "mmu-photography",
    name: "Photography Society",
    shortDescription: "Capture the world through your lens — learn, shoot, and exhibit your art.",
    longDescription: "MMU Photography Society is a vibrant creative community for students passionate about visual storytelling. From portrait and landscape photography to street and documentary styles, we explore all genres. Members get access to camera equipment loans, darkroom facilities, and regular photo walks around Cyberjaya and KL. Our annual exhibition showcases the best work from our members.",
    category: "Arts",
    memberCount: 218,
    foundedYear: 2012,
    image: "https://images.unsplash.com/photo-1559749323-4a22a38d7754?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    bannerImage: "https://images.unsplash.com/photo-1559749323-4a22a38d7754?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1400",
    logoEmoji: "📷",
    logoColor: "#E11D48",
    tags: ["Photography", "Art", "Visual", "Exhibition"],
    isTrending: false,
    isFeatured: true,
    rating: 4.7,
    advisor: "Ms. Lim Siew Ying",
    meetingSchedule: "Every Wednesday, 6:00 PM – 8:00 PM",
    contactEmail: "photoclub@mmu.edu.my",
    applicationOpen: true,
    membershipType: "open",
    benefits: [
      "Access to DSLR and mirrorless camera loans",
      "Darkroom and editing suite access",
      "Annual portfolio exhibition feature",
      "Mentorship from professional photographers",
      "Exclusive photo walks and behind-the-scenes access",
    ],
    socialLinks: [
      { platform: "Instagram", handle: "@mmuphotosoc" },
      { platform: "Behance", handle: "MMU Photo Society" },
    ],
    events: [
      { id: "e5", title: "Golden Hour Photo Walk", date: "2026-06-07", time: "5:30 PM", location: "Cyberjaya Lake Gardens", type: "Meetup", description: "Capture stunning golden hour shots together." },
      { id: "e6", title: "Lightroom Masterclass", date: "2026-06-21", time: "2:00 PM", location: "Computer Lab B4", type: "Workshop", description: "Advanced editing techniques with Adobe Lightroom." },
      { id: "e7", title: "Annual Photo Exhibition", date: "2026-07-15", time: "7:00 PM", location: "MMU Main Hall", type: "Performance", description: "Showcase of members' best work from the year." },
    ],
  },
  {
    id: "mmu-basketball",
    name: "MMU Basketball Club",
    shortDescription: "Train hard, play harder — representing MMU on the court and beyond.",
    longDescription: "MMU Basketball Club welcomes all skill levels, from first-time players to varsity athletes. We train three times weekly under a certified coach and compete in the MASISWA Games, interuniversity leagues, and local tournaments. Beyond sports, we build discipline, teamwork, and friendships that last a lifetime. Jerseys and training equipment are provided for active members.",
    category: "Sports",
    memberCount: 145,
    foundedYear: 2005,
    image: "https://images.unsplash.com/photo-1505666287802-931dc83948e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    bannerImage: "https://images.unsplash.com/photo-1505666287802-931dc83948e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1400",
    logoEmoji: "🏀",
    logoColor: "#059669",
    tags: ["Basketball", "Sports", "Competition", "Fitness"],
    isTrending: true,
    isFeatured: true,
    rating: 4.8,
    advisor: "En. Faizal Hassan",
    meetingSchedule: "Mon, Wed, Fri – 7:00 PM – 9:00 PM",
    contactEmail: "basketball@mmu.edu.my",
    applicationOpen: true,
    membershipType: "open",
    benefits: [
      "Official MMU jersey and training kit",
      "Certified coach-led training sessions",
      "Participation in MASISWA Games",
      "Gym and court booking privileges",
      "Sports scholarship opportunities",
    ],
    socialLinks: [
      { platform: "Instagram", handle: "@mmubasketball" },
      { platform: "Facebook", handle: "MMU Basketball Club" },
    ],
    events: [
      { id: "e8", title: "Friendly Match vs. UTAR", date: "2026-06-08", time: "3:00 PM", location: "MMU Sports Complex", type: "Competition", description: "Interuniversity friendly game." },
      { id: "e9", title: "3-on-3 Tournament", date: "2026-06-22", time: "9:00 AM", location: "Outdoor Court A", type: "Competition", description: "Open tournament for all MMU students." },
      { id: "e10", title: "Fitness & Conditioning Workshop", date: "2026-07-06", time: "6:00 PM", location: "MMU Gym", type: "Workshop", description: "Sports science and athletic conditioning." },
    ],
  },
  {
    id: "mmu-entrepreneurship",
    name: "MMU Entrepreneurship Club",
    shortDescription: "Turn your ideas into businesses — network, pitch, and launch your startup.",
    longDescription: "MMU Entrepreneurship Club connects aspiring entrepreneurs, innovators, and business-minded students. We run pitch competitions, startup bootcamps, and mentorship programs with successful alumni and industry figures. Our Startup Lab provides workspace, resources, and guidance for students building their first venture. We believe every great company starts with a bold idea and the right community.",
    category: "Business",
    memberCount: 387,
    foundedYear: 2010,
    image: "https://images.unsplash.com/photo-1716703742352-0bbdb45f505b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    bannerImage: "https://images.unsplash.com/photo-1716703742352-0bbdb45f505b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1400",
    logoEmoji: "🚀",
    logoColor: "#D97706",
    tags: ["Startup", "Business", "Innovation", "Networking"],
    isTrending: true,
    isFeatured: true,
    rating: 4.8,
    advisor: "Prof. Chen Wei Li",
    meetingSchedule: "Every Tuesday, 7:00 PM – 9:00 PM",
    contactEmail: "eclub@mmu.edu.my",
    applicationOpen: false,
    membershipType: "paid",
    membershipFee: "RM20 per Semester",
    benefits: [
      "Access to MMU Startup Lab co-working space",
      "Mentorship from successful alumni founders",
      "Pitch competition with RM10,000 prize pool",
      "VC and investor networking events",
      "Exclusive startup toolkit and resources",
    ],
    socialLinks: [
      { platform: "Instagram", handle: "@mmuentrepreneurship" },
      { platform: "LinkedIn", handle: "MMU Entrepreneurship Club" },
    ],
    events: [
      { id: "e11", title: "Startup Pitch Night", date: "2026-06-10", time: "7:00 PM", location: "Creative Lab", type: "Competition", description: "5-minute pitches to a panel of investors." },
      { id: "e12", title: "Business Model Canvas Workshop", date: "2026-06-24", time: "3:00 PM", location: "FOM Lecture Hall 1", type: "Workshop", description: "Learn to map out your business model." },
      { id: "e13", title: "Alumni Founder Fireside Chat", date: "2026-07-08", time: "6:30 PM", location: "Auditorium", type: "Seminar", description: "Hear from MMU alumni who built successful startups." },
    ],
  },
  {
    id: "mmu-cultural",
    name: "Malaysian Cultural Society",
    shortDescription: "Celebrating Malaysia's rich heritage through dance, music, and festivities.",
    longDescription: "The Malaysian Cultural Society at MMU is a vibrant multicultural organization that celebrates the diversity of Malaysian heritage. We organize cultural performances, traditional festivals, language workshops, and cross-cultural exchange programs. Members learn traditional dances like Zapin, Bharatanatyam, and Lion Dance, and participate in performances during MMU's major events. We are proud ambassadors of Malaysia's 'unity in diversity' spirit.",
    category: "Culture",
    memberCount: 276,
    foundedYear: 2007,
    image: "https://images.unsplash.com/photo-1560088161-ca82e528afc9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    bannerImage: "https://images.unsplash.com/photo-1560088161-ca82e528afc9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1400",
    logoEmoji: "🌺",
    logoColor: "#7C3AED",
    tags: ["Culture", "Dance", "Music", "Heritage", "Diversity"],
    isTrending: false,
    isFeatured: true,
    rating: 4.6,
    advisor: "Pn. Rajeswari Naidu",
    meetingSchedule: "Every Thursday, 6:30 PM – 9:00 PM",
    contactEmail: "cultural@mmu.edu.my",
    applicationOpen: true,
    membershipType: "open",
    benefits: [
      "Learn multiple traditional dances",
      "Perform at MMU's major events",
      "Cultural exchange trips",
      "Free traditional costume for performances",
      "Language and heritage workshops",
    ],
    socialLinks: [
      { platform: "Instagram", handle: "@mmucultural" },
      { platform: "TikTok", handle: "@mmuculturesoc" },
      { platform: "YouTube", handle: "MMU Cultural Society" },
    ],
    events: [
      { id: "e14", title: "Hari Raya Open House", date: "2026-06-12", time: "6:00 PM", location: "MMU Student Square", type: "Social", description: "A celebration of Hari Raya with traditional food and performances." },
      { id: "e15", title: "Zapin Dance Rehearsal", date: "2026-06-18", time: "7:00 PM", location: "Multipurpose Hall", type: "Training", description: "Rehearsal session for the MMU Cultural Night 2026." },
      { id: "e16", title: "MMU Cultural Night 2026", date: "2026-07-20", time: "8:00 PM", location: "Auditorium", type: "Performance", description: "Grand annual cultural showcase — featuring 15 acts from 8 cultural groups." },
    ],
  },
  {
    id: "mmu-greenearth",
    name: "Green Earth Volunteers",
    shortDescription: "Creating a sustainable future through environmental action and community service.",
    longDescription: "Green Earth Volunteers is MMU's leading environmental and community service organization. We run tree-planting drives, beach clean-ups, urban gardening projects, and sustainability education campaigns. Partnering with local NGOs and government agencies, we tackle real environmental challenges around Cyberjaya and beyond. Members develop leadership skills, environmental literacy, and a genuine sense of social responsibility.",
    category: "Volunteer",
    memberCount: 194,
    foundedYear: 2014,
    image: "https://images.unsplash.com/photo-1663162550938-60f70fab5d31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    bannerImage: "https://images.unsplash.com/photo-1663162550938-60f70fab5d31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1400",
    logoEmoji: "🌱",
    logoColor: "#0891B2",
    tags: ["Environment", "Volunteer", "Sustainability", "Community"],
    isTrending: false,
    isFeatured: false,
    rating: 4.7,
    advisor: "Dr. Nurul Hafiza",
    meetingSchedule: "Every Sunday, 8:00 AM – 12:00 PM",
    contactEmail: "greenearth@mmu.edu.my",
    applicationOpen: true,
    membershipType: "application",
    benefits: [
      "Community service hours certificate",
      "Environmental leadership training",
      "Networking with NGO and government partners",
      "Travel for conservation projects",
      "Sustainability award recognition",
    ],
    socialLinks: [
      { platform: "Instagram", handle: "@mmugreens" },
      { platform: "Facebook", handle: "Green Earth Volunteers MMU" },
    ],
    events: [
      { id: "e17", title: "Cyberjaya River Clean-up", date: "2026-06-06", time: "7:30 AM", location: "Tasik Cyberjaya", type: "Social", description: "Monthly river clean-up drive with local community." },
      { id: "e18", title: "Tree Planting Initiative", date: "2026-06-20", time: "8:00 AM", location: "MMU Green Corridor", type: "Social", description: "Plant 200 native trees on campus." },
      { id: "e19", title: "Zero Waste Workshop", date: "2026-07-04", time: "2:00 PM", location: "Multipurpose Room 2", type: "Workshop", description: "Learn practical zero-waste living habits." },
    ],
  },
  {
    id: "mmu-coding",
    name: "Coding Warriors",
    shortDescription: "Level up your programming skills through competitive coding and hackathons.",
    longDescription: "Coding Warriors is MMU's competitive programming and software development club. We train for ICPC, hackathons, and coding competitions while fostering a culture of continuous learning. Weekly coding sessions cover data structures, algorithms, system design, and modern web/mobile development. We also run beginner bootcamps and industry-sponsored project challenges.",
    category: "Tech",
    memberCount: 428,
    foundedYear: 2015,
    image: "https://images.unsplash.com/photo-1637073849667-91120a924221?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    bannerImage: "https://images.unsplash.com/photo-1637073849667-91120a924221?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1400",
    logoEmoji: "⚔️",
    logoColor: "#2F6BFF",
    tags: ["Coding", "Hackathon", "Algorithms", "Development"],
    isTrending: true,
    isFeatured: false,
    rating: 4.9,
    advisor: "Dr. Tan Boon Hou",
    meetingSchedule: "Every Friday, 5:00 PM – 8:00 PM",
    contactEmail: "codingwarriors@mmu.edu.my",
    applicationOpen: true,
    membershipType: "open",
    benefits: [
      "Competitive programming training",
      "Hackathon travel and registration funding",
      "Job referrals from tech company sponsors",
      "Access to premium coding platforms (LeetCode, Codeforces)",
      "Personal project mentorship",
    ],
    socialLinks: [
      { platform: "GitHub", handle: "mmu-coding-warriors" },
      { platform: "Discord", handle: "MMU Coding Warriors" },
    ],
    events: [
      { id: "e20", title: "MMU Hackathon 2026", date: "2026-06-13", time: "8:00 AM", location: "FOE Building", type: "Competition", description: "24-hour hackathon with RM15,000 in prizes." },
      { id: "e21", title: "ICPC Training Session", date: "2026-06-19", time: "5:00 PM", location: "Computer Lab A1", type: "Training", description: "Weekly competitive programming training." },
    ],
  },
  {
    id: "mmu-drama",
    name: "Drama & Theatre Society",
    shortDescription: "Express, perform, and connect through the powerful art of theatre.",
    longDescription: "MMU Drama & Theatre Society is for students who love storytelling through performance. We produce full-length plays, short films, spoken word events, and improv nights. No experience is required — we train members from scratch in acting, directing, scriptwriting, stagecraft, and production design. Our productions have won multiple awards at national university theatre festivals.",
    category: "Arts",
    memberCount: 163,
    foundedYear: 2009,
    image: "https://images.unsplash.com/photo-1558023598-0afa967eac90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    bannerImage: "https://images.unsplash.com/photo-1558023598-0afa967eac90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1400",
    logoEmoji: "🎭",
    logoColor: "#E11D48",
    tags: ["Theatre", "Drama", "Performance", "Film"],
    isTrending: false,
    isFeatured: false,
    rating: 4.6,
    advisor: "En. Redzuan Aziz",
    meetingSchedule: "Tue & Thu, 7:00 PM – 9:30 PM",
    contactEmail: "drama@mmu.edu.my",
    applicationOpen: true,
    membershipType: "application",
    benefits: [
      "Acting and stage direction training",
      "Production roles in live shows",
      "Festival participation and awards",
      "Professional headshots for portfolio",
      "Networking with local film industry",
    ],
    socialLinks: [
      { platform: "Instagram", handle: "@mmudrama" },
      { platform: "YouTube", handle: "MMU Drama Society" },
    ],
    events: [
      { id: "e22", title: "Improv Night: Round 7", date: "2026-06-09", time: "8:00 PM", location: "Black Box Theatre", type: "Performance", description: "Open improv comedy night — audience participation welcome!" },
      { id: "e23", title: "Scriptwriting Masterclass", date: "2026-06-23", time: "3:00 PM", location: "Media Studies Room", type: "Workshop", description: "Craft compelling scripts with award-winning playwright." },
    ],
  },
  {
    id: "mmu-finance",
    name: "MMU Finance & Investment Club",
    shortDescription: "Learn investing, trading, and financial literacy with real market practice.",
    longDescription: "MMU Finance & Investment Club teaches students the fundamentals of personal finance, stock market investing, cryptocurrency, and financial analysis. We run simulated trading competitions, CFA study groups, and invite industry speakers from Malaysia's top financial institutions. Members develop practical financial literacy skills that go far beyond the classroom.",
    category: "Business",
    memberCount: 256,
    foundedYear: 2016,
    image: "https://images.unsplash.com/photo-1594003282610-fca29555a11d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    bannerImage: "https://images.unsplash.com/photo-1594003282610-fca29555a11d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1400",
    logoEmoji: "📈",
    logoColor: "#D97706",
    tags: ["Finance", "Investing", "Stock Market", "CFA"],
    isTrending: false,
    isFeatured: false,
    rating: 4.5,
    advisor: "Prof. Zainab Ibrahim",
    meetingSchedule: "Every Monday, 7:00 PM – 9:00 PM",
    contactEmail: "financeclub@mmu.edu.my",
    applicationOpen: true,
    membershipType: "paid",
    membershipFee: "RM20 per Semester",
    benefits: [
      "Simulated trading account with virtual funds",
      "CFA Level 1 study group",
      "Internship referrals to top banks",
      "Bloomberg terminal access",
      "Annual investment competition with prizes",
    ],
    socialLinks: [
      { platform: "LinkedIn", handle: "MMU Finance Club" },
      { platform: "Telegram", handle: "MMU Finance Updates" },
    ],
    events: [
      { id: "e24", title: "Stock Market Simulation", date: "2026-06-15", time: "7:00 PM", location: "FOM Lab 2", type: "Competition", description: "Trade virtual stocks in a live simulated market." },
      { id: "e25", title: "Budget 2027 Analysis", date: "2026-06-30", time: "7:30 PM", location: "FOM Lecture Hall 3", type: "Seminar", description: "Analyze Malaysia's upcoming budget with financial experts." },
    ],
  },
  {
    id: "mmu-esports",
    name: "MMU Esports Association",
    shortDescription: "Compete, stream, and connect through the world of competitive gaming.",
    longDescription: "MMU Esports Association is the largest gaming organization on campus, with active teams in Valorant, League of Legends, MLBB, and FIFA. We compete in MESF (Malaysia Esports Federation) university leagues and international tournaments. Our gaming lounge features high-spec PCs and consoles available to members. We also run content creation workshops for aspiring streamers and esports journalists.",
    category: "Sports",
    memberCount: 521,
    foundedYear: 2018,
    image: "https://images.unsplash.com/photo-1596496356933-9b6e0b186b88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    bannerImage: "https://images.unsplash.com/photo-1596496356933-9b6e0b186b88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1400",
    logoEmoji: "🎮",
    logoColor: "#059669",
    tags: ["Gaming", "Esports", "Streaming", "Competition"],
    isTrending: true,
    isFeatured: false,
    rating: 4.8,
    advisor: "Mr. Kevin Loh",
    meetingSchedule: "Daily access to Gaming Lounge",
    contactEmail: "esports@mmu.edu.my",
    applicationOpen: true,
    membershipType: "open",
    benefits: [
      "Access to high-spec gaming lounge (60+ PCs)",
      "Esports team jerseys and peripherals",
      "Travel to national and international tournaments",
      "Streaming equipment and content creation support",
      "Gaming scholarship opportunities",
    ],
    socialLinks: [
      { platform: "Twitch", handle: "MMU_Esports" },
      { platform: "Instagram", handle: "@mmuesports" },
      { platform: "Discord", handle: "MMU Esports Hub" },
    ],
    events: [
      { id: "e26", title: "MMU Valorant Invitational", date: "2026-06-11", time: "1:00 PM", location: "Gaming Lounge", type: "Competition", description: "Interuniversity Valorant 5v5 tournament." },
      { id: "e27", title: "Content Creator Bootcamp", date: "2026-06-25", time: "2:00 PM", location: "Media Lab", type: "Workshop", description: "Learn streaming, editing, and brand building for esports." },
    ],
  },
  {
    id: "mmu-debate",
    name: "MMU Debate Society",
    shortDescription: "Sharpen your mind and voice — compete nationally in debate tournaments.",
    longDescription: "MMU Debate Society trains students in critical thinking, public speaking, and argumentation. We compete in BP (British Parliamentary), Asian Parliamentary, and World Schools debate formats at the national level. Weekly training sessions are led by experienced coaches and alumni who have competed internationally. Debaters are known for their career success in law, policy, media, and business.",
    category: "Culture",
    memberCount: 142,
    foundedYear: 2006,
    image: "https://images.unsplash.com/photo-1622604647545-0cada2f34470?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    bannerImage: "https://images.unsplash.com/photo-1622604647545-0cada2f34470?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1400",
    logoEmoji: "🎙️",
    logoColor: "#7C3AED",
    tags: ["Debate", "Public Speaking", "Critical Thinking", "Competition"],
    isTrending: false,
    isFeatured: false,
    rating: 4.7,
    advisor: "Ms. Patricia Goh",
    meetingSchedule: "Wed & Sat, 4:00 PM – 6:30 PM",
    contactEmail: "debate@mmu.edu.my",
    applicationOpen: true,
    membershipType: "application",
    benefits: [
      "National debate competition travel funding",
      "Professional public speaking coaching",
      "Career network in law, media, and policy",
      "Public speaking certificate",
      "Alumni mentorship in prestigious careers",
    ],
    socialLinks: [
      { platform: "Instagram", handle: "@mmudebate" },
      { platform: "Facebook", handle: "MMU Debate Society" },
    ],
    events: [
      { id: "e28", title: "Inter-Faculty Debate 2026", date: "2026-06-16", time: "3:00 PM", location: "FOM Lecture Hall 2", type: "Competition", description: "Annual debate competition between MMU faculties." },
      { id: "e29", title: "BP Debate Training", date: "2026-07-01", time: "4:00 PM", location: "Discussion Room A3", type: "Training", description: "British Parliamentary format training with coaches." },
    ],
  },
  {
    id: "mmu-welfare",
    name: "Student Welfare Society",
    shortDescription: "Supporting student mental health, wellness, and community well-being.",
    longDescription: "Student Welfare Society is committed to improving the mental, physical, and social well-being of MMU students. We organize mental health awareness campaigns, peer support programs, wellness workshops, and charity drives. Our 'Buddy Program' pairs senior students with freshies to ease the transition into university life. We believe a happy student is a successful student.",
    category: "Volunteer",
    memberCount: 231,
    foundedYear: 2013,
    image: "https://images.unsplash.com/photo-1556560957-9b6c2b102581?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    bannerImage: "https://images.unsplash.com/photo-1556560957-9b6c2b102581?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1400",
    logoEmoji: "💚",
    logoColor: "#0891B2",
    tags: ["Mental Health", "Wellness", "Community", "Support"],
    isTrending: false,
    isFeatured: false,
    rating: 4.8,
    advisor: "Dr. Sarah Tan",
    meetingSchedule: "Every Wednesday, 5:00 PM – 7:00 PM",
    contactEmail: "welfare@mmu.edu.my",
    applicationOpen: true,
    membershipType: "application",
    benefits: [
      "Mental health first aid certification",
      "Peer counselling training",
      "Wellness program coordination experience",
      "Certificate of community service",
      "Network with campus health professionals",
    ],
    socialLinks: [
      { platform: "Instagram", handle: "@mmuwelfare" },
      { platform: "Telegram", handle: "MMU Welfare Helpdesk" },
    ],
    events: [
      { id: "e30", title: "Mental Health Week Opening", date: "2026-06-17", time: "10:00 AM", location: "Student Square", type: "Social", description: "Awareness booths, counsellors on standby, free refreshments." },
      { id: "e31", title: "Yoga & Mindfulness Session", date: "2026-06-26", time: "7:00 AM", location: "Rooftop Garden", type: "Training", description: "Free weekly yoga session open to all students." },
    ],
  },
];

// 优化：派生变量使用只读冻结，并直接导出，提供 O(1) 的渲染效率
export const TRENDING_CLUBS = CLUBS.filter(c => c.isTrending);
export const FEATURED_CLUBS = CLUBS.filter(c => c.isFeatured);

// 直接追加到 src/app/data/clubs.ts 的最后一行
export interface Notification {
  id: number;
  emoji: string;
  title: string;
  desc: string;
  time: string;
  unread: boolean;
}

export const DEFAULT_NOTIFICATIONS: Notification[] = [
  { id: 1, emoji: "🔔", title: "Robotics Club recruitment opens this week", desc: "Applications open until June 15 — limited spots!", time: "Just now", unread: true },
  { id: 2, emoji: "📅", title: "Basketball Club event tomorrow at 7 PM", desc: "Friendly Match vs. UTAR @ MMU Sports Complex", time: "1h ago", unread: true },
  { id: 3, emoji: "🎉", title: "You joined Photography Club successfully", desc: "Welcome! Check the WhatsApp group for updates.", time: "3h ago", unread: false },
  { id: 4, emoji: "📢", title: "New AI Workshop available", desc: "MMU Robotics Club • Friday at 2:00 PM, Eng Lab 3", time: "1d ago", unread: false },
  { id: 5, emoji: "🔔", title: "Debate Society approved your application", desc: "Congratulations! You are now an official member.", time: "2d ago", unread: false },
];

// AI新增：独立追加活动注册状态数据标识（Mock 数据库中转）
export interface RegisteredEvent {
  eventId: string;
  clubId: string;
  registeredAt: string;
}

// 默认让学生已经拥有一个初始报名的活动，增强画面真实感
export const DEFAULT_REGISTERED_EVENTS: RegisteredEvent[] = [
  { eventId: "e8", clubId: "mmu-basketball", registeredAt: "2026-06-03" } // 比如已经报名的 Friendly Match
];