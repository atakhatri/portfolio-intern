import FloatingIcons from "@/components/ui/floatingIcons";

export default function About() {
  return (
    <section
      id="about"
      className="relative isolate flex min-h-screen scroll-mt-28 flex-col items-center justify-center overflow-hidden bg-blue-100 px-4 py-16 sm:px-6 sm:py-20"
    >
      <FloatingIcons />
      <div className="relative z-10 flex w-full flex-col items-center">
        <h1 className="mb-4 text-4xl font-bold text-cyan-900 sm:text-5xl md:text-6xl">
          About Me
        </h1>
        <p className="mb-8 max-w-xl text-center text-lg text-gray-700 sm:text-xl">
          Hi, I'm Ata Khatri, a passionate web developer with a strong
          foundation in JavaScript, React, Next.js, TypeScript, Node.js, and
          Tailwind CSS. I enjoy creating responsive and user-friendly web
          applications that provide seamless experiences for users. My goal is
          to continuously learn and grow as a developer while contributing to
          innovative projects.
        </p>
        <p className="mb-8 max-w-xl text-center text-lg text-gray-700 sm:text-xl">
          I am always eager to collaborate with like-minded individuals and
          teams to bring ideas to life. If you're interested in working together
          or have any questions, feel free to reach out!
        </p>
      </div>
    </section>
  );
}
