export default function ProjectsPage() {
  const projects = [
    {
      title: "Interactive Map System",
      description: "Real-time collaborative mapping tool with custom annotations",
      tech: "React, Next.js, Konva.js",
    },
    {
      title: "3D Product Showcase",
      description: "Immersive product visualization with WebGL",
      tech: "Three.js, React Three Fiber",
    },
    {
      title: "Agency Portfolio",
      description: "Award-winning creative agency website",
      tech: "Next.js, GSAP, Tailwind",
    },
    {
      title: "E-commerce Platform",
      description: "Full-stack shopping experience with payment integration",
      tech: "Next.js, Stripe, PostgreSQL",
    },
    {
      title: "Dashboard Analytics",
      description: "Real-time data visualization dashboard",
      tech: "React, D3.js, Node.js",
    },
    {
      title: "Mobile App Landing",
      description: "High-converting landing page with animations",
      tech: "Next.js, Framer Motion",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-8 py-12">
      <h1 className="text-4xl font-bold tracking-tighter mb-8">
        Featured <span className="text-cyan-500">Projects</span>
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div 
            key={project.title}
            className="h-64 border border-zinc-800 bg-zinc-900/50 rounded-xl p-6 hover:border-cyan-500/50 transition-colors cursor-pointer"
          >
            <h2 className="text-xl font-bold mb-2">{project.title}</h2>
            <p className="text-sm text-zinc-400 mb-4">{project.description}</p>
            <div className="mt-auto">
              <p className="text-xs text-cyan-500">{project.tech}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
