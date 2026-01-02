export default function Navbar() {
  return (
    // <header className="fixed top-0 left-0 w-full z-50 flex justify-center">
    <header className="w-[340px] z-50 flex justify-center">
      <nav className="mt-6 px-6 py-3 bg-white/8 backdrop-blur rounded-full flex gap-6 text-sm font-medium">
        <a className="hover:text-[#c5ff41] transition" href="#">
          Home
        </a>
        <a className="hover:text-[#c5ff41] transition" href="#">
          Work
        </a>
        <a className="hover:text-[#c5ff41] transition" href="#">
          About
        </a>
        <a className="hover:text-[#c5ff41] transition" href="#">
          Contact
        </a>
      </nav>
    </header>
  );
}
