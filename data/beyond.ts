export interface BeyondEntry {
  id: string;
  number: string;
  type: "EXPERIENCE" | "ACHIEVEMENT";
  title: string;
  organization: string;
  description: string;
  meta: string;
  tags: string[];
}

export const beyondData: BeyondEntry[] = [
  {
    id: "placement-coordinator",
    number: "01",
    type: "EXPERIENCE",
    title: "Student Placement Coordinator",
    organization: "Manipal University Jaipur",
    description:
      "Coordinate placement communication among students, the placement cell, and recruiters while supporting drive registrations and placement-drive execution.",
    meta: "AUG 2026 – PRESENT",
    tags: ["Placement Cell", "Recruiter Relations", "Drive Execution"],
  },
  {
    id: "ism-internship",
    number: "02",
    type: "EXPERIENCE",
    title: "Software Development Intern",
    organization: "Institute of System Management",
    description:
      "Mentored 250+ students in C and Java through hands-on lab sessions, and deployed a full-stack Android & Web Attendance Management System reducing administrative effort by 70%.",
    meta: "MAY – JUL 2025",
    tags: ["250+ Mentored", "C & Java", "Android + Web", "70% Effort Saved"],
  },
  {
    id: "student-excellence",
    number: "03",
    type: "ACHIEVEMENT",
    title: "Certificate of Student Excellence",
    organization: "Manipal University Jaipur",
    description:
      "Awarded the Certificate of Student Excellence by Manipal University Jaipur for outstanding academic performance.",
    meta: "JAN 2026",
    tags: ["Academic Excellence", "MUJ", "9.45 / 10 CGPA"],
  },
  {
    id: "hackathon-runner-up",
    number: "04",
    type: "ACHIEVEMENT",
    title: "Hackathon Runner-Up",
    organization: "Make-it or Fake-it Hackathon",
    description:
      "Built IndiaMART Reimagined, a Smart B2B Marketplace concept and working prototype, earning Runner-Up honors.",
    meta: "RUNNER-UP",
    tags: ["IndiaMART Reimagined", "Smart B2B", "Prototype"],
  },
  {
    id: "deans-list",
    number: "05",
    type: "ACHIEVEMENT",
    title: "Dean's List - 5 Consecutive Semesters",
    organization: "Manipal University Jaipur",
    description:
      "Named to the Dean's List for academic distinction across the 1st, 2nd, 3rd, 4th and 5th semesters of B.Tech CSE.",
    meta: "SEM 1 - SEM 5",
    tags: ["1st Semester", "2nd Semester", "3rd Semester", "4th Semester", "5th Semester"],
  },
];
