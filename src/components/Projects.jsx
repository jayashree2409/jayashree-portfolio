const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-gray-100 text-center">
      <h2 className="text-3xl font-bold mb-10">Projects</h2>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">

        <div className="bg-white p-6 shadow-lg rounded-xl">
          <h3 className="text-xl font-semibold">Librora</h3>
          <p className="text-gray-600 mt-2">
            Web-based book management system using HTML, CSS, and JavaScript.
          </p>
        </div>

        <div className="bg-white p-6 shadow-lg rounded-xl">
          <h3 className="text-xl font-semibold">Garbage Classification</h3>
          <p className="text-gray-600 mt-2">
            Deep learning waste classification using Vision Transformer (ViT).
          </p>
        </div>

      </div>
    </section>
  );
};

export default Projects;