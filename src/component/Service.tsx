
import centerImg from "../assets/image/bgre.png"; // 👈 change to your actual image
import coinLaundry from "../assets/image/hero1.jpeg";
import redentialLaundry from "../assets/image/laundry1.jpg";
import businessLaundry from "../assets/image/laundry2.jpeg";
import industryLaundry from "../assets/image/laundry3.jpeg";
import cosplayLaundry from "../assets/image/laundrybg.jpeg";
import spaceLaundry from "../assets/image/hero.jpeg";

const services = [
  {
    title: "COIN LAUNDRY",
    desc: "Self-service washing machines and dryers available for quick, affordable, and convenient laundry at any time.",
    img: coinLaundry,
  },
  {
    title: "RESIDENTIAL LAUNDRY",
    desc: "Professional wash, dry, and fold services for your daily wear, bedsheets, curtains, and more with doorstep pickup & delivery.",
    img: redentialLaundry,
  },
  {
    title: "BUSINESS LAUNDRY",
    desc: "Reliable laundry solutions for offices, hotels, restaurants, and salons with bulk service and scheduled deliveries.",
    img: businessLaundry,
  },
  {
    title: "INDUSTRIAL LAUNDRY",
    desc: "Heavy-duty cleaning services designed for hospitals, factories, and industries with high-capacity washing and strict hygiene standards.",
    img: industryLaundry,
  },
  {
    title: "COSPLAY LAUNDRY",
    desc: "Special care for costumes, uniforms, and delicate outfits with gentle cleaning methods that preserve colors and fabrics.",
    img: cosplayLaundry,
  },
  {
    title: "SPACE LAUNDRY",
    desc: "Premium laundry service with modern technology to handle unique fabrics and large loads—perfect for households with heavy laundry needs.",
    img: spaceLaundry,
  },
];


const Services = () => {
  return (
    <section className="py-16 bg-white text-center">
      <h2 className="text-3xl font-bold text-blue-600 mb-2 uppercase">
        Our Services
      </h2>
      <p className="text-gray-500 max-w-2xl mx-auto mb-12">
        Our services are designed to provide complete laundry and dry-cleaning solutions with simplicity, reliability, and care. From everyday wear to premium fabrics, we ensure spotless cleaning, timely delivery, and customer satisfaction.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center md:px-20">
        {/* Left side services */}
        <div className="space-y-8">
          {services.slice(0, 3).map((service, index) => (
            <div key={index} className="flex items-center gap-4 text-left">
              <img
                src={service.img}
                alt={service.title}
                className="w-16 h-16 rounded-full border-4 border-blue-400 object-cover"
              />
              <div>
                <h3 className="font-bold text-lg">{service.title}</h3>
                <p className="text-sm text-gray-600">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Center image */}
        <div className="flex justify-center">
          <img
            src={centerImg}
            alt="Laundry Lady"
            className="w-64 md:w-80 object-contain"
          />
        </div>

        {/* Right side services */}
        <div className="space-y-8 ">
          {services.slice(3, 6).map((service, index) => (
            <div key={index} className="flex items-center gap-4 text-left">
              <img
                src={service.img}
                alt={service.title}
                className="w-16 h-16 rounded-full border-4 border-blue-400 object-cover"
              />
              <div>
                <h3 className="font-bold text-lg">{service.title}</h3>
                <p className="text-sm text-gray-600">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
