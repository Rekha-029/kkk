"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(1);

  // 🔥 Auto step change every 2 sec
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev === 3 ? 1 : prev + 1));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gray-50 py-16 px-4 md:px-10">

      {/* Heading */}
      <h1 className="text-3xl md:text-4xl font-bold text-center">
        How It Works
      </h1>
      <p className="text-center text-gray-600 mt-2">
        Get your loan in just 3 simple steps.
      </p>

      {/* Progress Line */}
      <div className="relative max-w-5xl mx-auto mt-10">
        
        {/* Background Line */}
        <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-300 -translate-y-1/2"></div>

        {/* Active Line */}
        <div
          className="absolute top-1/2 left-0 h-1 bg-blue-500 -translate-y-1/2 transition-all duration-700"
          style={{
            width:
              activeStep === 1
                ? "0%"
                : activeStep === 2
                ? "50%"
                : "100%",
          }}
        ></div>

        {/* Steps */}
        <div className="relative flex justify-between">
          {[1, 2, 3].map((step) => (
            <div
              key={step}
              className={`w-10 h-10 flex items-center justify-center rounded-full font-bold z-10
              ${
                activeStep >= step
                  ? "bg-blue-500 text-white"
                  : "bg-gray-300 text-gray-700"
              }`}
            >
              {step}
            </div>
          ))}
        </div>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-6 mt-12">

        {/* Card 1 */}
        <div
          className={`p-6 rounded-2xl shadow-md transition-all
          ${
            activeStep === 1
              ? "border-2 border-yellow-400 bg-white scale-105"
              : "bg-gray-100"
          }`}
        >
          <div className="flex justify-center">
            <Image src="/how1.webp" alt="step1" width={120} height={120} />
          </div>
          <h2 className="text-lg font-bold text-center mt-4">
            Fill Basic Details
          </h2>
          <p className="text-center">
Provide your personal and financial details to help us find the best loan options.
</p>
        </div>

        {/* Card 2 */}
        <div
          className={`p-6 rounded-2xl shadow-md transition-all
          ${
            activeStep === 2
              ? "border-2 border-yellow-400 bg-white scale-105"
              : "bg-gray-100"
          }`}
        >
          <div className="flex justify-center">
            <Image src="/how2.webp" alt="step2" width={120} height={120} />
          </div>
          <h2 className="text-lg font-bold text-center mt-4">
            Choose an Offer
          </h2>
          <p className="text-center">Browse through loan offers and select the one that fits your requirements.</p>
        </div>

        {/* Card 3 */}
        <div
          className={`p-6 rounded-2xl shadow-md transition-all
          ${
            activeStep === 3
              ? "border-2 border-yellow-400 bg-white scale-105"
              : "bg-gray-100"
          }`}
        >
          <div className="flex justify-center">
            <Image src="/how3.webp" alt="step3" width={120} height={120} />
          </div>
          <h2 className="text-lg font-bold text-center mt-4">
            Get Instant Approval
          </h2>
          <p className="text-center">Submit your documents online and receive money directly in your bank account.</p>
        </div>
         
      </div>

    </div>
  );
}