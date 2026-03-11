export const hero = {
  name: "Devapriyan S",
  title: "Fullstack Developer",
  class: "Code Wizard",
  level: 1,
  xp: 1500,
  xpMax: 5000,
  hp: 100,
  hpMax: 100,
  github: "https://github.com/DevaPriyan17",
  bio: "A motivated fullstack developer on a quest to build powerful AI-powered applications. Currently leveling up at Counton AI PVT.",
  currentGuild: "Counton AI PVT",
  experienceMonths: 1.5,
}

export const skills = [
  { name: "Python",      category: "backend",  stars: 4, icon: "🐍" },
  { name: "FastAPI",     category: "backend",  stars: 4, icon: "⚡" },
  { name: "Flask",       category: "backend",  stars: 3, icon: "🌶️" },
  { name: "JavaScript",  category: "frontend", stars: 3, icon: "🟨" },
  { name: "React",       category: "frontend", stars: 2, icon: "⚛️" },
  { name: "HTML & CSS",  category: "frontend", stars: 4, icon: "🎨" },
  { name: "PostgreSQL",  category: "database", stars: 3, icon: "🐘" },
  { name: "Supabase",    category: "database", stars: 3, icon: "⚡" },
  { name: "SQL",         category: "database", stars: 3, icon: "📊" },
  { name: "Docker",      category: "devops",   stars: 3, icon: "🐳" },
  { name: "Linux OS",    category: "devops",   stars: 2, icon: "🐧" },
  { name: "Claude AI",   category: "ai",       stars: 4, icon: "🤖" },
  { name: "ML & AI",     category: "ai",       stars: 2, icon: "🧠" },
  { name: "Java",        category: "backend",  stars: 3, icon: "☕" },
]

export const skillCategories = [
  { id: "all",      label: "All Skills",  icon: "⚔️" },
  { id: "backend",  label: "Backend",     icon: "🛡️" },
  { id: "frontend", label: "Frontend",    icon: "✨" },
  { id: "database", label: "Database",    icon: "📦" },
  { id: "devops",   label: "DevOps",      icon: "🔧" },
  { id: "ai",       label: "AI & ML",     icon: "🧠" },
]

export const quests = [
  {
    id: 1,
    title: "Notegenious AI",
    subtitle: "AI-Powered Note Generator",
    status: "completed",
    difficulty: "Epic",
    description:
      "Built an AI-powered note generation application using Claude AI. Users can generate structured notes on any topic instantly.",
    tech: ["Python", "Claude AI", "FastAPI", "React"],
    xpReward: 500,
    github: "https://github.com/DevaPriyan17",
    lore: "A legendary artifact that turns any scroll of knowledge into perfectly structured notes.",
  },
]

export const journey = [
  {
    id: 1,
    type: "work",
    title: "Software Developer",
    organization: "Counton AI PVT",
    duration: "Feb 2026 — Present (1.5 months)",
    description:
      "Currently on an active quest at Counton AI — building intelligent applications and leveling up in real-world software craftsmanship.",
    icon: "⚔️",
    badge: "Active Quest",
  },
  {
    id: 2,
    type: "education",
    title: "B.E. Electronics & Communication Engineering",
    organization: "Sri Shakthi Institute of Engineering and Technology",
    duration: "2021 — 2025",
    description:
      "Graduated with CGPA 7.4. Mastered the fundamentals of engineering and began the coding journey.",
    icon: "🎓",
    badge: "Completed",
  },
]
