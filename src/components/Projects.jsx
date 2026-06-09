function Projects() {
  const projects = [
    {
      number: "01",
      title: "Recommendation System",
      desc: "Sistem rekomendasi produk menggunakan Machine Learning dan Collaborative Filtering.",
      tech: ["Python", "Pandas", "Scikit-Learn"],
      status: "Selesai",
    },
    {
      number: "02",
      title: "IoT Monitoring",
      desc: "Monitoring perangkat IoT secara real-time menggunakan sensor dan dashboard web.",
      tech: ["IoT", "MQTT", "Dashboard"],
      status: "Selesai",
    },
    {
      number: "03",
      title: "Canny Edge Detection",
      desc: "Implementasi deteksi tepi citra menggunakan metode Canny Edge Detection dengan OpenCV.",
      tech: ["Python", "OpenCV"],
      status: "Selesai",
    },
    {
      number: "04",
      title: "AWS SSL Web Server",
      desc: "Deploy website menggunakan AWS dan SSL HTTPS pada server Ubuntu Linux.",
      tech: ["AWS", "Ubuntu", "SSL"],
      status: "Selesai",
    },
  ];

  return (
    <section
      id="projects"
      className="min-h-screen px-6 py-20"
    >
      <div className="max-w-7xl mx-auto">

        <div className="mb-12">
          <span className="text-cyan-400 uppercase tracking-widest text-sm">
            Project
          </span>

          <h2 className="text-5xl font-bold text-white mt-4">
            My Projects
          </h2>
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
              <p className="text-cyan-400 font-mono mb-4">
                {project.number}
              </p>

              <h3 className="text-3xl font-bold text-white mb-4">
                {project.title}
              </h3>

              <p className="text-gray-300 leading-7 mb-6">
                {project.desc}
              </p>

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

                <button
                  className="
                    text-cyan-400
                    hover:text-cyan-300
                  "
                >
                  View →
                </button>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;