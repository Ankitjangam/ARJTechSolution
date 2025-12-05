const services = [
  "Full Stack Development",
  "Website Development",
  "React Frontend Development",
  "Spring Boot Backend APIs",
  "Portfolio Websites",
  "E-Commerce Websites",
  "AI Integration",
  "Automation Tools",
  "Cloud Deployment",
  "Mobile App Development",
];

export default function Services() {
  return (
    <section id="services" className="p-12 bg-gray-100">
      <h2 className="text-3xl font-bold mb-8 text-blue-700">Our Services</h2>

      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
        {services.map((service, index) => (
          <div
            key={index}
            className="p-6 bg-white shadow rounded border-l-4 border-blue-600"
          >
            <h3 className="text-lg font-semibold">{service}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
