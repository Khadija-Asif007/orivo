export default function Home() {
  return (
    <section className="flex flex-col md:flex-row items-center gap-10">
      {/* Text Left */}
      <div className="md:w-1/2 space-y-6">
        <h2 className="text-4xl font-bold text-purple-600">Welcome to Orivo</h2>
        <p className="text-lg text-gray-700">
          Orivo is your gateway to modern design and smart technology. 
          We believe in creating experiences that inspire, connect, and 
          push boundaries in the digital world. Our goal is to bring 
          simplicity and innovation together in one platform.
        </p>
      </div>

      {/* Image Right */}
      <div className="md:w-1/2">
        <img
          src="/home.jpg"
          alt="Creative workspace"
          className="rounded-xl shadow-lg"
        />
      </div>
    </section>
  );
}
