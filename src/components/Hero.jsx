import { useState, useEffect } from "react";
import img1 from "../assets/img1.png";
import img2 from "../assets/img2.png";
import img3 from "../assets/img3.png";
import img4 from "../assets/img4.png";

export default function Hero() {
  const images = [img1, img2, img3, img4];
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(
      () => setCurrent((prev) => (prev + 1) % images.length),
      4000
    );
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="
        relative min-h-screen 
        grid grid-cols-1 md:grid-cols-2
        items-center gap-10
        overflow-hidden
        px-6
        pt-24    /* PERFECT spacing for navbar height */
      "
    >
      {/* BACKGROUND SLIDES */}
      {images.map((img, index) => (
        <div
          key={index}
          className={`
            absolute inset-0 bg-cover bg-center bg-no-repeat
            transition-opacity duration-[1800ms]
            ${index === current ? "opacity-100" : "opacity-0"}
          `}
          style={{
            backgroundImage: `url(${img})`,
            filter: "brightness(0.85) contrast(1.1)",
          }}
        ></div>
      ))}

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-white/80 backdrop-blur-sm"></div>

      {/* LEFT IMAGE */}
      <div className="relative z-10 hidden md:block">
        <img
          src={images[current]}
          alt="banner"
          className="w-full max-w-xl drop-shadow-xl rounded-xl"
        />
      </div>

      {/* RIGHT CONTENT */}
      <div className="relative z-10 max-w-2xl">
        <div className="flex items-center space-x-2 mb-4">
          <span className="text-orange-600 text-xl">🚀</span>
          <span className="font-semibold text-gray-700">
            Empowering Businesses with Modern Technology
          </span>
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold text-black leading-tight mb-6">
          We Build Scalable <br />
          <span className="bg-gradient-to-r from-black to-orange-500 text-transparent bg-clip-text">
            Digital Solutions
          </span>
        </h1>

        <div className="mb-4 text-lg font-medium bg-black/5 inline-block px-4 py-2 rounded-lg">
          🔥 Available for Freelance — Hourly | Monthly | Project-based
        </div>

        <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8">
          Full-stack apps, AI integrations, automation systems, cloud platforms &
          digital solutions tailored for your business.
        </p>

        <div className="flex flex-wrap gap-3 mb-8">
          <div className="px-4 py-2 bg-white shadow rounded-full text-sm">✔ 20+ Projects Delivered</div>
          <div className="px-4 py-2 bg-white shadow rounded-full text-sm">✔ AI & Cloud Expertise</div>
          <div className="px-4 py-2 bg-white shadow rounded-full text-sm">✔ Full-Stack Development</div>
        </div>

        <div className="flex gap-4">
          <a
            href="#contact"
            className="
              px-8 py-3 rounded-lg bg-black text-white font-semibold shadow-lg hover:bg-orange-600 transition
            "
          >
            Contact Now
          </a>

          <a
            href="#services"
            className="
              px-8 py-3 rounded-lg bg-white text-black font-semibold shadow hover:bg-gray-200 transition
            "
          >
            Our Services
          </a>
        </div>
      </div>
    </section>
  );
}
