import { IoLogoJavascript } from "react-icons/io5";
import { FaReact, FaNodeJs } from "react-icons/fa";
import { SiNextdotjs, SiTypescript, SiTailwindcss } from "react-icons/si";

export default function FloatingIcons() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-30"
    >
      <IoLogoJavascript className="absolute left-[8%] top-[14%] text-5xl text-amber-500 md:text-7xl" />
      <FaReact className="absolute right-[10%] top-[18%] text-6xl text-blue-500 md:text-8xl" />
      <SiNextdotjs className="absolute bottom-[12%] left-[18%] text-6xl text-gray-500 md:text-8xl" />
      <SiTypescript className="absolute right-[15%] bottom-[14%] text-5xl text-blue-500 md:text-7xl" />
      <FaNodeJs className="absolute left-[5%] top-[58%] text-5xl text-green-500 md:text-7xl" />
      <SiTailwindcss className="absolute top-[58%] right-[5%] text-5xl text-blue-500 md:text-7xl" />
    </div>
  );
}
