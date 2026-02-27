import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
      className="py-24 px-6 bg-gradient-to-b from-black via-slate-900 to-black text-white"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="text-cyan-400">Me</span>
          </h2>

          <p className="text-gray-300 leading-relaxed text-lg">
            I am a motivated final-year 
            <span className="text-cyan-400 font-semibold"> Computer Science Engineering </span>
            student specializing in 
            <span className="text-cyan-400 font-semibold"> Cyber Security</span>.  

            I have hands-on experience in 
            <span className="text-cyan-400 font-semibold"> Web, Full Stack & App Development </span>, 
            Java, Python, SQL, and secure system design.

            I am passionate about continuous learning and currently seeking opportunities to grow as a
            <span className="text-cyan-400 font-semibold"> software developer  </span>
           or <span className="text-cyan-400 font-semibold">cybersecurity professional.</span>
          </p>
        </motion.div>

        {/* Right Glass Card */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white/5 backdrop-blur-md border border-cyan-400/20 
                     p-8 rounded-2xl shadow-lg shadow-cyan-500/10"
        >
          <h3 className="text-xl font-semibold text-cyan-400 mb-4">
            Quick Highlights
          </h3>

          <ul className="space-y-3 text-gray-300">
            <li>✔ 4+ Internship Experiences</li>
            <li>✔ Cyber Security & Ethical Hacking Exposure</li>
            <li>✔ Web & Full Stack Development Intern</li>
            <li>✔ Android App Development </li>
            <li>✔ Strong Problem Solving & Secure Coding Practices</li>
          </ul>
        </motion.div>

      </div>
    </section>
  );
};

export default About;