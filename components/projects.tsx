import { CardImage } from "@/components/ui/cardImage";

export default function Projects() {
  const webProjects = [
    {
      title: "TO DO App",
      description:
        "A simple to-do list application built with React and Next.js. Users can add, edit, and delete tasks.",
      imageUrl: "/projects/todo.jpeg",
      link: "#",
      isFeatured: true,
      technologies: ["React", "Next.js", "Tailwind CSS"],
    },
    {
      title: "Weather App",
      description:
        "A weather application that displays current weather conditions and forecasts.",
      imageUrl: "/projects/weather.jpeg",
      link: "#",
      isFeatured: false,
      technologies: ["Node.js", "Express", "MongoDB"],
    },
    {
      title: "Movies Streaming Platform",
      description: "A platform for streaming movies and TV shows.",
      imageUrl: "/projects/cinema.jpeg",
      link: "#",
      isFeatured: false,
      technologies: ["JavaScript", "HTML", "CSS"],
    },
  ];
  return (
    <section
      id="projects"
      className="flex min-h-screen scroll-mt-28 flex-col items-center justify-center bg-gradient-to-b from-white to-cyan-900 px-4 py-16 sm:px-6 sm:py-20"
    >
      <h1 className="mb-4 text-center text-4xl font-bold text-cyan-900 sm:text-5xl md:text-6xl">
        My Projects
      </h1>
      <p className="mb-8 text-center text-base text-gray-700 sm:text-lg">
        Here are some of the projects I've worked on:
      </p>
      <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {webProjects.map((project) => (
          <CardImage key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}
