"use client";

import { useState } from "react";
import { useModal } from "../globalcontext/model";

export default function GlobalPopup() {

  type ModalContextType = {
  show: boolean;
  closeModal: () => void;
};

const { show, closeModal } = useModal() as ModalContextType;
  const [mobile, setMobile] = useState("");

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">

      <div className="bg-black text-white p-6 rounded-2xl shadow-xl max-w-md w-full relative">

        {/* Close Button */}
        <button
          onClick={closeModal}
          className="absolute top-4 right-4 text-white text-xl"
        >
          ✕
        </button>

        {/* Heading */}
        <h2 className="text-xl font-semibold mb-2">
          Enter Mobile Number
        </h2>

        <p className="text-gray-400 mb-4 text-sm">
          Enter your mobile number to receive an OTP.
        </p>

        {/* Input */}
        <div className="flex items-center border border-gray-600 rounded-lg px-3 py-2 mb-4">
          <span className="mr-2 text-gray-300">+91</span>
          <input
            type="tel"
            placeholder="Enter Mobile Number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            className="bg-transparent outline-none w-full text-white"
          />
        </div>

        {/* Checkbox */}
        <div className="flex items-start gap-2 mb-4 text-sm text-gray-400">
          <input type="checkbox" className="mt-1" />
          <p>
            We can contact you via Email, WhatsApp, SMS, RCS or Call
          </p>
        </div>

        {/* Button */}
        <button
          disabled={mobile.length !== 10}
          className={`w-full py-3 rounded-lg font-semibold ${
            mobile.length === 10
              ? "bg-gray-200 text-black"
              : "bg-gray-500 text-gray-300 cursor-not-allowed"
          }`}
          onClick={() => {
            console.log("OTP sent to:", mobile);
          }}
        >
          Send OTP
        </button>

      </div>
    </div>
  );
}