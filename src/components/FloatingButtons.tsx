"use client";

import { useState } from "react";
import { BsRobot } from "react-icons/bs";
import { FaLessThanEqual, FaWhatsapp } from "react-icons/fa";
import { IoClose } from "react-icons/io5";

type Message =
  | { type: "text"; sender: "user" | "bot"; text: string }
  | { type: "form" };

export default function FloatingChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      type: "text",
      sender: "bot",
      text: "Hey! How can I help you?",
    },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      type: "text",
      sender: "user",
      text: input,
    };

    setMessages((prev) => [...prev, userMsg]);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          type: "text",
          sender: "bot",
          text:
            "You need to be registered to apply for a loan. Please sign up to continue.",
        },
        { type: "form" },
      ]);
    }, 500);

    setInput("");
  };

  return (
    <>
      {/* Floating Buttons */}
      <div className="fixed bottom-6 right-6 flex gap-4 z-50"> 
        <a href="https://wa.me/918901229195" target="_blank" rel="noopener noreferrer">
          <FaWhatsapp className="w-14 h-14 bg-green-500 p-3 rounded-full text-white shadow-lg" />
        </a>
        <button
          onClick={() => setOpen(!open)}
          className="w-14 h-14 bg-blue-500 rounded-full flex items-center justify-center shadow-lg"
        >
          <BsRobot className="text-white text-2xl" />
        </button>
      </div>

      {/* Chatbox */}
      {open && (
        <div className="fixed bottom-24 right-6 w-80 bg-white rounded-2xl shadow-2xl overflow-hidden z-50">

          {/* Header */}
          <div className="bg-blue-900 text-white flex justify-between items-center px-4 py-3">
            <h1 className="font-semibold">💬 Live Chat</h1>
            <IoClose
              className="text-xl cursor-pointer"
              onClick={() => setOpen(false)}
            />
          </div>

          {/* Messages */}
          <div className="h-72 overflow-y-auto p-3 space-y-3 bg-gray-100">

            {messages.map((msg, i) => (
              <div key={i}>
                
                {/* TEXT */}
                {msg.type === "text" && (
                  <div
                    className={`max-w-[80%] px-3 py-2 rounded-xl text-sm ${
                      msg.sender === "user"
                        ? "bg-blue-200 ml-auto text-right"
                        : "bg-gray-200"
                    }`}
                  >
                    {msg.text}
                  </div>
                )}

                {/* FORM */}
                {msg.type === "form" && (
                  <div className="bg-white p-4 rounded-xl shadow border">
                    <h2 className="font-semibold text-sm">
                      Enter Mobile Number
                    </h2>
                    <p className="text-xs text-gray-500 mt-1">
                      Enter your 10-digit mobile number to get an OTP.
                    </p>

                    <div className="flex items-center mt-3 border rounded-lg px-2 py-2">
                      <span className="text-sm text-gray-500">+91</span>
                      <input
                        type="text"
                        placeholder="Mobile Number"
                        className="ml-2 outline-none text-sm w-full"
                      />
                    </div>

                    <button className="mt-3 w-full bg-blue-600 text-white py-2 rounded-lg text-sm">
                      Continue
                    </button>
                  </div>
                )}

              </div>
            ))}
          </div>

          {/* Input */}
          <div className="flex border-t">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 px-3 py-2 text-sm outline-none"
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button
              onClick={handleSend}
              className="bg-blue-600 text-white px-4"
            >
              Send
            </button>
          </div>

        </div>
      )}
    </>
  );
}