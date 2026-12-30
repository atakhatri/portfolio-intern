export default function Contact() {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl font-bold mb-4">Contact Me</h1>
      <p className="text-lg text-gray-700 mb-8">
        Feel free to reach out to me via email or social media.
      </p>
      <div className="flex space-x-4">
        <a
          href="mailto:atakhatri905@gmail.com"
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
        >
          Email Me
        </a>
        <a
          href="https://www.linkedin.com/in/ata-khatri/"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
}
