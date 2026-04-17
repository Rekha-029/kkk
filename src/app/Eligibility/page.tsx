"use client";
import { useState } from "react";
import { FaMoneyBill, FaHome, FaBriefcase, FaCreditCard } from "react-icons/fa";

export default function LoanTabs() {

  const tabs = [
    {
      id: "personal",
      label: "Personal Loan",
      icon: <FaMoneyBill />,
      eligibility: [
        "Minimum age: 21 years",
        "Maximum age: 60 years",
        "Salaried or self-employed",
        "Minimum income: ₹15,000 per month (salaried), ₹2 lakh p.a. (self-employed) ",
        "Credit score: 650 or above preferred "
      ],
      documents: [
        "Aadhaar / PAN",
        "Address Proof",
        "Salary Slip / Bank Statement",
        "Income Proof",
        "Selfie with ID (for verification )"
      ],
    },
    {
      id: "home",
      label: "Home Loan",
      icon: <FaHome />,
      eligibility: [
        "Minimum age: 23 years",
        "Stable income required",
        "Good credit score",
        "Minimum income: ₹25,000 per month (salaried), ₹3 lakh p.a. (self-employed) ",
      ],
      documents: [
        "Aadhaar / PAN",
        "Property Documents",
        "Income Proof",
        "Property documents (Sale agreement, Title deed) ",
        "Selfie with ID (for verification )"

      ],
    },
    {
      id: "business",
      label: "Business Loan",
      icon: <FaBriefcase />,
      eligibility: [
        "Business vintage: 2+ years",
        "Minimum turnover required",
         "Credit score: 700 or above preferred ",
         "Profitability: Should be profitable for last 2 years"

      ],
      documents: [
        "GST Registration",
        "ITR",
        "Bank Statement",
        "Selfie with ID (for verification )"
      ],
    },
    {
      id: "credit",
      label: "Credit Card",
      icon: <FaCreditCard />,
      eligibility: [
        "Minimum age: 18 years",
        "Good credit score",
         "Minimum income: ₹12,000 per month (varies by card type) ",
        "Credit score: 650 or above preferred "

      ],
      documents: [
        "PAN Card",
        "Address Proof",
        "Income Proof",
         "Selfie with ID (for verification )"
      ],
    },
  ];
   const data = [
    {
      title: "Personal Loan",
      desc: "Get instant personal loans with competitive rates, minimal docs, and quick approval.",
      icon: <FaMoneyBill size={40} className="text-orange-500" />,
    },
    {
      title: "Home Loan",
      desc: "Affordable home loans with low interest and flexible repayment options.",
      icon: <FaHome size={40} className="text-blue-500" />,
    },
    {
      title: "Credit Card",
      desc: "Borrow for purchases and repay monthly with flexible credit options.",
      icon: <FaCreditCard size={40} className="text-purple-500" />,
    },
    {
      title: "Business Loan",
      desc: "Grow your business with easy loans and quick approvals.",
      icon: <FaBriefcase size={40} className="text-yellow-500" />,
    },
  ];

  const [active, setActive] = useState(tabs[0]);

  return (
    <div className="text-center mt-10">
        <h1 className="text-blue-600 text-3xl mt-5 font-bold">Financial Product Eligibility</h1>
<p className="text-xl"> Check Eligibilty criteria and documents required for various financial products</p>
      {/* Tabs */}
      <div className="flex justify-center gap-4 mt-8 flex-wrap">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActive(tab)}
            className={`flex items-center gap-2 px-6 py-3 rounded-full border transition-all duration-300
              ${
                active.id === tab.id
                  ? "bg-green-500 text-white shadow-md"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
              }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="mt-10 grid md:grid-cols-2 gap-6 px-6">

        {/* Eligibility */}
        <div className="bg-gray-100 p-6 rounded-2xl text-left">
          <h2 className="text-xl font-semibold mb-4">
            Eligibility Criteria
          </h2>
          <ul className="space-y-2">
            {active.eligibility.map((item) => (
              <li key={item}>✔ {item}</li>
            ))}
          </ul>
        </div>

        {/* Documents */}
        <div className="bg-gray-100 p-6 rounded-2xl text-left">
          <h2 className="text-xl font-semibold mb-4">
            Documents Required
          </h2>
          <ul className="space-y-2">
            {active.documents.map((item) => (
              <li key={item}>📄 {item}</li>
            ))}
          </ul>
        </div>

      </div>
      <div className="bg-gray-100 py-16 px-6 mt-6 ">

      {/* Section */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT SIDE */}
        <div>
          <h1 className="text-4xl font-bold text-gray-800">
            Instant Funds, Endless Possibilities
          </h1>

          <p className="text-gray-600 mt-4 leading-relaxed">
            Get quick access to funds whenever you need them! Fast approvals,
            hassle-free processing, and secure transactions make fulfilling
            your financial needs easier than ever.
          </p>
        </div>

        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

          {data.map((item) => (
            <div
              key={item.title}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300"
            >
              <p className="text-gray-600 text-sm mb-4">
                {item.desc}
              </p>

              <div className="flex items-center gap-3 mt-4">
                {item.icon}
                <h2 className="font-semibold text-lg">
                  {item.title}
                </h2>
              </div>
            </div>
          ))}

        </div>

      </div>
    </div>
    
<div className="grid grid-cols-1 sm:grid-cols-2 gap-6 px-4 sm:px-10 lg:px-20 mt-10">

  {/* Card 1 */}
  <div className="w-full max-w-md p-6 rounded-xl shadow-xl mx-auto bg-white">
    <h5 className="mb-3 text-lg sm:text-xl md:text-2xl font-semibold">
      Instant <span className="text-red-500">Personal Loans</span> 2025
    </h5>

    <p className="text-gray-600 mb-6 text-sm sm:text-base leading-relaxed">
      Secure instant Personal Loans with Keshvacredit - Quick Approvals, Hassle-Free Process, Minimal Documentation, and Fast Fund Disbursal to meet your financial needs effortlessly.
    </p>

    <button
      className="w-full sm:w-auto text-white shadow-lg font-medium rounded-xl text-sm px-5 py-2.5 bg-blue-700 hover:bg-blue-900 transition"
    >
      Apply Now
    </button>
  </div>

  {/* Card 2 */}
  <div className="w-full max-w-md p-6 rounded-xl shadow-xl mx-auto bg-white">
    <h5 className="mb-3 text-lg sm:text-xl md:text-2xl font-semibold">
      Instant <span className="text-green-600">Business Loans</span> 2025
    </h5>

    <p className="text-gray-600 mb-6 text-sm sm:text-base leading-relaxed">
      Secure instant Business Loans with Keshvacredit - Quick Approvals, Hassle-Free Process, Minimal Documentation, and Fast Fund Disbursal to meet your financial needs effortlessly.
    </p>

    <button
      className="w-full sm:w-auto text-white shadow-lg font-medium rounded-xl text-sm px-5 py-2.5 bg-blue-700 hover:bg-blue-900 transition"
    >
      Apply Now
    </button>
  </div>

</div> <div className="p-8">
<p className="text-center ">--------------------ॐ KeshvaCredits ॐ --------------------</p>
</div>
    </div>
    
  );
}