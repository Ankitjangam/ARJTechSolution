export default function Hero() {
  return (
    <section
      id="hero"
      className="h-screen bg-gradient-to-r from-blue-600 to-blue-800 text-white flex flex-col justify-center items-center text-center px-6"
    >
      <h1 className="text-5xl font-extrabold mb-4">
        High-Quality Digital Solutions for Your Business
      </h1>

      <p className="text-lg max-w-2xl mb-6 leading-7">
        ARJ Tech Solutions delivers modern full-stack applications, AI integrations,
        automation tools, data support services, and scalable cloud solutions — tailored
        for businesses of all sizes.  
        <br />
        Available for full-time, part-time & freelance projects.
      </p>

      <a
        href="#contact"
        className="bg-white text-blue-700 px-8 py-3 rounded font-semibold shadow hover:bg-gray-200"
      >
        Work With Us
      </a>
    </section>
  );
}
