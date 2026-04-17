"use client";
import { useState } from "react";
import { FaBars, FaTimes, FaChevronDown } from "react-icons/fa";
import Image from "next/image";
import { useModal } from "../globalcontext/model";
import Link from "next/link";

export default function NavPage() {
  type ModalContextType = {
    openModal: () => void;
  };

  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState(false);

  const { openModal } = useModal() as ModalContextType;

  return (
    <nav className="text-black bg-blue-50 fixed w-full top-0 z-50 shadow-xl">
      <div className="flex justify-between items-center px-6 py-3">
        
        {/* Logo */}
        <Link href="/" onClick={() => setOpen(false)}>
          <Image
            src="/logo.webp"
            alt="App Preview"
            width={200}
            height={100}
          />
        </Link>

        {/* Mobile Menu Button */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-xl">
          {open ? <FaTimes /> : <FaBars />}
        </button>

        {/* Menu */}
        <ul
          className={`
            ${open ? "flex" : "hidden"} 
            md:flex flex-col md:flex-row gap-6 
            fixed md:static 
            top-0 left-0 w-full h-screen md:h-auto 
            bg-black/40 md:bg-transparent 
            justify-center items-center z-50
          `}
        >
          <div className="bg-white md:bg-transparent p-6 rounded-xl md:p-0 flex flex-col md:flex-row gap-6 text-center">

            <li className="p-3 md:p-2 hover:bg-blue-500 rounded-2xl hover:text-white">
              <Link href="/" onClick={() => setOpen(false)}>Home</Link>
            </li>

            {/* Dropdown */}
            <li className="relative p-3 md:p-2 hover:bg-blue-500 rounded-2xl hover:text-white">
              <button
                onClick={() => setDropdown(!dropdown)}
                className="flex items-center gap-1 justify-center"
              >
                Our Products <FaChevronDown size={12} />
              </button>

              {dropdown && (
                <ul className="bg-white text-black mt-2 rounded shadow-lg w-40 mx-auto md:absolute md:left-0">
                  
                  <li className="hover:bg-gray-200">
                    <button
                      onClick={() => {
                        openModal();
                        setOpen(false);
                      }}
                      className="p-2 w-full text-left"
                    >
                      Personal Loan
                    </button>
                  </li>

                  <li className="hover:bg-gray-200">
                    <button
                      onClick={() => {
                        openModal();
                        setOpen(false);
                      }}
                      className="p-2 w-full text-left"
                    >
                      Home Loan
                    </button>
                  </li>

                  <li className="hover:bg-gray-200">
                    <button
                      onClick={() => {
                        openModal();
                        setOpen(false);
                      }}
                      className="p-2 w-full text-left"
                    >
                      Business Loan
                    </button>
                  </li>

                  <li className="hover:bg-gray-200">
                    <button
                      onClick={() => {
                        openModal();
                        setOpen(false);
                      }}
                      className="p-2 w-full text-left"
                    >
                      Credit Loan
                    </button>
                  </li>

                </ul>
              )}
            </li>

            <li className="p-3 md:p-2 hover:bg-blue-500 rounded-2xl hover:text-white">
              <Link href="/About" onClick={() => setOpen(false)}>About</Link>
            </li>

            <li className="p-3 md:p-2 hover:bg-blue-500 rounded-2xl hover:text-white">
              <Link href="/Quick-Links" onClick={() => setOpen(false)}>Our Links</Link>
            </li>

            <li className="p-3 md:p-2 hover:bg-blue-500 rounded-2xl hover:text-white">
              <Link href="/Contact" onClick={() => setOpen(false)}>Contact</Link>
            </li>

          </div>
        </ul>

        {/* Sign In Button */}
        <button
          onClick={() => {
            openModal();
            setOpen(false);
          }}
          className="bg-blue-200 px-4 py-1 rounded hover:bg-blue-700 transition font-bold hover:text-white whitespace-nowrap"
        >
          Sign In
        </button>

      </div>
    </nav>
  );
}