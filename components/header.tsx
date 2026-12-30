export default function Header() {
  return (
    <div className="sticky top-0 left-0 right-0 flex items-center justify-between bg-white/70 backdrop:blur-lg container mx-auto p-4">
      <a
        href="/"
        className="text-2xl font-bold text-gray-800 hover:text-gray-600 transition"
      >
        My Portfolio
      </a>
      <a
        href="/contact"
        className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
      >
        Contact Me
      </a>
    </div>
  );
}
