export default function About() {
  return (
    <section className="flex flex-col md:flex-row-reverse items-center gap-10">
      {/* Text Right */}
      <div className="md:w-1/2 space-y-6">
        <h2 className="text-4xl font-bold text-purple-600">About Orivo</h2>
        <p className="text-lg text-gray-700">
          At Orivo, our mission is to design solutions that redefine 
          how people interact with technology. We combine creativity, 
          innovation, and strategy to deliver digital experiences 
          that truly matter. Every product we build is centered 
          around people and their everyday needs.
        </p>
      </div>

      {/* Image Left */}
      <div className="md:w-1/2">
        <img
          src="/about.jpg"
          alt="About Orivo"
          className="rounded-xl shadow-lg"
        />
      </div>
    </section>
  );
}
