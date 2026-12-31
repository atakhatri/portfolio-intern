export default function Hero() {
  return (
    <section
      id="hero"
      className="flex min-h-screen flex-col justify-evenly bg-[url('/heroBg.jpeg')] bg-cover bg-center px-5 pb-10 pt-36 sm:px-8 sm:pt-40"
    >
      <div className="mb-8">
        <h1 className="my-4 text-5xl font-bold text-cyan-200 sm:text-7xl lg:text-8xl">
          Welcome!!
        </h1>
        <h2 className="mb-4 text-3xl font-bold sm:text-4xl lg:text-5xl">
          Dive into My Portfolio
        </h2>
        <p className="text-base text-gray-200 sm:text-lg">
          Feel free and enjoy my Work.
        </p>
        <p className="mb-8 text-base text-gray-200 sm:text-lg">
          Explore my projects and skills.
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-start gap-3 sm:justify-end">
        <a
          href="#projects"
          className="min-h-11 rounded-full bg-blue-900 px-5 py-2 text-lg text-cyan-100 drop-shadow-lg transition hover:scale-103 hover:bg-blue-600 sm:px-4 sm:text-xl"
        >
          View Projects
        </a>
        <a href="/contact" className="contact-button hero-contact-button">
          Contact Me
        </a>
      </div>
    </section>
  );
}
