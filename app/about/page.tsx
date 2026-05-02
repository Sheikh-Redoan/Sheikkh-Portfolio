export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-8 py-12">
      <h1 className="text-4xl font-bold tracking-tighter mb-8">
        About <span className="text-cyan-500">Me</span>
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-bold mb-4">Who I Am</h2>
          <p className="text-zinc-400 leading-relaxed mb-4">
            I'm a frontend developer passionate about creating immersive digital experiences 
            that blend cutting-edge technology with thoughtful design.
          </p>
          <p className="text-zinc-400 leading-relaxed">
            With expertise in modern web technologies, I specialize in building scalable, 
            performant applications that push the boundaries of what's possible on the web.
          </p>
        </div>
        
        <div className="border border-zinc-800 bg-zinc-900/50 rounded-xl p-6">
          <h3 className="text-xl font-bold mb-4">Quick Facts</h3>
          <ul className="space-y-2 text-zinc-400">
            <li>🎯 Focus: Frontend Development</li>
            <li>💼 Experience: 5+ Years</li>
            <li>🌍 Location: Remote</li>
            <li>📧 Available for freelance</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
