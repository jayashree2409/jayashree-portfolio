import { motion } from "framer-motion";

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-6">
      <h2 className="text-4xl font-bold text-center mb-12">
        My Projects
      </h2>

      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">

        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-2xl shadow-xl hover:shadow-purple-500/30"
        >
          <h3 className="text-xl font-semibold mb-3">Vulnerability Scanner</h3>
          <p className="text-gray-300">
          The Web App  is designed to identify common vulnerabilities in websites, such as:
          SQL Injection,Cross-site Scripting,Insecure HTTP Headers          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-2xl shadow-xl hover:shadow-cyan-500/30"
        >
          <h3 className="text-xl font-semibold mb-3">
            Garbage Classification
          </h3>
          <p className="text-gray-300">
            Deep learning waste classification using Vision Transformer.
          </p>
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-2xl shadow-xl hover:shadow-cyan-500/30"
        >
          <h3 className="text-xl font-semibold mb-3">
            IOAS App
          </h3>
          <p className="text-gray-300">
           Mobile application with end-to-end functionality, focusing on user-friendly design, backend integration, and secure data handling.

          </p>
        </motion.div>
         <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-2xl shadow-xl hover:shadow-purple-500/30"
        >
          <h3 className="text-xl font-semibold mb-3">TraceX- Full stack development</h3>
          <p className="text-gray-300">
A full-stack web application designed to detect fake job postings using secure architecture and intelligent analysis techniques.          </p>
        </motion.div>


      </div>
    </section>
  );
};

export default Projects;