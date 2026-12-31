import ContactForm from "@/components/contactForm";

export default function Contact() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[url('/heroBg.jpeg')] bg-cover bg-center px-3 pb-8 pt-28 sm:px-5 sm:pb-12 sm:pt-32">
      <section
        id="contact"
        className="grid w-full max-w-6xl gap-5 rounded-2xl bg-cyan-950/50 p-3 text-white shadow-2xl sm:gap-8 sm:p-4 lg:grid-cols-2 lg:gap-10 lg:p-6"
      >
        <div className="overflow-hidden rounded-xl">
          <img
            src="/connect.jpeg"
            alt="Hand-drawn contact illustration"
            className="h-56 w-full object-contain sm:h-72 lg:h-full lg:min-h-[28rem]"
          />
        </div>

        <div className="flex min-w-0 flex-col justify-center px-1 py-3 sm:px-2 lg:py-6 lg:pr-4">
          <h1 className="mb-2 text-4xl font-bold text-white">
            Let&apos;s grow
          </h1>
          <p className="mb-7 max-w-lg text-sm text-emerald-50 sm:text-base">
            Have an idea or a project in mind? Share a little about it using
            this form.
          </p>

          <ContactForm />
        </div>
      </section>
    </main>
  );
}
