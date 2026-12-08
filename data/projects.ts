export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectGalleryItem {
  src?: string;
  label: string;
  caption: string;
}

export interface ProjectCaseStudySection {
  title: string;
  content: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  slug: string;
  name: string;
  namePrimary: string;
  nameAccent: string;
  shortName: string;
  iconCode: string;
  category: string;
  description: string;
  longDescription: string;
  accentColor: string;
  surfaceTint: string;
  logo?: string;
  logoFullBleed?: boolean;
  heroImage?: string;
  galleryImages: ProjectGalleryItem[];
  technologies: string[];
  status: string;
  featured: boolean;
  displayOrder: number;
  features: string[];
  metrics: ProjectMetric[];
  externalLinks: ProjectLink[];
  caseStudySections: ProjectCaseStudySection[];
  isConfigurablePlaceholder?: boolean;
}

export const projectsData: Project[] = [
  {
    id: "manipal-exam-portal",
    slug: "manipal-exam-portal",
    name: "Manipal Exam Portal",
    namePrimary: "Exam Portal - ",
    nameAccent: "Manipal Jaipur",
    shortName: "Manipal Exam Portal",
    iconCode: "MEP",
    category: "UNIVERSITY EXAMINATION MANAGEMENT SYSTEM",
    description:
      "An end-to-end examination operations platform used by CSE Department of Manipal University Jaipur, automating scheduling, 35,000+ student-seat allocations, Redis-cached lookups, and faculty duties.",
    longDescription:
      "An examination management platform engineered for the CSE Department and multi-department exam cycles at Manipal University Jaipur, integrating conflict-aware scheduling, capacity-aware seating allocation, Redis caching, and faculty duty workflows.",
    accentColor: "#9aa9ffff",
    surfaceTint: "#16243D",
    logo: "/projects/manipal-exam/logo.png",
    logoFullBleed: false,
    heroImage: "/projects/manipal-exam/01.png",
    galleryImages: [
      {
        src: "/projects/manipal-exam/05.png",
        label: "MAIN ADMINISTRATIVE DASHBOARD",
        caption: "Centralized control surface for examination cycles, schedules, and department status.",
      },
      {
        src: "/projects/manipal-exam/03.png",
        label: "REDIS-CACHED STUDENT LOOKUP",
        caption: "High-concurrency student lookup serving 90,000+ searches for exam dates, rooms, and seats.",
      },
      {
        src: "/projects/manipal-exam/04.png",
        label: "CAPACITY-AWARE ROOM & SEATING ALLOCATION",
        caption: "Automated student-seat allocations cutting manual allocation time by 75% across 100+ rooms daily.",
      },
      {
        src: "/projects/manipal-exam/06.png",
        label: "FACULTY DUTY & RELIEVER PORTAL",
        caption: "Automated invigilator and reliever assignment for 230+ faculty members and 1,655 duties.",
      },
      {
        src: "/projects/manipal-exam/02.png",
        label: "EXAM SLOT OPTIMIZER & SCHEDULING",
        caption: "Conflict-free schedule generation with minimized slot utilization and drag-and-drop management.",
      },
      {
        src: "/projects/manipal-exam/07.png",
        label: "EXAMINATION ANALYTICS & REPORTS",
        caption: "Department-level reporting, room utilization, and attendance tracking.",
      },
    ],
    technologies: ["Next.js", "TypeScript", "Firestore", "Redis"],
    status: "USED BY MANIPAL UNIVERSITY",
    featured: true,
    displayOrder: 1,
    features: [
      "Conflict-free Exam Slot Optimizer",
      "Capacity-aware room and seating allocation",
      "Redis caching for fast student-search results",
      "Drag-and-drop examination management",
      "Automated invigilator and reliever assignment",
      "Faculty leave and reliever management",
      "Student schedule and seating lookup",
      "Attendance management",
      "Administrative portals and analytics",
      "Multi-department examination coordination",
    ],
    metrics: [
      { label: "STUDENTS SERVED", value: "8,000+" },
      { label: "DEPARTMENTS", value: "06" },
      { label: "COURSE REGISTRATION", value: "35,000+" },
      { label: "STUDENT SEARCHES", value: "90,000+" },
      { label: "FACULTY MEMBERS", value: "230+" },
      { label: "FACULTY DUTIES", value: "1,650+" },
      { label: "ROOMS PER DAY", value: "100+" },
      { label: "TIME SAVED", value: "75%" },
    ],
    externalLinks: [
      { label: "LIVE SITE", href: "https://mujexamscse.com/" },
    ],
    caseStudySections: [
      {
        title: "The Problem",
        content:
          "Coordinating university-wide examinations across six departments requires synchronizing thousands of student registrations, over a hundred rooms per day, and hundreds of faculty invigilation duties without scheduling collisions or manual spreadsheet bottlenecks.",
      },
      {
        title: "Approach & Architecture",
        content:
          "Built a unified Next.js and TypeScript platform backed by Firestore and Redis caching. Engineered an Exam Slot Optimizer for conflict-free schedules with minimized slot utilization, capacity-aware seating allocation reducing manual allocation time by 75%, automated invigilator/reliever assignment, and fast student search.",
      },
      {
        title: "Impact",
        content:
          "Live in institutional use at Manipal University Jaipur, generating 35,000+ student-seat allocations across six departments, supporting 8,000+ students, 90,000+ searches, 230+ faculty members, and 1,655 coordinated faculty duties.",
      },
    ],
  },
  {
    id: "appitor",
    slug: "appitor",
    name: "Appitor",
    namePrimary: "Appitor - ",
    nameAccent: "School ERP",
    shortName: "Appitor",
    iconCode: "APP",
    category: "ERP-BASED SCHOOL MANAGEMENT SYSTEM",
    description:
      "A multi-role School ERP adopted by 5+ schools and 3,200+ students and staff, featuring 20+ modules across a Next.js web dashboard and React Native mobile app.",
    longDescription:
      "Founded and engineered a multi-role School ERP ecosystem connecting school administration, teachers, students, and parents through Role-Based Access Control (RBAC) across a Next.js web dashboard and React Native mobile application.",
    accentColor: "#E45011",
    surfaceTint: "#33170B",
    logo: "/projects/appitor/logo.png",
    logoFullBleed: false,
    heroImage: "/projects/appitor/01.png",
    galleryImages: [
      {
        src: "/projects/appitor/03.png",
        label: "NEXT.JS ADMINISTRATIVE DASHBOARD",
        caption: "Multi-role RBAC control center for school administrators and staff.",
      },
      {
        src: "/projects/appitor/04.png",
        label: "REACT NATIVE MOBILE APPLICATION",
        caption: "Connected mobile experience for teachers, students, and parents.",
      },
      // {
      //   src: "/projects/appitor/03.png",
      //   label: "20+ ACADEMIC & OPERATIONAL MODULES",
      //   caption: "Academics, attendance, payroll, fees, timetable, examinations, and FCM notifications.",
      // },
    ],
    technologies: ["Next.js", "TypeScript", "React Native", "Firebase"],
    status: "LIVE · 5+ SCHOOLS",
    featured: true,
    displayOrder: 2,
    features: [
      "Role-Based Access Control (Admin, Teacher, Student, Parent)",
      "20+ modules: academics, attendance, payroll, fees, timetable, exams",
      "Next.js and TypeScript web dashboard",
      "React Native mobile application",
      "Firebase backend and FCM push notifications",
      "Automated recurring administrative workflows",
    ],
    metrics: [
      { label: "SCHOOLS ADOPTED", value: "05+" },
      { label: "STUDENTS & STAFF", value: "3,200+" },
      { label: "ERP MODULES", value: "20+" },
      { label: "RBAC ROLES", value: "05+" },
    ],
    externalLinks: [
      { label: "LIVE SITE", href: "https://appitor.vercel.app/" },
      { label: "GITHUB (WEB)", href: "https://github.com/isyedsamad/appitor" },
      { label: "GITHUB (MOBILE)", href: "https://github.com/isyedsamad/appitor-mobile" },
    ],
    caseStudySections: [
      {
        title: "The Problem",
        content:
          "Schools often rely on fragmented tools or manual registers for daily academic, fee, payroll, and attendance coordination across administrators, teachers, students, and parents.",
      },
      {
        title: "Approach & Implementation",
        content:
          "Founded and engineered Appitor as a multi-role School ERP with Role-Based Access Control (RBAC) across a Next.js web dashboard and React Native mobile application, implementing 20+ modules powered by Firebase and FCM.",
      },
      {
        title: "Adoption",
        content:
          "Live across 5+ schools, supporting 3,200+ students and staff across administrative, academic, and operational workflows.",
      },
    ],
  },
  {
    id: "vidify",
    slug: "vidify",
    name: "Vidify",
    namePrimary: "Vidify - ",
    nameAccent: "Video Player",
    shortName: "Vidify",
    iconCode: "VID",
    category: "ANDROID MEDIA PLAYER",
    description:
      "An Android media player with 30,000+ organic downloads and a 4.4 Play Store rating, built for smooth offline playback and gesture-driven viewing.",
    longDescription:
      "Developed, published, and maintained an Android media player reaching 30K+ organic downloads with a 4.4 average Play Store rating, featuring gesture-based playback controls, online subtitles, audio equalizer, and playback-speed control.",
    accentColor: "#bab755ff",
    surfaceTint: "#22183B",
    logo: "/projects/vidify/logo.png",
    logoFullBleed: true,
    heroImage: "/projects/vidify/01.png",
    galleryImages: [
      // {
      //   src: "/projects/vidify/01.png",
      //   label: "VIDEO PLAYER & GESTURE CONTROLS",
      //   caption: "Smooth offline HD/4K playback with gesture-based brightness, volume, and seek controls.",
      // },
      {
        src: "/projects/vidify/02.png",
        label: "MEDIA LIBRARY & CUSTOMIZATION",
        caption: "Multiple playback layouts with MKV/MP4 support, audio equalizer, and subtitle search.",
      },
      {
        src: "/projects/vidify/03.png",
        label: "EQUALIZER, SUBTITLES & SLEEP TIMER",
        caption: "Online subtitle search, built-in audio equalizer, playback-speed control, and sleep timer.",
      },
    ],
    technologies: ["Kotlin", "Android Studio", "XML", "AdMob"],
    status: "PLAY STORE LIVE",
    featured: true,
    displayOrder: 3,
    features: [
      "Offline HD and 4K playback (MKV & MP4)",
      "Gesture-based playback controls",
      "Online subtitle search and sync",
      "Audio equalizer and playback-speed control",
      "Sleep timer and picture-in-picture",
      "Multiple playback layouts",
      "Rewarded advertising for temporary ad-free playback",
      "Native advertising integration",
    ],
    metrics: [
      { label: "ORGANIC DOWNLOADS", value: "30K+" },
      { label: "PLAY STORE RATING", value: "4.5 ★" },
      { label: "CORE STACK", value: "Kotlin" },
    ],
    externalLinks: [
      {
        label: "GOOGLE PLAY",
        href: "https://play.google.com/store/apps/details?id=com.welet.vidify",
      },
      { label: "GITHUB", href: "https://github.com/isyedsamad/vidify" },
    ],
    caseStudySections: [
      {
        title: "The Problem",
        content:
          "Mobile users watching local MKV and MP4 media files need reliable offline playback, responsive gesture controls, and subtitle/audio customization without bloated interfaces.",
      },
      {
        title: "Approach & Implementation",
        content:
          "Engineered Vidify in Kotlin using Android Studio and XML with gesture-based playback controls, online subtitles, an integrated audio equalizer, playback-speed control, sleep timer, picture-in-picture, and balanced AdMob monetization.",
      },
      {
        title: "Reach",
        content:
          "Live on Google Play with 30K+ organic downloads and a 4.5 average Play Store rating.",
      },
    ],
  },
  {
    id: "sanket",
    slug: "sanket",
    name: "Sanket",
    namePrimary: "Sanket - ",
    nameAccent: "Offline SOS",
    shortName: "Sanket",
    iconCode: "SNK",
    category: "OFFLINE EMERGENCY COMMUNICATION APP",
    description:
      "An offline emergency communication system using Bluetooth Mesh and Google Nearby Connections API for peer-to-peer SOS without internet connectivity.",
    longDescription:
      "Engineered an offline emergency communication system for Android using Bluetooth Mesh and Google Nearby Connections API to enable decentralized peer-to-peer SOS alerts, offline live-location sharing, and map-based rescue coordination.",
    accentColor: "#E11D48",
    surfaceTint: "#30121B",
    logo: "/projects/sanket/logo.png",
    logoFullBleed: true,
    heroImage: "/projects/sanket/01.png",
    galleryImages: [
      {
        src: "/projects/sanket/01.png",
        label: "DECENTRALIZED PEER MESH",
        caption: "Bluetooth Mesh and Nearby Connections discovery without cellular or internet access.",
      },
      {
        src: "/projects/sanket/02.png",
        label: "SOS ALERTS & LIVE LOCATION",
        caption: "Offline emergency SOS broadcasting and peer-to-peer location sharing.",
      },
      {
        src: "/projects/sanket/04.png",
        label: "MAP-BASED RESCUE COORDINATION",
        caption: "Visual coordination interface for locating peers and relaying emergency signals.",
      },
      {
        src: "/projects/sanket/03.png",
        label: "OFFLINE PEER MESSAGING",
        caption: "Resilient peer-to-peer emergency messaging across nearby devices.",
      },
    ],
    technologies: ["Android", "Bluetooth Mesh", "Nearby Connections API"],
    status: "ENGINEERED / ANDROID",
    featured: true,
    displayOrder: 4,
    features: [
      "Peer-to-peer SOS messaging without cellular or internet",
      "Bluetooth Mesh multi-hop relay architecture",
      "Google Nearby Connections API integration",
      "Emergency SOS alert broadcasting",
      "Offline live-location sharing",
      "Map-based rescue coordination",
      "Decentralized peer connectivity",
    ],
    metrics: [
      { label: "CELLULAR REQUIRED", value: "0%" },
      { label: "TOPOLOGY", value: "P2P Mesh" },
      { label: "CORE CAPABILITY", value: "SOS + Maps" },
    ],
    externalLinks: [
      { label: "GITHUB", href: "https://github.com/isyedsamad/sanket-app" },
    ],
    caseStudySections: [
      {
        title: "The Problem",
        content:
          "During natural disasters, remote expeditions, or network blackouts, cellular and internet infrastructure often fail when emergency coordination is needed most.",
      },
      {
        title: "Approach & Implementation",
        content:
          "Engineered Sanket on Android combining Bluetooth Mesh and Google Nearby Connections API to form a decentralized peer-to-peer network capable of relaying SOS alerts, sharing offline live locations, and coordinating rescues on a map interface.",
      },
      {
        title: "Capabilities",
        content:
          "Delivers resilient, zero-internet peer discovery, SOS alert propagation, and map-based rescue coordination.",
      },
    ],
  },
];

export function getSortedProjects(): Project[] {
  return [...projectsData].sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projectsData.find((project) => project.slug === slug);
}
