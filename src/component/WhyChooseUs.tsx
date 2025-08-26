import React from "react";
import { FaBolt, FaMoneyBill, FaTruck, FaGem } from "react-icons/fa";

const features = [
  {
    icon: <FaBolt className="text-white text-2xl" />,
    title: "EXPERT CLEANER",
    desc: "Our skilled professionals handle every garment with care, using advanced cleaning techniques and eco-friendly products to ensure your clothes are spotless, fresh, and perfectly maintained."
  },
  {
    icon: <FaMoneyBill className="text-white text-2xl" />,
    title: "AFFORDABLE PRICE",
    desc: "Enjoy premium laundry and dry-cleaning services at budget-friendly rates. We provide transparent pricing with no hidden charges—giving you the best value for your money."
  },
  {
    icon: <FaTruck className="text-white text-2xl" />,
    title: "EXPRESS DELIVERY",
    desc: "Get your clothes cleaned and delivered right to your doorstep, fast! With our express service, enjoy same-day or next-day delivery for urgent laundry needs."
  },
  {
    icon: <FaGem className="text-white text-2xl" />,
    title: "QUARANTEE",
    desc: "We guarantee satisfaction with every wash. Your clothes will be returned clean, fresh, and damage-free—or we’ll make it right. That’s our promise to you."
  }
];

const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-16 bg-white text-center">
      {/* Title */}
      <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">
        WHY CHOOSE US?
      </h2>
      <p className="text-gray-600 max-w-2xl mx-auto mb-12 text-justify">
        We stand out with expert care, eco-friendly cleaning, affordable pricing, and reliable doorstep pickup & delivery. Our trusted team ensures your clothes look fresh, clean, and perfectly maintained every time.
      </p>

      {/* Features Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 px-6 md:px-12">
        {features.map((feature, index) => (
          <div key={index} className="flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full bg-blue-500 flex items-center justify-center mb-6">
              {feature.icon}
            </div>
            <h3 className="font-bold text-lg mb-3">{feature.title}</h3>
            <p className="text-gray-600 text-sm text-justify">{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;
