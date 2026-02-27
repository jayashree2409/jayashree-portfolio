import { motion } from "framer-motion";

const experiences = [
  {
    role: "Android App Development Intern",
    company: "National Institute Of Ocean Technology",
    duration: "Jan 2026 - Present",
    location: "Chennai"
  },
  {
    role: "Java & SQL Intern",
    company: "Besant Technologies",
    duration: "Sep 2025 - Nov 2025",
    location: "Chennai"
  },
  {
    role: "Full Stack Developer Intern",
    company: "Femtosoft Technologies",
    duration: "Jul 2025 - Aug 2025",
    location: "Chennai"
  },
  {
    role: "Cyber Security & Ethical Hacking Intern",
    company: "Codetech IT Solutions Pvt Ltd",
    duration: "Jul 2025 - Aug 2025",
    location: "Virtual"
  }
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 px-6 bg-gradient-to-b from-black via-slate-900 to-black text-white"
    >
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-20">
        Work <span className="text-cyan-400">Experience</span>
      </h2>

      <div className="relative max-w-5xl mx-auto">

        {/* Animated Vertical Line */}
        <motion.div
          initial={{ height: 0 }}
          whileInView={{ height: "100%" }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          viewport={{ once: true }}
          className="absolute left-1/2 transform -translate-x-1/2 
                     w-1 bg-cyan-400 shadow-[0_0_15px_#22d3ee]"
        />

        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className={`mb-16 flex ${
              index % 2 === 0 ? "justify-start" : "justify-end"
            }`}
          >
            <div className="w-full md:w-1/2 px-6 relative">

              {/* Glowing Dot */}
              <div className="absolute top-6 
                              -right-3 md:-right-3 
                              w-6 h-6 rounded-full 
                              bg-cyan-400 
                              shadow-[0_0_20px_#22d3ee]" />

              <div className="bg-white/5 backdrop-blur-md 
                              border border-cyan-400/20 
                              p-6 rounded-2xl 
                              shadow-lg shadow-cyan-500/10">

                <h3 className="text-xl font-semibold text-cyan-400">
                  {exp.role}
                </h3>

                <p className="mt-2 text-gray-300">
                  {exp.company}
                </p>

                <p className="text-gray-400 text-sm mt-1">
                  {exp.duration} | {exp.location}
                </p>

              </div>
            </div>
          </motion.div>
        ))}

      </div>
    </section>
  );
};

export default Experience;