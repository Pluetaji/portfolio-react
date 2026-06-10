function Certificates() {
  const certificates = [
    {
      number: "01",
      title: "Introduction to Cybersecurity",
      issuer: "Cisco Networking Academy",
      year: "2026",
      desc: "Mempelajari dasar-dasar keamanan siber, ancaman digital, keamanan jaringan, dan praktik perlindungan data.",
    },
    {
      number: "02",
      title: "Cyber Security Dasar",
      issuer: "ID-Networkers",
      year: "2026",
      desc: "Mempelajari konsep dasar keamanan sistem, keamanan jaringan, serta perlindungan data dan informasi.",
    },
    {
      number: "03",
      title: "Introduction to Information Security",
      issuer: "Cyber Academy",
      year: "2026",
      desc: "Mempelajari prinsip keamanan informasi, kerahasiaan data, integritas, dan ketersediaan informasi.",
    },
  ];

  return (
    <section id="certificates" className="min-h-screen px-6 py-20">
      <div className="max-w-7xl mx-auto">

        <div className="mb-12">
          <span className="text-cyan-400 uppercase tracking-widest text-sm">
            Achievement
          </span>

          <h2 className="text-5xl font-bold text-white mt-4">
            Certificates
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="
                bg-slate-800/60
                border border-slate-700
                rounded-3xl
                p-8
                hover:border-cyan-400
                transition-all
                duration-300
              "
            >
              <p className="text-cyan-400 font-mono mb-4">
                {cert.number}
              </p>

              <h3 className="text-2xl font-bold text-white mb-2">
                {cert.title}
              </h3>

              <p className="text-cyan-400 mb-3">
                {cert.issuer}
              </p>

              <p className="text-gray-400 text-sm mb-4">
                Tahun {cert.year}
              </p>

              <p className="text-gray-300 leading-7">
                {cert.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Certificates;