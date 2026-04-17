"use client";

import Image from "next/image";

const partners = [
  {
    name: "Mudraboxx",
    logo: "/logos/mudraboxx.png",
    interest: "Starting From 0.3% Daily",
    loan: "Up to ₹2 Lakhs",
    highlight: "Low interest & flexible repayment",
  },
  {
    name: "Olyv",
    logo: "/olyv.png",
    interest: "Starting 1.5% per month",
    loan: "Up to ₹4 Lakhs",
    highlight: "Fast approval with minimal documents",
  },
  {
    name: "PayMe",
    logo: "/PayMe-Logo.wine.svg",
    interest: "Starting 1.5% per month",
    loan: "Up to ₹4 Lakhs",
    highlight: "Fast approval with minimal documents",
  },
  {
    name: "Hero Fincorp",
    logo: "/logos/hero.png",
    interest: "19% - 29% per annum",
    loan: "₹50,000 - ₹5,00,000",
    highlight: "Fast approval with minimal documents",
  },
  {
    name: "Capital Now",
    logo: "/logos/capitalnow.png",
    interest: "18% - 36% per annum",
    loan: "Up to ₹3 Lakhs",
    highlight: "Fast approval with minimal documents",
  },
  {
    name: "mPokket",
    logo: "/mpocket.png",
    interest: "Up to 39% per annum",
    loan: "Up to ₹2 Lakhs",
    highlight: "Fast approval with minimal documents",
  },
];

export default function QuickLinks() {
  return (
    <div className="bg-gray-100 min-h-screen px-4 py-10 mt-20">

      {/* Heading */}
      <h1 className="text-3xl font-bold text-center mb-10">
        Quick Links
      </h1>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {partners.map((item, index) => (
          <div
            key={index}
            className="bg-white border rounded-xl p-5 shadow-md hover:shadow-xl transition duration-300"
          >
            <div className="flex items-center gap-5">

              {/* Logo */}
              <Image
                src={item.logo}
                alt={item.name}
                width={80}
                height={80}
                className="object-contain"
              />

              {/* Content */}
              <div className="flex-1">
                <h2 className="text-lg font-semibold mb-2">
                  {item.name}
                </h2>

                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Interest Rate: {item.interest}</li>
                  <li>• Max Loan: {item.loan}</li>
                </ul>

                {/* Highlight Box */}
                <div className="bg-blue-100 text-sm px-3 py-2 rounded mt-3 flex items-center gap-2">
                  ⚡ {item.highlight}
                </div>

                {/* Button */}
                <button className="mt-4 bg-blue-700 text-white px-4 py-2 rounded-md hover:bg-blue-800 transition">
                  Apply Now
                </button>
              </div>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}