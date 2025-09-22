export default function Contact() {
  return (
    <section className="flex flex-col md:flex-row items-center gap-10">
      {/* Text Left */}
      <div className="md:w-1/2 space-y-6">
        <h2 className="text-4xl font-bold text-purple-600">Get in Touch</h2>
        <p className="text-lg text-gray-700">
          We’d love to hear from you! Whether it’s a new idea, a project 
          collaboration, or just a friendly hello — Orivo is open for 
          connections. Reach out and let’s shape the future together.
        </p>
      </div>

      {/* Image Right */}
      <div className="md:w-1/2">
        <img
          src="/contact.jpg"
          alt="Contact Orivo"
          className="rounded-xl shadow-lg"
        />
      </div>
    </section>
  );
}
