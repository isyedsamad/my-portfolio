export interface Principle {
  number: string;
  title: string;
  description: string;
  icon: "target" | "layers" | "users" | "rocket";
}

export const principlesData: Principle[] = [
  {
    number: "01",
    title: "Solve real problems",
    description:
      "Start with the problem, understand the people facing it, and build something that genuinely helps.",
    icon: "target",
  },
  {
    number: "02",
    title: "Think in systems",
    description:
      "Build with architecture, maintainability, and scalability in mind rather than chasing quick fixes.",
    icon: "layers",
  },
  {
    number: "03",
    title: "Build for people",
    description:
      "Prioritize usability and make complex software feel simple to the people who use it.",
    icon: "users",
  },
  {
    number: "04",
    title: "Ship and improve",
    description:
      "Turn ideas into working products, learn from real usage, and keep improving.",
    icon: "rocket",
  },
];
