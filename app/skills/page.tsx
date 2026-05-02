export default function SkillsPage() {
  const skills = [
    { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
    { category: "Animation", items: ["GSAP", "Framer Motion", "Three.js", "WebGL"] },
    { category: "Tools", items: ["Git", "Figma", "VS Code", "Vercel"] },
    { category: "Backend", items: ["Node.js", "Express", "PostgreSQL", "MongoDB"] },
  ];

  return (
    <div className="max-w-7xl mx-auto px-8 py-12">
      <h1 className="text-4xl font-bold tracking-tighter mb-8">
        Technical <span className="text-cyan-500">Skills</span>
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skills.map((skill) => (
          <div key={skill.category} className="border border-zinc-800 bg-zinc-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4 text-cyan-500">{skill.category}</h2>
            <ul className="space-y-2">
              {skill.items.map((item) => (
                <li key={item} className="text-zinc-400 flex items-center gap-2">
                  <span className="w-2 h-2 bg-cyan-500 rounded-full"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
