import { motion } from "framer-motion";

const Skills = () => {
  const categories = [
    {
      title: "Programming Languages",
      skills: ["Java", "Python", "C / C++", "SQL"],
    },
    {
      title: "Development",
      skills: [
        "Web & Full Stack Development",
        "Android App Development",
        "REST APIs",
        "Tools:Git & GitHub,VS Code,Postman",
      ],
    },
    {
      title: "Cyber Security",
      skills: [
        "Ethical Hacking",
        "Secure System Design",
        "Penetration Testing",
        "Tools: Kali Linux ,Wireshark,Nmap",
       "Burp Suite",
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="py-24 px-6 bg-gradient-to-b from-black via-slate-900 to-black text-white"
    >
      <h2 className="text-4xl font-bold text-center mb-16">
        Technical <span className="text-cyan-400">Skills</span>
      </h2>

      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {categories.map((category, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            className="bg-white/5 backdrop-blur-lg 
                       border border-cyan-400/20 
                       p-8 rounded-2xl 
                       shadow-lg shadow-cyan-500/10 
                       hover:shadow-cyan-400/30 
                       transition duration-300"
          >
            <h3 className="text-xl font-semibold text-cyan-400 mb-6 text-center">
              {category.title}
            </h3>

            <ul className="space-y-3 text-gray-300">
              {category.skills.map((skill, i) => (
                <motion.li
                  key={i}
                  whileHover={{ x: 10 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="cursor-default"
                >
                  • {skill}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;