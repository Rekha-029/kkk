"use client";
import Image from "next/image";

export default function about() {
  return (
    <>
      {/* HERO SECTION */}
      <div className="text-center px-4 sm:px-10 bg-[url('/bg.avif')] h-75 sm:h-87.5 bg-cover bg-center text-white flex flex-col justify-center mt-20">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">
          1ST Loan <span className="text-orange-600">Marketplace</span> - Simplifying Your Loan <span className="text-orange-600">Journey</span>
        </h1>
        <p className="mt-3 text-sm sm:text-base max-w-2xl mx-auto">
          Simplifying the Borrowing Experience with instant approvals, best interest rates and trusted lenders.
        </p>
      </div>

      {/* WHAT MAKES US SPECIAL */}
      <div className="text-center mt-10 px-4 sm:px-10">
        <h1 className="font-bold text-2xl sm:text-3xl underline">
          What Makes Us Special
        </h1>
        <p className="pt-3 text-sm sm:text-base max-w-3xl mx-auto">
          At KeshvaCredit, we believe financial solutions should be simple, transparent, and tailored.
        </p>
      </div>

      {/* FEATURES GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4 sm:px-10 lg:px-20 mt-8 bg-green-100 p-6 rounded-2xl">

        {[
          { img: "/fa.gif", text: "Fast Approval" },
          { img: "/1.gif", text: "Quick Disbursal" },
          { img: "/b.jpg", text: "100% Paperless" },
          { img: "/a.gif", text: "Wide Product Range" },
          { img: "/c.gif", text: "Hassle-free Docs" },
          { img: "/d.gif", text: "Safe Data Ecosystem" },
        ].map((item, i) => (
          <div key={i} className="flex flex-col items-center text-center p-4 bg-white rounded-xl shadow">
            <Image src={item.img} alt="" width={50} height={50} />
            <p className="mt-2 text-sm sm:text-base font-medium">{item.text}</p>
          </div>
        ))}
      </div>

      {/* WHO WE ARE */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 px-4 sm:px-10 lg:px-20 mt-10 items-center bg-gray-100 p-6 rounded-2xl">
        
        <div>
          <h1 className="text-2xl md:text-3xl font-bold mb-4">
            Who We Are
          </h1>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            At KeshvaCredit, we revolutionize the lending experience by connecting borrowers with trusted lenders.
          </p>
        </div>

        <div className="flex justify-center">
          <Image
            src="/e.gif"
            alt="Example"
            width={200}
            height={200}
            className="rounded-xl shadow-lg w-full max-w-sm"
          />
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div className="my-12 px-4 sm:px-10 lg:px-20">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
            How It Works
          </h2>
          <p className="text-gray-500 mt-2 text-sm sm:text-base">
            Our simple three-step process gets you from application to approval—fast.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">

          {[
            { img: "/loan.gif", title: "Select Loan", desc: "Compare & choose your best loan option." },
            { img: "/approval.gif", title: "Instant Approval", desc: "Apply online and get instant approval." },
            { img: "/funds.png", title: "Receive Funds", desc: "Funds quickly transferred to your account." },
          ].map((step, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <div className="bg-white p-5 rounded-full shadow-md mb-4">
                <Image src={step.img} alt="" width={60} height={60} />
              </div>
              <h3 className="text-lg font-semibold">{step.title}</h3>
              <p className="text-gray-500 text-sm mt-2">{step.desc}</p>
            </div>
          ))}

        </div>
      </div>
    </>
  );
}