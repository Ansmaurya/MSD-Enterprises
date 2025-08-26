// src/components/FAQ.tsx
import { useState } from "react";
import { Plus, Minus, ArrowRight } from "lucide-react";

const faqs = [
  {
    question: "What types of cleaning services do you offer?",
    answer: "We provide laundry, dry cleaning, ironing, and home cleaning services tailored to your needs."
  },
  {
    question: "How often should I schedule cleaning services?",
    answer:
      "Consectetur adipiscing eiusmod tempor incididunt labore magna aliquaamet consectetur adipiscing elit nunc fauci bus nisl id dapibus finibus enim diam interdum nulla sed laoreet risus lectus feugiatfsd the way you think about dry cleaning and laundry. Our mission is simple: to make laundry day hassle free. With our easy-to-use service, you can enjoy the convenience of professional dry cleaning and laundry, providing reliable & hassle-free care."
  },
  {
    question: "What is included in a standard cleaning service?",
    answer: "Our standard cleaning service includes dusting, vacuuming, mopping, kitchen cleaning, and bathroom sanitation."
  },
  {
    question: "How do I prepare my home for a cleaning service?",
    answer: "Just pick up personal items and ensure pets are secured. We’ll handle everything else."
  },
  {
    question: "What if I am not satisfied with the cleaning service?",
    answer: "We offer a satisfaction guarantee. If you're unhappy, contact us within 24 hours and we’ll make it right."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(1); // open 2nd by default

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-8 py-16 px-6 md:px-12">
      {/* Left Side */}
      <div className="bg-[#F2F6FF] p-10 flex flex-col justify-between rounded-lg">
        <h2 className="text-5xl font-bold text-[#0E1649]">FAQ</h2>
        <div className="mt-auto">
          <p className="mt-8 text-lg font-semibold text-[#0E1649]">
            Having Another Question?
          </p>
          <button className="mt-4 flex items-center justify-center space-x-2 bg-[#0E1649] text-white px-6 py-3 rounded-full hover:bg-[#1A237E] transition">
            <span>Send A Message</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      {/* Right Side */}
      <div className="md:col-span-2 space-y-6">
        {faqs.map((faq, index) => (
          <div key={index} className="border-b pb-4">
            <button
              onClick={() => toggleFAQ(index)}
              className="flex justify-between items-center w-full text-left text-lg font-semibold text-[#0E1649]"
            >
              {faq.question}
              {openIndex === index ? (
                <Minus size={20} className="text-gray-600" />
              ) : (
                <Plus size={20} className="text-gray-600" />
              )}
            </button>
            {openIndex === index && (
              <p className="mt-3 text-gray-500 leading-relaxed">
                {faq.answer}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
