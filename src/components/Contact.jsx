import { FaLinkedin, FaGithub, FaInstagram, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-6 text-center">
      
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-4xl font-bold mb-6"
      >
        Keep In Touch
      </motion.h2>

      <p className="text-gray-400 mb-8">
        Let’s connect and build secure & innovative solutions together.
      </p>

      <div className="flex justify-center space-x-8 text-3xl text-cyan-400">
        
        <a href="https://linkedin.com/in/jaya2409" target="_blank">
          <FaLinkedin className="hover:scale-125 transition" />
        </a>

        <a href="https://github.com/jayashree2409" target="_blank">
          <FaGithub className="hover:scale-125 transition" />
        </a>

        <a href="https://instagram.com/_.jazzy._xx_" target="_blank">
          <FaInstagram className="hover:scale-125 transition" />
        </a>

        <a href="mailto:shreejaya4854@gmail.com">
          <FaEnvelope className="hover:scale-125 transition" />
        </a>

      </div>
    </section>
  );
};

export default Contact;