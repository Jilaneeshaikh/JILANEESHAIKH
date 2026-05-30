import { motion } from 'framer-motion';

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center px-6 py-20"
    >
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold text-cyan-400 text-center mb-16"
        >
          About Me
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8 backdrop-blur-md"
          >
            <h3 className="text-3xl font-bold mb-6 text-white">My Journey</h3>

            <p className="text-gray-300 leading-8">
              I am currently working as a Design Engineer and transitioning into
              Artificial Intelligence, Machine Learning, Data Science and Full
              Stack Development.
            </p>

            <br />

            <p className="text-gray-300 leading-8">
              I have completed a Master's in Data Science and continue building
              real-world projects in GenAI, Machine Learning, Analytics and
              Cloud technologies.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8 backdrop-blur-md"
          >
            <h3 className="text-3xl font-bold mb-6 text-white">Career Goal</h3>

            <p className="text-gray-300 leading-8">
              My goal is to become an AI Engineer specializing in Machine
              Learning, Generative AI, Cloud Computing and Intelligent
              Automation.
            </p>

            <br />

            <p className="text-gray-300 leading-8">
              I enjoy solving business problems through data, automation and
              modern web technologies.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mt-12">
          <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-2xl p-6 text-center">
            <h3 className="text-cyan-400 text-3xl font-bold">5+</h3>
            <p className="text-gray-300 mt-2">Technologies</p>
          </div>

          <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-2xl p-6 text-center">
            <h3 className="text-cyan-400 text-3xl font-bold">ML</h3>
            <p className="text-gray-300 mt-2">Learning Journey</p>
          </div>

          <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-2xl p-6 text-center">
            <h3 className="text-cyan-400 text-3xl font-bold">GenAI</h3>
            <p className="text-gray-300 mt-2">Projects</p>
          </div>

          <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-2xl p-6 text-center">
            <h3 className="text-cyan-400 text-3xl font-bold">DS</h3>
            <p className="text-gray-300 mt-2">Master's Degree</p>
          </div>
        </div>
      </div>
    </section>
  );
}
