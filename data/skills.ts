export interface SkillItem {
  name: string;
  icon?: string;
  lucideIcon?: "network" | "boxes" | "shield";
}

export interface SkillDomain {
  id: string;
  number: string;
  title: string;
  items: SkillItem[];
}

export const skillDomains: SkillDomain[] = [
  {
    id: "web",
    number: "01",
    title: "Full-Stack Web",
    items: [
      { name: "Next.js", icon: "/tech-stack/nextjs2.png" },
      { name: "React", icon: "/tech-stack/react.png" },
      { name: "TypeScript", icon: "/tech-stack/typescript.png" },
      { name: "JavaScript", icon: "/tech-stack/js.png" },
      { name: "Tailwind CSS", icon: "/tech-stack/tailwindcss.png" },
    ],
  },
  {
    id: "backend",
    number: "02",
    title: "Backend & Databases",
    items: [
      { name: "Node.js", icon: "/tech-stack/nodejs.png" },
      { name: "Spring Boot", icon: "/tech-stack/spring-boot.png" },
      { name: "PostgreSQL", icon: "/tech-stack/postgresql.png" },
      { name: "MongoDB", icon: "/tech-stack/mongodb.png" },
      { name: "Redis", icon: "/tech-stack/redis.png" },
      { name: "Firebase", icon: "/tech-stack/firebase.png" },
    ],
  },
  {
    id: "mobile",
    number: "03",
    title: "Mobile Engineering",
    items: [
      { name: "Kotlin", icon: "/tech-stack/kotlin.png" },
      { name: "Android", icon: "/tech-stack/android.png" },
      { name: "Java", icon: "/tech-stack/java.png" },
      { name: "Expo", icon: "/tech-stack/expo-go.png" },
      { name: "React Native", icon: "/tech-stack/react.png" },
    ],
  },
  {
    id: "systems",
    number: "04",
    title: "Systems & Tooling",
    items: [
      { name: "System Design", lucideIcon: "network" },
      { name: "Object-Oriented Programming", lucideIcon: "boxes" },
      { name: "Git", icon: "/tech-stack/git.png" },
      { name: "Docker", icon: "/tech-stack/docker.png" },
      { name: "Postman", icon: "/tech-stack/postman.png" },
      { name: "Figma", icon: "/tech-stack/figma.png" },
      { name: "Role-Based Access Control", lucideIcon: "shield" },
    ],
  },
];

export interface TechStackIcon {
  name: string;
  src: string;
}

export const techStackIcons: TechStackIcon[] = [
  { name: "Next.js", src: "/tech-stack/nextjs2.png" },
  { name: "React", src: "/tech-stack/react.png" },
  { name: "TypeScript", src: "/tech-stack/typescript.png" },
  { name: "JavaScript", src: "/tech-stack/js.png" },
  { name: "Tailwind CSS", src: "/tech-stack/tailwindcss.png" },
  { name: "Node.js", src: "/tech-stack/nodejs.png" },
  { name: "Spring Boot", src: "/tech-stack/spring-boot.png" },
  { name: "Java", src: "/tech-stack/java.png" },
  { name: "Kotlin", src: "/tech-stack/kotlin.png" },
  { name: "Android", src: "/tech-stack/android.png" },
  { name: "Expo", src: "/tech-stack/expo-go.png" },
  { name: "Python", src: "/tech-stack/python.png" },
  { name: "PHP", src: "/tech-stack/php.png" },
  { name: "HTML5", src: "/tech-stack/html5.png" },
  { name: "CSS3", src: "/tech-stack/css3.png" },
  { name: "Firebase", src: "/tech-stack/firebase.png" },
  { name: "Supabase", src: "/tech-stack/supabase.png" },
  { name: "PostgreSQL", src: "/tech-stack/postgresql.png" },
  { name: "MongoDB", src: "/tech-stack/mongodb.png" },
  { name: "MySQL", src: "/tech-stack/mysql.png" },
  { name: "Redis", src: "/tech-stack/redis.png" },
  { name: "Docker", src: "/tech-stack/docker.png" },
  { name: "Kubernetes", src: "/tech-stack/Kubernetes.png" },
  { name: "Hugging Face", src: "/tech-stack/huggingface.png" },
  { name: "Git", src: "/tech-stack/git.png" },
  { name: "Figma", src: "/tech-stack/figma.png" },
  { name: "Postman", src: "/tech-stack/postman.png" },
  { name: "npm", src: "/tech-stack/npm.png" },
  { name: "Notion", src: "/tech-stack/notion.png" },
];
