import { motion } from 'framer-motion';

export default function Experience() {
  return (
    <section
      id="experience"
      className="min-h-screen flex items-center justify-center px-6 py-20"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl font-bold text-cyan-400 text-center mb-16">
          Experience
        </h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8 backdrop-blur-md"
        >
          <h3 className="text-3xl font-bold mb-3">Design Engineer</h3>

          <p className="text-cyan-400 mb-6">IPSCOM Returnable Packaging</p>

          <p className="text-gray-300 leading-8">
            Working as a Design Engineer while building expertise in Artificial
            Intelligence, Machine Learning, Data Science, Generative AI and Full
            Stack Development.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
