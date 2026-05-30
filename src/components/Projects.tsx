export default function Projects() {
  return (
    <section className="min-h-screen flex items-center justify-center">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-cyan-400 text-center mb-12">
          Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white/10 p-6 rounded-xl">
            <h3 className="text-2xl font-bold mb-3">Resume Analyzer</h3>

            <p className="text-gray-300">AI powered resume analysis system.</p>
          </div>

          <div className="bg-white/10 p-6 rounded-xl">
            <h3 className="text-2xl font-bold mb-3">ML Dashboard</h3>

            <p className="text-gray-300">
              Machine learning prediction dashboard.
            </p>
          </div>

          <div className="bg-white/10 p-6 rounded-xl">
            <h3 className="text-2xl font-bold mb-3">Portfolio Website</h3>

            <p className="text-gray-300">Modern React portfolio.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
