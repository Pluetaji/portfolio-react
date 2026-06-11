function Projects() {
  const projects = [
    {
      number: "01",
      title: "Anime Recommendation Website",
      desc: "Website rekomendasi anime berbasis PHP dan MySQL untuk membantu pengguna menemukan anime berdasarkan kategori dan informasi yang tersedia.",
      tech: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
      status: "Selesai",
      link: "https://github.com/Pluetaji/webpage_UAS",
    },
    {
      number: "02",
      title: "IoT Monitoring System",
      desc: "Sistem monitoring perangkat IoT secara real-time menggunakan sensor, MQTT, dan dashboard web.",
      tech: ["IoT", "MQTT", "Dashboard"],
      status: "Selesai",
      link: "https://github.com/Pluetaji/IOT_Smart-greenhouse",
    },
    {
      number: "03",
      title: "Recommendation System",
      desc: "Sistem rekomendasi produk menggunakan Machine Learning dan Collaborative Filtering.",
      tech: ["Python", "Pandas", "Scikit-Learn"],
      status: "Selesai",
      link: "https://github.com/Pluetaji/project_recommendation",
    },
    {
      number: "04",
      title: "AWS SSL Web Server",
      desc: "Implementasi SSL HTTPS dan deployment website pada server Ubuntu Linux menggunakan AWS.",
      tech: ["AWS", "Ubuntu", "SSL"],
      status: "Selesai",
      link: "#",
    },
  ];

  return (
    <section id="projects" className="min-h-screen px-6 py-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <span className="text-cyan-400 uppercase tracking-widest text-sm">
            Project
          </span>

          <h2 className="text-5xl font-bold text-white mt-4">My Projects</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="
                bg-slate-800/60
                border border-slate-700
                rounded-3xl
                p-8
                hover:border-cyan-400
                hover:-translate-y-2
                hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]
                transition-all
                duration-300
              "
            >
              <p className="text-cyan-400 font-mono mb-4">{project.number}</p>

              <h3 className="text-3xl font-bold text-white mb-4">
                {project.title}
              </h3>

              <p className="text-gray-300 leading-7 mb-6">{project.desc}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((item, i) => (
                  <span
                    key={i}
                    className="
                      px-3 py-1
                      rounded-lg
                      bg-slate-700
                      text-cyan-400
                      text-sm
                    "
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="flex justify-between items-center">
                <span className="text-green-400 text-sm">
                  ● {project.status}
                </span>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
    text-cyan-400
    hover:text-cyan-300
  "
                >
                  View →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
