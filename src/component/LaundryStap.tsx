// src/components/LaundryStep.tsx
import { ShoppingBasket } from "lucide-react";
import img from '../assets/image/hero.jpeg'
import { Link } from "react-router-dom";

export default function LaundryStep() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2">
      {/* Left Side - Image */}
      <div className="h-[500px] md:h-auto">
        <img
          src={img} // replace with your image path
          alt="Laundry"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Side - Dark Background */}
      <div className="bg-[#0E1649] text-white flex flex-col justify-center px-10 py-12 relative">
        {/* Icon */}
        <div className="mb-6">
          <ShoppingBasket size={48} strokeWidth={1.5} />
          <div className="w-14 h-[2px] bg-blue-400 mt-3"></div>
        </div>

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Collect all your laundry <br /> For cleaning.
        </h2>

        {/* Paragraph */}
        <p className="text-gray-300 mb-8 leading-relaxed max-w-md">
          We make it easy for you to keep your clothes fresh and clean. Simply
          collect all your laundry, and we'll take care of the rest. With
          hassle-free pickup & professional cleaning, your garments will be
          treated with the utmost care.
        </p>

        {/* Button */}
        {/* <button className="flex items-center space-x-2 bg-white text-[#0E1649] font-semibold px-6 py-3 rounded-full hover:bg-gray-200 transition">
          
        </button> */}
        <Link
            to="/order"
            className="w-50 px-4 py-2 bg-green-900 text-white rounded-full shadow hover:bg-green-800"
          >
            <span>Get Service Now</span>
          {/* <ArrowRight size={18} /> */}
          </Link>

        {/* Step Indicators */}
        <div className="absolute bottom-8 right-10 flex space-x-3">
          {[1, 2, 3, 4].map((step, index) => (
            <div
              key={index}
              className={`w-8 h-8 flex items-center justify-center rounded-full text-sm font-medium ${
                step === 2
                  ? "bg-white text-[#0E1649]"
                  : "bg-gray-700 text-gray-300"
              }`}
            >
              {step}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
