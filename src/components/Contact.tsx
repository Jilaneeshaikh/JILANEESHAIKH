import {
  FaPhone,
  FaEnvelope,
  FaWhatsapp,
  FaLinkedin,
  FaGithub,
} from 'react-icons/fa';

export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen flex items-center justify-center px-6 py-20"
    >
      <div className="max-w-5xl mx-auto w-full text-center">
        <h2 className="text-5xl font-bold text-cyan-400 mb-6">
          Contact Me
        </h2>

        <p className="text-xl text-gray-300 mb-16">
          Let's connect and build something amazing together.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Mobile */}
          <a
            href="tel:+918208762904"
            className="bg-white/5 border border-cyan-500/20 rounded-2xl p-8 hover:border-cyan-400 transition"
          >
            <FaPhone className="text-4xl text-cyan-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Mobile</h3>
            <p className="text-gray-300">+91 8208762904</p>
          </a>

          {/* Email */}
          <a
            href="mailto:jilanee@yahoo.com"
            className="bg-white/5 border border-cyan-500/20 rounded-2xl p-8 hover:border-cyan-400 transition"
          >
            <FaEnvelope className="text-4xl text-cyan-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Email</h3>
            <p className="text-gray-300">
              yourmail@gmail.com
            </p>
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/918208762904"
            target="_blank"
            rel="noreferrer"
            className="bg-white/5 border border-cyan-500/20 rounded-2xl p-8 hover:border-cyan-400 transition"
          >
            <FaWhatsapp className="text-4xl text-cyan-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">WhatsApp</h3>
            <p className="text-gray-300">
              +91 8208762904
            </p>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/jilanee-shaikh-56907117b"
            target="_blank"
            rel="noreferrer"
            className="bg-white/5 border border-cyan-500/20 rounded-2xl p-8 hover:border-cyan-400 transition"
          >
            <FaLinkedin className="text-4xl text-cyan-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">LinkedIn</h3>
            <p className="text-gray-300">View Profile</p>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/Jilaneeshaikh"
            target="_blank"
            rel="noreferrer"
            className="bg-white/5 border border-cyan-500/20 rounded-2xl p-8 hover:border-cyan-400 transition"
          >
            <FaGithub className="text-4xl text-cyan-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">GitHub</h3>
            <p className="text-gray-300">View Projects</p>
          </a>

          {/* Location */}
          <div className="bg-white/5 border border-cyan-500/20 rounded-2xl p-8">
            <h3 className="text-xl font-bold mb-2 text-cyan-400">
              Location
            </h3>
            <p className="text-gray-300">
              Pune, Maharashtra, India
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}