function Skills() {
  const skills = [
    {
      name: "Cyber Security",
      level: "Learning",
    },
    {
      name: "AWS Cloud",
      level: "Learning",
    },
    {
      name: "React.js",
      level: "Learning",
    },
    {
      name: "JavaScript",
      level: "Learning",
    },
    {
      name: "Python",
      level: "Learning",
    },
    {
      name: "Linux",
      level: "Learning",
    },
    {
      name: "Networking",
      level: "Learning",
    },
    {
      name: "Machine Learning",
      level: "Learning",
    },
  ];

  return (
    <section
      id="skills"
      className="min-h-screen flex items-center px-6 py-20"
    >
      <div className="max-w-7xl mx-auto w-full">

        <div className="mb-12">
          <span className="text-cyan-400 uppercase tracking-widest text-sm">
            Keahlian
          </span>

          <h2 className="text-5xl font-bold text-white mt-4">
            Skills & Technologies
          </h2>
        </div>

        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-6">

          {skills.map((skill, index) => (
            <div
              key={index}
              className="
                bg-slate-800/70
                border
                border-slate-700
                rounded-2xl
                p-6
                hover:border-cyan-400
                hover:-translate-y-2
                hover:shadow-[0_0_25px_rgba(34,211,238,0.15)]
                transition-all
                duration-300
              "
            >
              <h3 className="text-white font-semibold mb-4">
                {skill.name}
              </h3>

              <div className="flex justify-between mt-3">
                <span className="text-cyan-400 text-sm">
                  {skill.level}
                </span>

                <span className="text-gray-400 text-sm">
                  {skill.percent}
                </span>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Skills;