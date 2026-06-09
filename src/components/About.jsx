function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center px-6 py-20"
    >
      <div className="max-w-7xl mx-auto w-full">

        <div className="mb-12">
          <span className="text-cyan-400 uppercase tracking-widest text-sm">
            Tentang Saya
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
            Belajar Keras,
            <br />
            Siap Berkontribusi.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">

          {/* KIRI */}
          <div>

            <p className="text-gray-300 leading-8">
              Saya adalah mahasiswa Informatika yang memiliki minat
              besar pada bidang Cyber Security, Cloud Computing,
              Machine Learning, dan Web Development.
            </p>

            <p className="text-gray-400 leading-8 mt-6">
              Saat ini saya aktif mengembangkan kemampuan melalui
              berbagai proyek akademik dan mandiri, serta terus
              mempelajari teknologi modern yang relevan dengan dunia
              industri.
            </p>

            <div className="mt-10 space-y-4">

              <div className="flex gap-3">
                <span>📍</span>
                <span className="text-gray-300">
                  Malang, Jawa Timur
                </span>
              </div>

              <div className="flex gap-3">
                <span>🎓</span>
                <span className="text-gray-300">
                  UIN Maulana Malik Ibrahim Malang
                </span>
              </div>

              <div className="flex gap-3">
                <span>💻</span>
                <span className="text-gray-300">
                  Informatika - Semester 6
                </span>
              </div>

              <div className="flex gap-3">
                <span>🌎</span>
                <span className="text-gray-300">
                  Indonesia, English (Basic)
                </span>
              </div>

            </div>

          </div>

          {/* KANAN */}
          <div>

            <div className="
              bg-slate-800
              border border-slate-700
              rounded-2xl
              p-8
            ">
              <h3 className="text-2xl font-bold text-white">
                Pendidikan
              </h3>

              <p className="text-cyan-400 mt-3">
                S1 Teknik Informatika
              </p>

              <p className="text-gray-400 mt-2">
                UIN Maulana Malik Ibrahim Malang
              </p>

              <p className="text-gray-500 mt-2">
                2023 - Sekarang
              </p>
            </div>

            <div className="mt-8">

              <h3 className="text-cyan-400 mb-4 uppercase tracking-widest text-sm">
                Yang Saya Kuasai
              </h3>

              <div className="flex flex-wrap gap-3">

                <span className="px-4 py-2 rounded-lg bg-slate-800 text-cyan-400">
                  Cyber Security
                </span>

                <span className="px-4 py-2 rounded-lg bg-slate-800 text-cyan-400">
                  AWS Cloud
                </span>

                <span className="px-4 py-2 rounded-lg bg-slate-800 text-cyan-400">
                  React.js
                </span>

                <span className="px-4 py-2 rounded-lg bg-slate-800 text-cyan-400">
                  Python
                </span>

                <span className="px-4 py-2 rounded-lg bg-slate-800 text-cyan-400">
                  Linux
                </span>

                <span className="px-4 py-2 rounded-lg bg-slate-800 text-cyan-400">
                  Networking
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  )
}

export default About