export default function Contact() {
  return (
    <section id="contact" className="p-12 bg-gray-100">
      <h2 className="text-3xl font-bold mb-6 text-blue-700">Contact Us</h2>

      <p className="text-lg text-gray-700 mb-2">
        Email: <span className="font-semibold">arjtechsolutions@gmail.com</span>
      </p>

      <p className="text-lg text-gray-700 mb-4">
        Phone / WhatsApp: <span className="font-semibold">+91 98765 43210</span>
      </p>

      <a
        href="https://wa.me/919876543210"
        className="bg-green-600 text-white px-8 py-3 rounded inline-block mt-4 font-semibold"
      >
        WhatsApp Us
      </a>
    </section>
  );
}
