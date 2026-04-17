"use client";

import Lottie from "lottie-react";
import animationData from "../animation.json";
import { FaHome, FaIdCard } from "react-icons/fa";
import { FaMoneyCheck, FaPerson } from "react-icons/fa6";
import Image from "next/image";
import Partners from "../Front 2/page"
import Appsection from "../Front 3/page"
import Loansection from "../Eligibility/page"
import { useModal } from "../globalcontext/model";
import HappyCustomers from "../Customers/page";
import Howitworks from "../work/page"

export default function Front() {
  type ModalContextType = {
    openModal: () => void;
  };
  const { openModal } = useModal() as ModalContextType; // ✅ ADD THIS
  return (
    <>
      {/* HERO SECTION */}
      <div className="grid grid-cols-1 md:grid-cols-2 mt-24 px-4 md:px-10 gap-10 items-center">

        {/* LEFT */}
        <section className="text-center md:text-left">
          <h1 className="text-2xl md:text-4xl font-bold leading-snug">
            Empowering Every Indian with{" "}
            <span className="text-amber-500">Instant Loans</span>
          </h1>

          <p className="pt-4 text-sm md:text-base">
            Get the funds you need with{" "}
            <span className="font-bold">
              Quick Approval, minimal paperwork, and fast disbursals.
            </span>{" "}
            Whether it's a small expense or a big dream.
          </p>

          {/* BUTTON GRID */}
          <div className="grid grid-cols-2 gap-4 pt-8">

  {/* Personal */}
  <button
  onClick={openModal}

    className="bg-blue-500 text-white p-3 rounded shadow-lg hover:scale-105 transition"
  >
    <div className="flex justify-center gap-2 text-sm font-semibold">
      <FaPerson /> Personal
    </div>
    <p className="text-xs">Apply Now</p>
  </button>

  {/* Business */}
  <button
   onClick={openModal}
    className="bg-green-500 text-white p-3 rounded shadow-lg hover:scale-105 transition"
  >
    <div className="flex justify-center gap-2 text-sm font-semibold">
      <FaIdCard /> Business
    </div>
    <p className="text-xs">Apply Now</p>
  </button>

  {/* Home */}
  <button
    onClick={openModal}
    className="bg-orange-500 text-white p-3 rounded shadow-lg hover:scale-105 transition"
  >
    <div className="flex justify-center gap-2 text-sm font-semibold">
      <FaHome /> Home
    </div>
    <p className="text-xs">Apply Now</p>
  </button>

  {/* Gold */}
  <button
    onClick={openModal}
    className="bg-yellow-500 text-white p-3 rounded shadow-lg hover:scale-105 transition"
  >
    <div className="flex justify-center gap-2 text-sm font-semibold">
      <FaMoneyCheck /> Gold
    </div>
    <p className="text-xs">Apply Now</p>
  </button>

</div>
        </section>

        {/* RIGHT (ANIMATION) */}
        <section className="flex justify-center">
          {/* <Lottie animationData={animationData} loop={true} className="w-64 md:w-96" /> */}
                            <video
  autoPlay
  loop
  muted
  playsInline
  className="w-full object-cover mt-20 rounded-lg shadow-lg mx-auto"
>
  <source src="/e.mp4" type="video/mp4" />
</video>
        </section>
      </div>

      {/* FEATURES SECTION */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 md:px-10 py-10">

        {[
          {
            title: "Your trust is our greatest strength",
            desc: "We believe in you—no collateral, no security deposits.",
          },
          {
            title: "Fast Support, Anytime",
            desc: "Quick response, reliable solutions!",
          },
          {
            title: "Unlimited Credit Access",
            desc: "Withdraw funds anytime, 24/7.",
          },
          {
            title: "Safe, Secure & Trusted",
            desc: "High security with RBI-approved institutions.",
          },
        ].map((item, index) => (
          <div
            key={index}
            className="relative bg-gray-100 p-5 rounded-2xl shadow-lg 
            hover:bg-blue-50 hover:-translate-y-3 transition-all duration-300
            after:content-[''] after:absolute after:bottom-0 after:left-0 
            after:h-1 after:w-0 after:bg-blue-500 
            after:transition-all after:duration-300 
            hover:after:w-[40%]"
          >
            <h1 className="text-lg md:text-xl font-bold">{item.title}</h1>
            <p className="pt-2 text-sm">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* LAST SECTION */}
      <div className="flex  md:flex-row items-center justify-center px-4 md:px-10 py-10 gap-17">
             <section className="">
                    <video
  autoPlay
  loop
  muted
  playsInline
  className="w-full object-cover mt-20 rounded-lg shadow-lg mx-auto"
>
  <source src="/i.mp4" type="video/mp4" />
</video>
        </section>
        <section className="justify-center">
          <h1 className="text-xl md:text-2xl font-bold text-center md:text-left">
            Avail Instant Loans from
            <span className="text-blue-500">₹2,000 to 20 Lakhs</span>
            Quick, Hassle-Free, and Secure
          </h1>
          <p>With <span className="text-blue-500">KeshvaCredit,</span> achieve your goals effortlessly. We are on a Mission to ensure <span className="text-purple-500">financial inclution </span> for every Indian!</p>
        </section>
   
        
      </div>
      <Partners />
      <Appsection />
      <Loansection />
     <HappyCustomers/>
      <Howitworks/>

    </>
  );
}