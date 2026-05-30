export default function Skills() {
  const skills = [
    'Python',
    'Machine Learning',
    'GenAI',
    'React',
    'SQL',
    'Power BI',
    'Tableau',
    'Git',
    'Firebase'
  ];

  return (
    <section className="min-h-screen flex items-center justify-center">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl font-bold text-cyan-400 text-center mb-12">
          Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {skills.map((skill) => (
            <div
              key={skill}
              className="bg-white/10 p-6 rounded-xl text-center border border-cyan-500/20"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}