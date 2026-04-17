"use client";

export default function ContactPage() {
  return (
    <div className="mt-40 px-4 md:px-10 lg:px-20 mt">
      
      {/* Heading */}
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold ">Get In Touch</h1>
        <p className="text-gray-500 text-sm mt-2">
          We'd love to hear from you. Fill out the form below and we'll get back to you soon.
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* LEFT SIDE - FORM */}
        <div className="border rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-6 text-center">
            Ready to Get Started?
          </h2>

          <form className="space-y-4">

            <div>
              <label className="text-sm">Your Name</label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full border rounded-lg px-4 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div>
              <label className="text-sm">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full border rounded-lg px-4 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div>
              <label className="text-sm">Phone</label>
              <input
                type="text"
                placeholder="+91 9876543210"
                className="w-full border rounded-lg px-4 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div>
              <label className="text-sm">Message</label>
              <textarea
                rows={4}
                placeholder="Write your message..."
                className="w-full border rounded-lg px-4 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div className="flex items-center gap-2 text-sm">
              <input type="checkbox" />
              <span>
                We can contact you via Email, WhatsApp, SMS, RCS, or Call.
              </span>
            </div>

            <button
              type="submit"
              className="w-full bg-gray-600 text-white py-2 rounded-lg hover:bg-gray-800 transition"
            >
              Send Message
            </button>

          </form>
        </div>

        {/* RIGHT SIDE */}
        <div className="space-y-6">

          {/* Address */}
          <div className="border rounded-xl p-5 shadow-sm">
            <h3 className="font-semibold mb-2">Our Address</h3>
            <p className="text-sm text-gray-600">
              233, Thakar Basti, Bagichi Mohalla, Dharamshala Road,
              Fatehabad-125050
            </p>
          </div>

          {/* Contact */}
          <div className="border rounded-xl p-5 shadow-sm">
            <h3 className="font-semibold mb-2">Contact</h3>
            <p className="text-sm text-gray-600">
              keshvacredit@gmail.com
            </p>
          </div>

          {/* Working Hours */}
          <div className="border rounded-xl p-5 shadow-sm">
            <h3 className="font-semibold mb-2">Working Hours</h3>
            <p className="text-sm text-gray-600">
              Mon - Fri: 09:00 AM - 05:00 PM <br />
              Sat - Sun: 09:00 AM - 01:00 PM
            </p>
          </div>

          {/* Google Map */}
          <div className="rounded-xl overflow-hidden shadow-sm">
            <iframe
              src="https://www.google.com/maps?q=Fatehabad,Haryana&output=embed"
              width="100%"
              height="250"
            
              className="border-0 w-full"
            ></iframe>
          </div>

        </div>

      </div>
  
    <div className="mt-20 px-4 md:px-10 lg:px-20 text-center">

      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
        Why Choose KeshvaCredit?
      </h2>

      <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-sm md:text-base">
        As a trusted loan aggregator, we connect you with multiple lenders, so you can compare
        offers, get the best rates, and secure financing that fits your needs.
      </p>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">

        {/* Card 1 */}
        <div className="border-2 border-blue-400 rounded-2xl p-6 text-left shadow-sm hover:shadow-lg transition">
          <h3 className="text-lg font-semibold mb-3">
            ✓ Multiple Lender Options
          </h3>
          <p className="text-gray-600 text-sm">
            Access loans from a wide network of trusted banks and NBFCs — all in one place.
          </p>
        </div>

        {/* Card 2 */}
        <div className="border-2 border-blue-400 rounded-2xl p-6 text-left shadow-sm hover:shadow-lg transition">
          <h3 className="text-lg font-semibold mb-3">
            ✓ Best Rate Comparison
          </h3>
          <p className="text-gray-600 text-sm">
            Compare interest rates, processing fees, and terms instantly to find the most affordable option.
          </p>
        </div>

        {/* Card 3 */}
        <div className="border-2 border-blue-400 rounded-2xl p-6 text-left shadow-sm hover:shadow-lg transition">
          <h3 className="text-lg font-semibold mb-3">
            ✓ Quick & Hassle-Free
          </h3>
          <p className="text-gray-600 text-sm">
            Apply once and get matched with multiple offers — no need to approach each lender individually.
          </p>
        </div>

      </div>
    </div>
  
    </div>
  );
}