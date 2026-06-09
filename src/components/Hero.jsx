import profile from "../assets/profile.jpeg";

function Hero() {
  return (
    <section className="min-h-screen flex items-center relative overflow-hidden">

      {/* Glow Background */}
      <div className="absolute top-40 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-500/20 blur-[150px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 w-full">

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* KIRI */}
          <div>

            <div className="inline-flex items-center gap-2 border border-cyan-500 rounded-full px-5 py-2 text-cyan-400 text-sm mb-6">
              <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
              OPEN TO INTERNSHIP
            </div>

            <h1 className="text-6xl md:text-8xl font-black leading-none">
              <span className="text-white">Dheka</span>
              <br />
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Firmansyah
              </span>
            </h1>

            <p className="text-xl text-cyan-400 mt-6">
              Cyber Security Enthusiast | React Developer
            </p>

            <p className="text-gray-300 mt-6 max-w-xl">
              Mahasiswa Informatika yang tertarik pada Cyber Security,
              AWS Cloud, Machine Learning, dan Web Development.
            </p>

            <div className="flex gap-4 mt-10">

              <a
                href="#projects"
                className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-xl font-semibold text-white"
              >
                Lihat Proyek
              </a>

              <a
                href="#contact"
                className="border border-cyan-400 text-cyan-400 px-6 py-3 rounded-xl hover:bg-cyan-400 hover:text-slate-900 transition"
              >
                Hubungi Saya
              </a>

            </div>

            <div className="flex gap-10 mt-12">

              <div>
                <h3 className="text-3xl font-bold text-cyan-400">
                  4+
                </h3>
                <p className="text-gray-400">
                  Projects
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-cyan-400">
                  3+
                </h3>
                <p className="text-gray-400">
                  Certificates
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-cyan-400">
                  AWS
                </h3>
                <p className="text-gray-400">
                  Cloud
                </p>
              </div>

            </div>

          </div>

          {/* KANAN */}
          <div className="flex justify-center">

            <div className="relative">

              <div className="absolute inset-0 bg-cyan-500 blur-3xl opacity-30 rounded-full"></div>

              <img
  src={profile}
  alt="Dheka"
                className="
                  relative
                  w-80
                  h-80
                  object-cover
                  rounded-full
                  border-4
                  border-cyan-400
                "
              />

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Hero