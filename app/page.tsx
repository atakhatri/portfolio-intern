import { IoLogoJavascript } from "react-icons/io5";
import { FaReact, FaNodeJs } from "react-icons/fa";
import { SiNextdotjs, SiTypescript, SiTailwindcss } from "react-icons/si";

export default function Home() {
  return (
    <>
      <section className="flex flex-col items-center justify-center min-h-screen py-2">
        <h1 className="text-4xl font-bold mb-4">Welcome to My Portfolio</h1>
        <p className="text-lg text-gray-700 mb-8">
          Explore my projects and skills.
        </p>
        <div className="flex space-x-4">
          <a
            href="/projects"
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
          >
            View Projects
          </a>
          <a
            href="/contact"
            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
          >
            Contact Me
          </a>
        </div>
      </section>

      <section className="flex flex-col items-center justify-center min-h-screen py-2 bg-gray-100">
        <h1 className="text-gray-500 text-4xl font-bold mb-4">About Me</h1>
        <p className="text-lg text-gray-700 mb-8 max-w-xl text-center">
          I am a passionate developer with experience in building web
          applications using modern technologies. I enjoy solving complex
          problems and continuously learning new skills.
        </p>
      </section>

      <section className="flex flex-col items-center justify-center min-h-screen py-2">
        <h1 className="text-4xl font-bold mb-4">My Skills</h1>
        <p className="text-lg text-gray-700 mb-8">
          My Basic Tech stack for Web Development:
        </p>
        <div className="flex space-x-4 flex-wrap1">
          <span className="px-4 py-2 rounded">
            <IoLogoJavascript className="text-5xl text-amber-500" />
          </span>
          <span className="px-4 py-2 rounded">
            <FaReact className="text-5xl text-blue-500" />
          </span>
          <span className="px-4 py-2 rounded">
            <SiNextdotjs className="text-5xl text-gray-500" />
          </span>
          <span className="px-4 py-2 rounded">
            <SiTypescript className="text-5xl text-blue-500" />
          </span>
          <span className="px-4 py-2 rounded">
            <FaNodeJs className="text-5xl text-green-500" />
          </span>
          <span className="px-4 py-2 rounded">
            <SiTailwindcss className="text-5xl text-blue-500" />
          </span>
        </div>
      </section>
    </>
  );
}
