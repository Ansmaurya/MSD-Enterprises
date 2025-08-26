import aboutBanner from "../assets/image/laundry2.jpeg"; 
import { Link } from "react-router-dom";


interface Service {
  title: string;
  description: string;
  icon: string;
}
const services: Service[] = [
  { title: "Dry Clean", icon: "🧺", description: "We provide professional reliable & hassle-free dry cleaning & laundry services tailored to your needs." },
  { title: "Wash, Dry & Fold", icon: "🌀", description: "We provide professional reliable & hassle-free dry cleaning & laundry services tailored to your needs." },
  { title: "Ironing", icon: "👕", description: "We provide professional reliable & hassle-free dry cleaning & laundry services tailored to your needs." },
  { title: "Free Pickup", icon: "🚐", description: "We provide professional reliable & hassle-free dry cleaning & laundry services tailored to your needs." },
  { title: "Fabric Softening", icon: "🧴", description: "We provide professional reliable & hassle-free dry cleaning & laundry services tailored to your needs." },
  { title: "Deep Cleaning", icon: "✨", description: "We provide professional reliable & hassle-free dry cleaning & laundry services tailored to your needs." },
  { title: "Stain Removal", icon: "👕", description: "We provide professional reliable & hassle-free dry cleaning & laundry services tailored to your needs." },
  { title: "Wear Cleaning", icon: "👔", description: "We provide professional reliable & hassle-free dry cleaning & laundry services tailored to your needs." },
];
export default function Services() {
  return (
    <>
       <section
        className="relative bg-cover bg-center h-[250px] flex items-center"
        style={{ backgroundImage: `url(${aboutBanner})` }}
      >
        <div className="absolute inset-0 bg-blue-900/60"></div>
        <div className="relative z-10 text-white px-8">
          <h1 className="text-4xl font-bold">Services</h1>
          <p className="flex items-center mt-2 text-sm">
            <span className="mr-2">🏠 Home</span> • <span className="ml-2">Services</span>
          </p>
        </div>
      </section>
    <section className="py-16 px-6 md:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, i) => (
              <div
                key={i}
                className={`p-8 rounded-xl shadow-md border hover:shadow-lg transition ${
                  i === 1 ? "bg-gray-100" : "bg-white"
                }`}
              >
                {/* Icon */}
                <div className="text-4xl mb-4">{service.icon}</div>
                {/* Title */}
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                {/* Description */}
                <p className="text-gray-600 text-sm mb-6">{service.description}</p>
                {/* Button */}
                <Link
            to="/order"
            className="px-4 py-2 bg-green-900 text-white rounded-full shadow hover:bg-green-800"
          >
            Order Now
          </Link>
              </div>
            ))}
          </div>
        </section></>
  )
}
