export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <h1 className="text-4xl font-bold tracking-tighter mb-8">
        Get In <span className="text-cyan-500">Touch</span>
      </h1>
      
      <div className="border border-zinc-800 bg-zinc-900/50 rounded-xl p-8">
        <form className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-2">
              Name
            </label>
            <input
              type="text"
              id="name"
              className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-lg focus:outline-none focus:border-cyan-500 transition-colors"
              placeholder="Your name"
            />
          </div>
          
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-lg focus:outline-none focus:border-cyan-500 transition-colors"
              placeholder="your@email.com"
            />
          </div>
          
          <div>
            <label htmlFor="message" className="block text-sm font-medium mb-2">
              Message
            </label>
            <textarea
              id="message"
              rows={6}
              className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-lg focus:outline-none focus:border-cyan-500 transition-colors resize-none"
              placeholder="Tell me about your project..."
            />
          </div>
          
          <button
            type="submit"
            className="w-full px-8 py-4 bg-cyan-500 text-black font-bold rounded-lg hover:bg-cyan-400 transition-colors"
          >
            Send Message
          </button>
        </form>
        
        <div className="mt-8 pt-8 border-t border-zinc-800">
          <h3 className="text-lg font-bold mb-4">Other Ways to Connect</h3>
          <div className="flex gap-4 text-zinc-400">
            <a href="#" className="hover:text-cyan-500 transition-colors">GitHub</a>
            <a href="#" className="hover:text-cyan-500 transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-cyan-500 transition-colors">Twitter</a>
          </div>
        </div>
      </div>
    </div>
  );
}
