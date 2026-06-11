function Contact() {
  return (
    <section
      id="contact"
      className="px-6 py-24"
    >
      <div className="max-w-5xl mx-auto">

        <div
          className="
            bg-slate-800/40
            border border-cyan-500/30
            rounded-3xl
            p-12
            text-center
            backdrop-blur-sm
          "
        >
          <h2 className="text-5xl font-bold text-white mb-6">
            Mari Berkolaborasi
          </h2>

          <p className="text-gray-300 max-w-2xl mx-auto leading-8">
            Saya terbuka untuk kesempatan magang,
            project freelance, maupun diskusi mengenai
            Web Development, Cloud Computing,
            Cyber Security, dan Machine Learning.
          </p>

          <div className="mt-10">
            <a
              href="/cv/Dheka-Firmansyah-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="
                bg-cyan-500
                hover:bg-cyan-600
                px-8
                py-4
                rounded-xl
                font-semibold
                transition
              "
            >
              Download CV
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mt-10">

            <a
              href="mailto:dhekaka49@gmail.com"
              className="
                border border-slate-600
                px-5 py-3
                rounded-xl
                hover:border-cyan-400
                hover:text-cyan-400
                transition
              "
            >
              Email
            </a>

            <a
              href="https://www.linkedin.com/in/dheka-firmansyah-067555288/"
              className="
                border border-slate-600
                px-5 py-3
                rounded-xl
                hover:border-cyan-400
                hover:text-cyan-400
                transition
              "
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/Pluetaji"
              className="
                border border-slate-600
                px-5 py-3
                rounded-xl
                hover:border-cyan-400
                hover:text-cyan-400
                transition
              "
            >
              GitHub
            </a>

            <a
              href="https://wa.me/6285236508843"
              className="
                border border-slate-600
                px-5 py-3
                rounded-xl
                hover:border-cyan-400
                hover:text-cyan-400
                transition
              "
            >
              WhatsApp
            </a>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Contact;