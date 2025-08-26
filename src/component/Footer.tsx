// src/components/Footer.tsx
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0f1c33] text-white pt-12">
      <div className="container mx-auto grid md:grid-cols-4 gap-10 px-6">
        {/* Logo + Description */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="bg-white text-blue-600 p-2 rounded-full">
              <span className="font-bold text-lg">MSD</span>
            </div>
            <h2 className="text-sm font-bold uppercase">maa sidhhidatri enterprises</h2>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            Fusce non ellus nege purus fermentum commodo nunc ame aliqua.
            Suspendisse poten In eu ipsum massa.
          </p>
          <div className="space-y-3">
            <div>
              <p className="text-gray-400 text-sm">Hotline:</p>
              <p className="font-bold">(234) 987 – 354 – 3670</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Email:</p>
              <p className="font-bold">maasidhhidatrienterprises@gmail.com</p>
            </div>
          </div>
        </div>

        {/* Our Services */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Our Services</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>Laundry Service</li>
            <li>Dry Cleaning</li>
            <li>Ironing</li>
            <li>Alteration & Repairs</li>
            <li>Dry Cleaners</li>
            <li>Shirt Service</li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>About Us</li>
            <li>Pricing</li>
            <li>Our Services</li>
            <li>FAQs</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>

        {/* Commercial Services */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Commercial Services</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>Airbnb Laundry</li>
            <li>Restaurant Laundry</li>
            <li>Workwear Laundry</li>
            <li>Cafe Laundry</li>
            <li>Hotel Laundry</li>
            <li>Gym Laundry</li>
          </ul>
        </div>
      </div>

      {/* Newsletter + Social */}
      <div className="container mx-auto px-6 mt-10 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h3 className="font-semibold mb-2">Newsletters</h3>
          <p className="text-gray-400 text-sm mb-3">
            Sign up and receive our special offers.
          </p>
          <div className="flex">
            <input
              type="email"
              placeholder="Enter your Email..."
              className="px-4 py-2 text-black rounded-l-md w-64 outline-none"
            />
            <button className="bg-blue-600 text-white px-4 py-2 rounded-r-md">
              Subscribe
            </button>
          </div>
        </div>

        <div className="flex gap-4">
          <a href="#" className="p-2 rounded-full border border-gray-500 hover:bg-blue-600">
            <Facebook size={18} />
          </a>
          <a href="#" className="p-2 rounded-full border border-gray-500 hover:bg-blue-600">
            <Twitter size={18} />
          </a>
          <a href="#" className="p-2 rounded-full border border-gray-500 hover:bg-blue-600">
            <Linkedin size={18} />
          </a>
          <a href="#" className="p-2 rounded-full border border-gray-500 hover:bg-blue-600">
            <Instagram size={18} />
          </a>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 mt-10 py-6 text-center text-gray-400 text-sm flex flex-col md:flex-row justify-between items-center px-6">
        <p>©2025 MSD All Rights Reserved</p>
        <div className="flex gap-4 mt-2 md:mt-0">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
