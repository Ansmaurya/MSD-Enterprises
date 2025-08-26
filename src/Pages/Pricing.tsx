import aboutBanner from "../assets/image/laundry2.jpeg"; 
import { CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
const pricingPlans = [
  {
    title: "Regular Bag",
    price: "$10",
    weight: "15 lbs",
    features: ["Home Delivery", "Ironing", "Perfume", "1 Day Finish"],
  },
  {
    title: "Medium Bag",
    price: "$25",
    weight: "30 lbs",
    features: ["Home Delivery", "Ironing", "Perfume", "1 Day Finish"],
  },
  {
    title: "Large Bag",
    price: "$45",
    weight: "40 lbs",
    features: ["Home Delivery", "Ironing", "Perfume", "1 Day Finish"],
  },
  {
    title: "XLarge Bag",
    price: "$99",
    weight: "70 lbs",
    features: ["Home Delivery", "Ironing", "Perfume", "1 Day Finish"],
  },
];

const detailPrices = {
  "Dry Cleaning": [
    { item: "All Shirts", price: "$1.50" },
    { item: "Pants, Jeans, Skirt", price: "$2.50" },
    { item: "Sweaters", price: "$6.50" },
    { item: "Tie, Scarf", price: "$5.50" },
    { item: "Coat, Heavy Jacket, Dress", price: "$10.50" },
  ],
  "Laundry Press": [
    { item: "Sheets", price: "$1.50" },
    { item: "Pillowcases", price: "$2.50" },
    { item: "Duvet Covers", price: "$6.50" },
    { item: "Bed Covers", price: "$5.50" },
    { item: "Gorden", price: "$10.50" },
  ],
  "Special Items": [
    { item: "Fancy Dresses", price: "$21.50" },
    { item: "Comforters", price: "$22.50" },
    { item: "Handkerchief", price: "$16.50" },
    { item: "Tuxedo Shirt", price: "$8.50" },
    { item: "Polo (laundered short sleeve)", price: "$6.50" },
  ],
  "Leather Items": [
    { item: "Fancy Dresses", price: "$21.50" },
    { item: "Comforters", price: "$22.50" },
    { item: "Handkerchief", price: "$16.50" },
    { item: "Tuxedo Shirt", price: "$8.50" },
    { item: "Polo (laundered short sleeve)", price: "$6.50" },
  ],
};
export default function Pricing() {
  return (
    <>
     <section
        className="relative bg-cover bg-center h-[250px] flex items-center"
        style={{ backgroundImage: `url(${aboutBanner})` }}
      >
        <div className="absolute inset-0 bg-blue-900/60"></div>
        <div className="relative z-10 text-white px-8">
          <h1 className="text-4xl font-bold">Price List</h1>
          <p className="flex items-center mt-2 text-sm">
            <span className="mr-2">🏠 Home</span> • <span className="ml-2">Prices</span>
          </p>
        </div>
      </section>
       <section className="py-16 bg-white text-center">
      {/* Pricing Table */}
      <h2 className="text-2xl font-bold text-blue-600 uppercase">
        Our Pricing Table
      </h2>
      <p className="text-gray-600 mt-2 mb-10">
        This template is designed with a unique and simple, so that it can
        promote and laundry business solution.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {pricingPlans.map((plan, i) => (
          <div
            key={i}
            className="bg-white shadow-md rounded-md border border-gray-200 p-6"
          >
            <h3 className="text-lg font-bold mb-4">{plan.title}</h3>
            <div className="bg-blue-500 text-white py-4 mb-4 text-3xl font-bold">
              {plan.price}
            </div>
            <p className="text-gray-700 mb-2">{plan.weight}</p>
            <ul className="text-gray-500 mb-6 space-y-2">
              {plan.features.map((feature, j) => (
                <li key={j}>{feature}</li>
              ))}
            </ul>
            <button className="w-full bg-blue-500 text-white py-2 rounded-md font-bold hover:bg-blue-600">
              ORDER NOW
            </button>
          </div>
        ))}
      </div>

      {/* More Detail Price */}
      <h2 className="text-2xl font-bold text-blue-600 uppercase">
        More Detail Price
      </h2>
      <p className="text-gray-600 mt-2 mb-10">
        This template is designed with a unique and simple, so that it can
        promote and laundry business solution.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-6 md:px-20">
        {Object.entries(detailPrices).map(([category, items], i) => (
          <div key={i} className="bg-white shadow-sm p-6 rounded-md border">
            <h3 className="text-lg font-semibold text-left mb-4 border-b pb-2">
              {category}.
            </h3>
            <ul className="space-y-2">
              {items.map((item, j) => (
                <li
                  key={j}
                  className="flex justify-between text-gray-700 text-sm"
                >
                  <span className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-blue-500" />
                    {item.item}
                  </span>
                  <span>{item.price}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Footer Notes */}
      <div className="mt-10 text-sm text-gray-600">
        <p>Get discount 10% if you join our membership.</p>
        <p>Leather items (1 - 2 weeks finish).</p>
        <p>
          Don’t worry if your items not listed here,{" "}
          <a href="#" className="text-blue-600 underline">
            Send Us Message
          </a>{" "}
          and we will take care of it.
        </p>
       
      </div>
      <div className="mt-6 text-center">
          <Link
            to="/order"
            className=" px-4 py-2 bg-green-900 text-white rounded-full shadow hover:bg-green-800"
          >
            Order Now
          </Link>
      </div>
    </section>
    </>
  )
}
