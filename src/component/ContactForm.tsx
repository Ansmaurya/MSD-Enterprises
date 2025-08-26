// src/components/LaundryBooking.tsx
import { useState } from "react";
import emailjs from "emailjs-com";

const services = [
  {
    title: "Dry Cleaning",
    desc: "Formal wear, Ornamental, Blankets, Quilts, Curtains, Bags, Shoes, Soft Toys",
    time: "3-5 Days",
    price: "₹24/PC onwards",
  },
  {
    title: "Premium Laundry Kg",
    desc: "Formal wear, Bedsheets, Dohars, Delicates etc.",
    time: "24-48 Hrs",
    price: "₹249/KG onwards",
  },
  {
    title: "Laundry - Wash & Fold",
    desc: "Laundry by Kilo, Stack Packing, Intimate wear, Socks",
    time: "12-24 Hrs",
    price: "₹99/KG onwards",
  },
  {
    title: "Laundry - Wash & Iron",
    desc: "Laundry by Kilo, Stack Packing, Vacuum Steam Iron",
    time: "24-48 Hrs",
    price: "₹139/KG onwards",
  },
  {
    title: "Steam Press",
    desc: "Vacuum Steam Iron, Individually Packed - Hanger or Folded",
    time: "12-24 Hrs",
    price: "₹11/PC onwards",
  },
];

export default function LaundryBooking() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    service: "",
    date: "",
    time: "",
  });

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  // EmailJS Send
  const sendEmail = () => {
    const templateParams = {
      name: formData.name,
      phone: formData.phone,
      address: formData.address,
      service: formData.service,
      date: formData.date,
      time: formData.time,
    };

    emailjs
      .send(
        "service_4168jwk", // replace with your EmailJS service ID
        "template_l9s93ne", // replace with your EmailJS template ID
        templateParams,
        "ZoB2nyxGvlE9WKN0P" // replace with your EmailJS public key
      )
      .then(
        () => {
          alert("✅ Order Placed Successfully!");
          setFormData({
            name: "",
            phone: "",
            address: "",
            service: "",
            date: "",
            time: "",
          });
          setStep(1);
        },
        (error) => {
          alert("❌ Failed to place order. Please try again.");
          console.error("EmailJS Error:", error);
        }
      );
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-center mb-6">Laundry Booking</h2>

      {/* Step Indicators */}
      <div className="flex justify-between mb-8">
        {["Address", "Service", "Schedule", "Review"].map((label, index) => (
          <div
            key={index}
            className={`flex-1 text-center ${
              step === index + 1 ? "text-green-600 font-bold" : "text-gray-400"
            }`}
          >
            {label}
          </div>
        ))}
      </div>

      {/* Step 1 - Address */}
      {step === 1 && (
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full border p-2 rounded"
            value={formData.name}
            onChange={(e) => handleChange("name", e.target.value)}
          />
          <input
            type="tel"
            placeholder="Phone Number"
            className="w-full border p-2 rounded"
            value={formData.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
          />
          <textarea
            placeholder="Pickup Address"
            className="w-full border p-2 rounded"
            rows={3}
            value={formData.address}
            onChange={(e) => handleChange("address", e.target.value)}
          />
          <button
            onClick={() => setStep(2)}
            className="bg-green-600 text-white px-6 py-2 rounded"
          >
            Next →
          </button>
        </div>
      )}

      {/* Step 2 - Choose Service */}
      {step === 2 && (
        <div className="space-y-4">
          {services.map((s, i) => (
            <div
              key={i}
              className={`border p-4 rounded cursor-pointer ${
                formData.service === s.title
                  ? "border-green-600 bg-green-50"
                  : "border-gray-200"
              }`}
              onClick={() => handleChange("service", s.title)}
            >
              <h3 className="font-bold">{s.title}</h3>
              <p className="text-sm text-gray-600">{s.desc}</p>
              <div className="flex justify-between text-sm mt-2 text-gray-700">
                <span>{s.time}</span>
                <span>{s.price}</span>
              </div>
            </div>
          ))}
          <div className="flex justify-between">
            <button
              onClick={() => setStep(1)}
              className="bg-gray-300 px-6 py-2 rounded"
            >
              ← Back
            </button>
            <button
              onClick={() => setStep(3)}
              className="bg-green-600 text-white px-6 py-2 rounded"
              disabled={!formData.service}
            >
              Next →
            </button>
          </div>
        </div>
      )}

      {/* Step 3 - Schedule (Date + Time) */}
      {step === 3 && (
        <div className="space-y-4">
          <label className="block font-semibold">Select Pickup Date:</label>
          <input
            type="date"
            className="w-full border p-2 rounded"
            value={formData.date}
            onChange={(e) => handleChange("date", e.target.value)}
          />

          <label className="block font-semibold">Choose Pickup Time:</label>
          <select
            className="w-full border p-2 rounded"
            value={formData.time}
            onChange={(e) => handleChange("time", e.target.value)}
          >
            <option value="">Select Time</option>
            <option value="Morning (8-11AM)">Morning (8-11AM)</option>
            <option value="Afternoon (12-3PM)">Afternoon (12-3PM)</option>
            <option value="Evening (4-7PM)">Evening (4-7PM)</option>
          </select>

          <div className="flex justify-between">
            <button
              onClick={() => setStep(2)}
              className="bg-gray-300 px-6 py-2 rounded"
            >
              ← Back
            </button>
            <button
              onClick={() => setStep(4)}
              className="bg-green-600 text-white px-6 py-2 rounded"
              disabled={!formData.date || !formData.time}
            >
              Next →
            </button>
          </div>
        </div>
      )}

      {/* Step 4 - Review Order */}
      {step === 4 && (
        <div className="space-y-4">
          <h3 className="font-bold text-lg">Review Your Order</h3>
          <p>
            <strong>Name:</strong> {formData.name}
          </p>
          <p>
            <strong>Phone:</strong> {formData.phone}
          </p>
          <p>
            <strong>Address:</strong> {formData.address}
          </p>
          <p>
            <strong>Service:</strong> {formData.service}
          </p>
          <p>
            <strong>Date:</strong> {formData.date}
          </p>
          <p>
            <strong>Time:</strong> {formData.time}
          </p>

          <div className="flex justify-between mt-4">
            <button
              onClick={() => setStep(3)}
              className="bg-gray-300 px-6 py-2 rounded"
            >
              Edit
            </button>
            <button
              onClick={sendEmail}
              className="bg-green-600 text-white px-6 py-2 rounded"
            >
              Confirm Order
            </button>
            <button
              onClick={() =>
                setFormData({
                  name: "",
                  phone: "",
                  address: "",
                  service: "",
                  date: "",
                  time: "",
                })
              }
              className="bg-red-500 text-white px-6 py-2 rounded"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
