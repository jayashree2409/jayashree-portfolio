const Skills = () => {
  const skills = [
    "Java", "Python", "C", "C++", "SQL",
    "React", "HTML", "CSS", "Cybersecurity",
    "Secure Coding", "AWS", "Problem Solving"
  ];

  return (
    <section id="skills" className="py-20 bg-white text-center">
      <h2 className="text-3xl font-bold mb-10">Skills</h2>
      <div className="flex flex-wrap justify-center gap-4">
        {skills.map((skill, index) => (
          <span key={index} className="bg-blue-500 text-white px-4 py-2 rounded-full">
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
};

export default Skills;