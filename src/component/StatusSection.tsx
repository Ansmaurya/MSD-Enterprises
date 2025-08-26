// src/components/StatsSection.tsx
import { Shirt, WashingMachine,  Star } from "lucide-react"; 
import img from "../assets/image/laundrybg.jpeg";

const stats = [
  { id: 1, value: "50000+", label: "Shirts Washed", icon: Shirt },
  { id: 2, value: "50", label: "Washing Machines", icon: WashingMachine },
  { id: 3, value: "10000+", label: "Dry Cleaned Items", icon: Shirt },
  { id: 4, value: "100%", label: "Happy Customers", icon: Star },
];

export default function StatsSection() {
  return (
    <section className="relative bg-blue-200 bg-opacity-90 py-16">
      {/* Background Overlay */}
      <div className="absolute inset-0">
        <img
          src={img}
          alt="Background"
          className="w-full h-full object-cover opacity-10"
        />
      </div>

      {/* Content */}
      <div className="relative max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
        {stats.map((item) => (
          <div key={item.id} className="flex flex-col items-center space-y-3">
            {/* Icon Circle */}
            <div className="w-20 h-20 bg-white shadow-md rounded-full flex items-center justify-center">
              <item.icon size={36} strokeWidth={2} className="text-green-500" />
            </div>
            {/* Number */}
            <h3 className="text-3xl font-bold text-gray-800">{item.value}</h3>
            {/* Label */}
            <p className="font-medium text-gray-600">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
