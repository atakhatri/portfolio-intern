import { RxArrowTopRight } from "react-icons/rx";

export default function Footer() {
  return (
    <footer className="container mx-auto bg-amber-50 px-4 py-8 sm:px-6">
      <div className="flex flex-col items-center justify-center gap-5">
        <a
          href="/"
          className="block w-full text-center font-bold text-cyan-900 transition hover:text-cyan-700 sm:w-auto sm:text-left"
        >
          <h1 className="border-b-2 border-gray-500 text-xl sm:text-2xl">
            ATA KHATRI
          </h1>
        </a>
        <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <a
            href="/#about"
            className="text-base text-cyan-950 transition hover:text-cyan-700 sm:text-xl"
          >
            About <RxArrowTopRight className="ml-1 inline-block" />
          </a>
          <a
            href="/#skills"
            className="text-base text-cyan-950 transition hover:text-cyan-700 sm:text-xl"
          >
            Skills <RxArrowTopRight className="ml-1 inline-block" />
          </a>
          <a
            href="/#projects"
            className="text-base text-cyan-950 transition hover:text-cyan-700 sm:text-xl"
          >
            Projects <RxArrowTopRight className="ml-1 inline-block" />
          </a>
        </nav>
      </div>
      <p className="mt-6 text-center text-sm font-bold text-gray-600 sm:text-base">
        &copy; 2026 My Portfolio. All rights reserved.
      </p>
    </footer>
  );
}
