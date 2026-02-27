import profile from "../assets/profile.jpg";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center px-6 bg-gradient-to-b from-black via-slate-900 to-black text-white">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        {/* Left Content */}
        <div>
          <motion.h1
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-6xl font-bold"
          >
            Welcome..! I'm <span className="text-cyan-400"> Jaya Shree</span>
          </motion.h1>

          <p className="mt-6 text-gray-300 text-lg leading-relaxed">
            Cyber Security Enthusiast| Web & Full-Stack Developer | App Dev Intern | Java • Python • SQL | Open to Work
          </p>

          <div className="mt-8">
  <a
    href="/Resume.pdf"
    download="Jayashree_Resume.pdf"
    className="bg-cyan-500 px-6 py-3 rounded-full hover:bg-cyan-400 transition"
  >
    Download Resume
  </a>
</div>
        </div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <img
            src={profile}
            alt="Profile"
            className="w-80 h-80 object-cover rounded-full border-4 border-cyan-400 shadow-lg shadow-cyan-500/50"
          />
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;