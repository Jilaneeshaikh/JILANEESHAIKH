import { Typewriter } from 'react-simple-typewriter';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaDownload } from 'react-icons/fa';

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden px-6 pt-32"
    >
      {/* Background Glow Effects */}

      <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/20 blur-3xl rounded-full"></div>

      <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-500/20 blur-3xl rounded-full"></div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* LEFT SIDE */}

        <div>
          <motion.p
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-cyan-400 text-xl font-semibold mb-4"
          >
            👋 Hello, I'm
          </motion.p>

          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-7xl font-bold leading-tight mb-6"
          >
            Jilanee
            <span className="text-cyan-400"> Shaikh</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-2xl md:text-4xl font-semibold text-gray-300 mb-8"
          >
            <Typewriter
              words={[
                'AI Engineer',
                'Machine Learning Enthusiast',
                'GenAI Developer',
                'Data Scientist',
                'Full Stack Developer',
                'Automation Builder',
              ]}
              loop={true}
              cursor
              cursorStyle="|"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-lg text-gray-400 leading-8 mb-10"
          >
            Design Engineer transitioning into Artificial Intelligence, Machine
            Learning, Generative AI and Full Stack Development. Passionate about
            building intelligent applications, automation solutions and
            data-driven products that solve real-world business problems.
          </motion.p>

          {/* BUTTONS */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="flex flex-wrap gap-4 mb-10"
          >
            <a
              href="#projects"
              className="bg-cyan-500 hover:bg-cyan-400 text-black px-8 py-4 rounded-xl font-bold transition"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="border border-cyan-500 hover:bg-cyan-500 hover:text-black px-8 py-4 rounded-xl font-bold transition"
            >
              Contact Me
            </a>

            <a
              href="#"
              className="border border-white/20 hover:border-cyan-400 px-8 py-4 rounded-xl flex items-center gap-2 transition"
            >
              <FaDownload />
              Resume
            </a>
          </motion.div>

          {/* SOCIALS */}

          <div className="flex gap-6 text-3xl">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>

        {/* RIGHT SIDE */}

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-cyan-500/20 blur-3xl rounded-full"></div>

            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600"
              alt="Profile"
              className="relative w-80 h-80 object-cover rounded-full border-4 border-cyan-500 shadow-2xl"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
