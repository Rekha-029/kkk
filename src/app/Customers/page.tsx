"use client";

import Image from "next/image";
import {
  FaUsers,
  FaCheckCircle,
  FaFileAlt,
  FaDollarSign,
  FaChartLine,
  FaClock,
} from "react-icons/fa";

export default function FeaturesPage() {
  return (
    <div className="bg-gray-100 min-h-screen py-16 px-4 md:px-10">
      
      <div className="grid md:grid-cols-2 gap-8 items-center">

        {/* LEFT SIDE (PHONE IMAGE) */}
        <div className="flex justify-center">
          <Image
            src="/phone.webp"
            alt="Phone UI"
            width={200}
            height={200}
            className=" rounded-2xl shadow-2xl w-200 h-120 hover:scale-105 transition duration-300"
          />
        </div>

        {/* RIGHT SIDE (CARDS) */}
        <div className="grid sm:grid-cols-2 gap-6">

          {[
            {
              icon: <FaUsers />,
              title: "Happy Customers",
              desc: "Trusted by over five lakh users! Enjoy smooth, secure service and great financial rewards.",
            },
            {
              icon: <FaCheckCircle />,
              title: "Instant Approval",
              desc: "Get online loan approval in just 48 hours with minimum paperwork and fast fund access.",
            },
            {
              icon: <FaFileAlt />,
              title: "100% Paperless",
              desc: "Apply entirely online — quick, safe, and hassle-free from the comfort of home.",
            },
            {
              icon: <FaDollarSign />,
              title: "No Hidden Charges",
              desc: "Enjoy complete transparency — no surprise fees or costs, guaranteed.",
            },
            {
              icon: <FaChartLine />,
              title: "Loans Disbursed",
              desc: "Over ₹1000 crore disbursed swiftly with secure, simple approvals.",
            },
            {
              icon: <FaClock />,
              title: "Flexible Loan Options",
              desc: "Choose loans from ₹1,000 to ₹1,00,000 with flexible terms.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition hover:-translate-y-2"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-linear-to-r from-indigo-500 to-blue-500 text-white text-xl">
                {item.icon}
              </div>

              <h2 className="text-lg font-bold mt-4">{item.title}</h2>

              <p className="text-sm text-gray-600 mt-2">{item.desc}</p>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
}