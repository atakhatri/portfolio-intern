import { IoLogoJavascript } from "react-icons/io5";
import { FaReact, FaNodeJs } from "react-icons/fa";
import { SiNextdotjs, SiTypescript, SiTailwindcss } from "react-icons/si";

export default function Skills() {
  return (
    <section
      id="skills"
      className="flex min-h-screen scroll-mt-28 flex-col items-center justify-center bg-gradient-to-b from-blue-100 to-white px-5 py-16 sm:px-8 sm:py-20"
    >
      <h1 className="mb-4 text-4xl font-bold text-cyan-900 sm:text-5xl md:text-6xl">
        My Skills
      </h1>
      <p className="mb-8 text-center text-base text-gray-700 sm:text-lg">
        My Basic Tech stack for Web Development:
      </p>
      <div className="flex max-w-xl flex-wrap justify-center gap-8">
        <IoLogoJavascript className="text-5xl text-amber-500 transition hover:scale-110 hover:text-amber-700 sm:text-6xl" />
        <FaReact className="text-5xl text-blue-500 transition hover:scale-110 hover:text-blue-700 sm:text-6xl" />
        <SiNextdotjs className="text-5xl text-gray-500 transition hover:scale-110 hover:text-gray-700 sm:text-6xl" />
        <SiTypescript className="text-5xl text-blue-500 transition hover:scale-110 hover:text-blue-700 sm:text-6xl" />
        <FaNodeJs className="text-5xl text-green-500 transition hover:scale-110 hover:text-green-700 sm:text-6xl" />
        <SiTailwindcss className="text-5xl text-blue-500 transition hover:scale-110 hover:text-blue-700 sm:text-6xl" />
      </div>
    </section>
  );
}
