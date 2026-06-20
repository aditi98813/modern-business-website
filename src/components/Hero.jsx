function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-r from-slate-900 to-blue-900 text-white flex flex-col justify-center items-center text-center px-6">
      <h1 className="text-5xl md:text-7xl font-bold mb-6 max-w-5xl">
        Powering Businesses with Smart Digital Solutions
      </h1>

      <p className="max-w-3xl text-lg md:text-xl text-gray-200">
        We help businesses streamline operations, improve productivity, and
        scale faster through secure, intelligent, and modern software solutions.
      </p>

      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <a
          href="#contact"
          className="inline-flex items-center justify-center bg-white text-black px-8 py-3 rounded-xl font-semibold transition-all duration-300 ease-in-out hover:scale-105 hover:bg-gray-200 hover:shadow-lg active:scale-95"
        >
          Explore Services
        </a>
      </div>
    </section>
  );
}

export default Hero;
