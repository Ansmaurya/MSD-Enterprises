
import aboutBanner from "../assets/image/abouts.jpeg"; 
import socksImg from "../assets/image/abouts1.jpeg"; 



import Testimonials from "../component/Testmonial";
import { Lightbulb, Percent, Truck, ClipboardCheck, BadgeCheck, Handshake } from "lucide-react";
import StatsSection from "../component/StatusSection";
import img1 from "../assets/image/abouts.jpeg";
import img2 from "../assets/image/bgre.png";
import img3 from "../assets/image/laundry4.jpeg";

const team = [
  {
    id: 1,
    name: "Charles Rock",
    role: "Operations Manager",
    image: img1,
  },
  {
    id: 2,
    name: "Justin Stein",
    role: "Service Manager",
    image: img2,
  },
  {
    id: 3,
    name: "Amy Hellickson",
    role: "Wash Expert",
    image: img3,
    highlight: true, // 👈 for green text highlight
  },
];
const features = [
  {
    icon: <Lightbulb className="w-10 h-10 text-green-500" />,
    title: "Personalized Experience",
    desc: "We take utmost care of your clothes, segregating based on the cloth type and giving you instant clothes to make a statement."
  },
  {
    icon: <Percent className="w-10 h-10 text-green-500" />,
    title: "Affordable Pricing",
    desc: "Prices that suit your pocket is one of our USP. An option of choosing between 2 types of pricing is available."
  },
  {
    icon: <Handshake className="w-10 h-10 text-green-500" />,
    title: "Convenience",
    desc: "With just a tap of a button, your laundry gets done, giving your leisure time to spend with family and friends."
  },
  {
    icon: <BadgeCheck className="w-10 h-10 text-green-500" />,
    title: "Quality",
    desc: "We use the best in class products, to assure that your favorite clothes are always there for you to wear."
  },
  {
    icon: <Truck className="w-10 h-10 text-green-500" />,
    title: "Express Delivery",
    desc: "With our super express delivery, we would get your laundry done in less than 8 hours."
  },
  {
    icon: <ClipboardCheck className="w-10 h-10 text-green-500" />,
    title: "Instant Order Update",
    desc: "Regular updates of your order, to help you keep a track of your laundry and plan accordingly."
  },
];




const About = () => {
  return (
  <>
    <div className="about-page">
      {/* Banner Section */}
      <section
        className="relative bg-cover bg-center h-[250px] flex items-center"
        style={{ backgroundImage: `url(${aboutBanner})` }}
      >
        <div className="absolute inset-0 bg-blue-900/60"></div>
        <div className="relative z-10 text-white px-8">
          <h1 className="text-4xl font-bold">About Us</h1>
          <p className="flex items-center mt-2 text-sm">
            <span className="mr-2">🏠 Home</span> • <span className="ml-2">About Us</span>
          </p>
        </div>
      </section>
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        
        {/* Image */}
        <img src={socksImg} alt="Laundry Service" className=" h-100 rounded-2xl shadow-lg" />

        {/* Text */}
        <div>
          <h4 className="text-green-600 font-semibold">Our History</h4>
          <h2 className="text-4xl font-bold mb-6">Laundry & Dry Cleaning Foundation</h2>
          <p className="text-gray-600 mb-4">
            Founded in 1990, we follow a dream and we aim to serve our customers in a way that far exceeds expectation.
            Being one of the leading laundry service providers, we know our customers’ mindset.
          </p>
          <p className="text-gray-600">
            You need not tolerate late deliveries, low standard of work merged with high prices.
            Our services cater to all your laundering and ironing, dry cleaning, shoe repairs, upholstery cleaning, etc.
          </p>
        </div>
      </div>
    </section>
    <StatsSection/>
      {/* About Company Section */}
         <section className="py-16 bg-white text-gray-800">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h4 className="text-green-600 font-semibold">Our Advantages</h4>
        <h2 className="text-4xl font-bold mb-12">Why Choose Us</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {features.map((item, i) => (
            <div key={i} className="p-6 rounded-2xl shadow hover:shadow-lg transition bg-white">
              <div className="flex justify-center mb-4">{item.icon}</div>
              <h3 className="text-lg font-bold mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

      {/* Experience Section */}
    
      
    </div>
    
    <Testimonials/>
    <section className="py-16 bg-white">
      {/* Section Heading */}
      <div className="text-center mb-12">
        <h4 className="text-green-600 font-semibold uppercase">Our Team</h4>
        <h2 className="text-3xl font-bold text-gray-900 mt-2">
          Laundry Specialists
        </h2>
        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
          Our team’s goal each day is to earn your business with each visit and
          to make your experience with us the absolute best.
        </p>
      </div>

      {/* Team Members */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 text-center">
        {team.map((member) => (
          <div key={member.id} className="flex flex-col items-center">
            {/* Circular Image */}
            <div className="w-44 h-44 rounded-full overflow-hidden shadow-md">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Name */}
            <h3
              className={`mt-6 text-xl font-bold ${
                member.highlight ? "text-green-600" : "text-gray-900"
              }`}
            >
              {member.name}
            </h3>

            {/* Role */}
            <p className="text-gray-600">{member.role}</p>
          </div>
        ))}
      </div>
    </section>
    </>
  );
};

export default About;
