import React from "react";
import bgImg from "../assets/image/laundrybg.jpeg"; 
import heroImg from "../assets/image/bgre.png"; 

const Hero: React.FC = () => {
  return (
    <section
      className="relative bg-cover bg-center text-white "
      style={{ backgroundImage: `url(${bgImg})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-blue-300/70"></div>

      <div className="container mx-auto relative z-10 grid grid-cols-1 md:grid-cols-2 items-center gap-6 py-10 px-6">
        {/* Left Content */}
        <div className="text-left">
          <h1 className="text-3xl md:text-4xl text-red-400 font-bold mb-4">
            We are the Best Laundry Services  <br />
            <span className=" text-blue-600">Fresh, Clean & On Time</span>
          </h1>
          <p className="mb-6 text-gray-100 max-w-lg">
            Experience hassle-free laundry with expert care, eco-friendly cleaning, and timely delivery. From daily wear to premium fabrics, we ensure your clothes stay fresh, spotless, and perfectly pressed—every single time.
          </p>
          <button className="bg-white text-blue-600 px-6 py-3 rounded font-semibold hover:bg-gray-100 transition">
            LEARN MORE
          </button>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <img
            src={heroImg}
            alt="Laundry Service"
            className="min-h-[300px] object-contain"
          />
        </div>
      </div>

      {/* Bottom Info Bar */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 bg-blue-700 text-white">
        <div className="flex items-center gap-3 p-6 border-b md:border-b-0 md:border-r border-blue-500">
          <i className="fa fa-phone text-2xl"></i>
          <div>
            <p className="text-sm">Have a question? Call us now</p>
            <p className="font-bold">+62 7144 3300</p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-6 border-b md:border-b-0 md:border-r border-blue-500">
          <i className="fa fa-clock text-2xl"></i>
          <div>
            <p className="text-sm">We are open Mon - Fri</p>
            <p className="font-bold">08:00 - 17:00</p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-6">
          <i className="fa fa-envelope text-2xl"></i>
          <div>
            <p className="text-sm">Need Support? Drop us an email</p>
            <p className="font-bold">support@yoursite.com</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
