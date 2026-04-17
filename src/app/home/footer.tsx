"use client";
import Link from "next/link";
import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
export default function Page() {
    const [open, setOpen] = useState(false);
     const states = ["rajasthan", "gujarat", "maharashtra", "haryana", "uttar-pradesh", "keral", "sikkim", "odisha", "meghalya", "tamilnadu"];
    
  return (
    <footer className=" mt-auto">
      
      {/* Top Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6">
        
        {/* Column 1 */}
        <div>
          <h2 className="font-semibold mb-3">Company</h2>
          <ul className="space-y-2 text-sm">
            <li>About</li>
            <li>Careers</li>
            <li>Blog</li>
          </ul>
        </div>

        {/* Column 2 */}
        <div>
          <h2 className="font-semibold mb-3">Help</h2>
          <ul className="space-y-2 text-sm">
            <li>Support</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h2 className="font-semibold mb-3">Legal</h2>
          <ul className="space-y-2 text-sm">
            <Link href="/Privacy">
              <li>Privacy</li>
            </Link>
            <Link href="/Terms">
              <li>Terms</li>
            </Link>
          </ul>
        </div>

        {/* Column 4 */}
        <div>
          <h2 className="font-semibold mb-3">Download</h2>
          <ul className="space-y-2 text-sm">
            <li>Android</li>
            <li>iOS</li>
          </ul>
        </div>

      </div>

      {/* Bottom Section */}
     <div className="border-t border-gray-700 text-center text-sm py-4 px-4">
        <p>
          © 2026 KeshvaCredits Service Private Limited. All Rights Reserved - CIN: U70200HR2025PTC129612
        </p>

        {/* Toggle Button */}
        <button
          onClick={() => setOpen(!open)}
          className="mt-4 flex items-center justify-center gap-2 mx-auto font-semibold hover:text-blue-400 transition"
        >
          Click more for loan options
          <span
            className={`transition-transform duration-300 ${
              open ? "rotate-180" : ""
            }`}
          >
            <FaChevronDown />
          </span>
        </button>

        {/* Dynamic Links */}
        {open && (
          <div className="mt-4">
            <h3 className="font-semibold mb-2">
              Personal Loans by State
            </h3>

            <div className="flex flex-wrap justify-center gap-3 ">
              {states.map((stateName) => (
                <Link
                  key={stateName}
                  href={`/loans/${stateName}`}
                  className="text-blue-400 hover:underline capitalize "
                >
                  Personal Loan in {stateName}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

    </footer>
  );
}