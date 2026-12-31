import { FaStar, FaRegStar } from "react-icons/fa";

type CardImageProps = {
  isFeatured?: boolean;
  title: string;
  description: string;
  imageUrl: string;
  link: string;
  technologies: string[];
};

export function CardImage({
  isFeatured = false,
  title,
  description,
  imageUrl,
  link,
  technologies,
}: CardImageProps) {
  return (
    <article className="mx-auto w-full max-w-sm overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg">
      <div className="relative aspect-video">
        <div aria-hidden="true" className="absolute inset-0 z-10 " />
        <img
          src={imageUrl}
          alt={title}
          className="h-full w-full object-cover brightness-100"
        />
      </div>
      <div className="grid gap-4 p-4 sm:p-6">
        {isFeatured ? (
          <div className="flex justify-end">
            <FaStar className="inline-block text-2xl text-yellow-500 sm:text-3xl" />
          </div>
        ) : (
          <div className="flex justify-end">
            <FaRegStar className="inline-block text-2xl text-gray-400 sm:text-3xl" />
          </div>
        )}
        <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
        <p className="text-gray-600">{description}</p>
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-cyan-100 px-3 py-1 text-sm text-cyan-700"
            >
              {tech}
            </span>
          ))}
        </div>
        <a
          href={link}
          className="sticky bottom-0 w-full rounded-md bg-cyan-800 px-4 py-2 text-center font-semibold text-white transition hover:bg-cyan-700"
        >
          View Project
        </a>
      </div>
    </article>
  );
}
