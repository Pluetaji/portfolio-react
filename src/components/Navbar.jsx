function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-slate-950/90 backdrop-blur-md text-white z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between">
        <h1 className="font-bold text-cyan-400">
          Dheka
        </h1>

        <div className="space-x-5">
  <a href="#about" className="hover:text-cyan-400 transition">
    About
  </a>

  <a href="#skills" className="hover:text-cyan-400 transition">
    Skills
  </a>

  <a href="#projects" className="hover:text-cyan-400 transition">
    Projects
  </a>

  <a href="#contact" className="hover:text-cyan-400 transition">
    Contact
  </a>
</div>
      </div>
    </nav>
  )
}

export default Navbar