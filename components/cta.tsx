export default function CTA() {
  return (
    <section
      id="cta"
      className="flex min-h-screen flex-col items-center justify-center bg-cyan-900 px-5 py-16 text-center sm:px-8 sm:py-20"
    >
      <h2 className="mb-4 text-3xl font-bold text-cyan-200 sm:text-4xl">
        Ready to Get Started?
      </h2>
      <p className="mb-8 text-base text-gray-200 sm:text-lg">
        Let's work together to bring your ideas to life.
      </p>
      <a href="/contact" className="contact-button">
        Contact Me
      </a>
    </section>
  );
}
