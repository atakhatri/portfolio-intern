import { SiSuperuser } from "react-icons/si";

export default function Header() {
  return (
    <header className="fixed left-2 right-2 top-2 z-50 rounded-lg border-b border-white/20 bg-white/70 shadow-lg backdrop-blur-md sm:left-4 sm:right-4 sm:top-4 lg:left-8 lg:right-8 lg:top-8">
      <nav className="container mx-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 p-2 sm:p-4">
        <a
          href="/"
          className="flex items-center justify-center font-bold text-cyan-900 hover:text-cyan-700 transition"
        >
          <h1 className="text-2xl sm:text-3xl">ATA KHATRI</h1>
        </a>
        <div className="flex w-full flex-wrap items-center justify-between gap-x-3 gap-y-2 sm:w-auto sm:justify-end sm:gap-4">
          <a
            href="/#about"
            className="text-sm text-cyan-950 transition hover:text-cyan-700 sm:text-base lg:text-xl"
          >
            About
          </a>
          <a
            href="/#skills"
            className="text-sm text-cyan-950 transition hover:text-cyan-700 sm:text-base lg:text-xl"
          >
            Skills
          </a>
          <a
            href="/#projects"
            className="text-sm text-cyan-950 transition hover:text-cyan-700 sm:text-base lg:text-xl"
          >
            Projects
          </a>
          <a
            href="/contact"
            className="contact-button px-3 py-1 text-base sm:px-4 sm:py-2 sm:text-xl"
          >
            Contact Me
          </a>
        </div>
      </nav>
    </header>
  );
}
