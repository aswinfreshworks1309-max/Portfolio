const Navbar = () => {
  return (
    <nav className="fixed w-full top-0 bg-black/40 backdrop-blur-md z-50">
      <div className="max-w-6xl mx-auto flex justify-between p-5">
        <h1 className="text-xl font-bold text-blue-400">Aswin</h1>
        <div className="space-x-6">
          <a href="#about" className="hover:text-blue-400">About</a>
          <a href="#skills" className="hover:text-blue-400">Skills</a>
          <a href="#projects" className="hover:text-blue-400">Projects</a>
          <a href="#contact" className="hover:text-blue-400">Contact</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
