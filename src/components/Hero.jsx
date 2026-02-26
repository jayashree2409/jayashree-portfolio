const Hero = () => {
  return (
    <section className="h-screen flex flex-col justify-center items-center bg-gradient-to-r from-blue-600 to-purple-700 text-white text-center">
      <h1 className="text-5xl font-bold mb-4">
        Hi, I'm Jaya Shree 👋
      </h1>
      <p className="text-xl max-w-xl">
        Final Year B.E CSE (Cybersecurity) | Full Stack Developer | Secure Software Enthusiast
      </p>
      <a
        href="https://github.com/jayashree2409"
        target="_blank"
        className="mt-6 bg-white text-black px-6 py-2 rounded-full font-semibold"
      >
        View GitHub
      </a>
    </section>
  );
};

export default Hero;