"use client";
import Image from "next/image";
export default function page(){
    return(
        <>
        <div className=" text-center m-6">
            <h1 className="text-3xl font-bold">
                Our Trusted Partners
            </h1>
            <p>We collaborate with leading financial partners who believe in <span>quality over quantity</span> and deliver exellence.</p>
        </div>
        <div>
      
    <div className="overflow-hidden w-full  py-10">
  
  <div className="flex w-max animate-scroll gap-16 items-center">
    
    {/* ORIGINAL LOGOS */}
    <Image src="/zype.png" width={120} height={60} alt="zype" />
    <Image src="/moneyview.png" width={120} height={60} alt="moneyview" />
    <Image src="/ramfincorp.png" width={120} height={60} alt="ram" />
    <Image src="/download.png" width={120} height={60} alt="fatakpay" />
    <Image src="/olyv.png" width={120} height={60} alt="olyv" />
    <Image src="/mpocket.png" width={120} height={60} alt="mpocket" />
    <Image src="/salaryontime.png" width={120} height={60} alt="salary" />
    <Image src="/instantmudra.png" width={120} height={60} alt="instant" />
    <Image src="/clickmyloan.png" width={120} height={60} alt="loan" />
    <Image src="/trustpaisa.png" width={120} height={60} alt="trust" />
    <Image src="/creditsea.png" width={120} height={60} alt="credit" />
    <Image src="/branch.png" width={120} height={60} alt="branch" />
    <Image src="/download.jpg" width={120} height={60} alt="mudra" />
    <Image src="/PayMe-Logo.wine.svg" width={120} height={60} alt="payme" />
    <Image src="/kamakshi.png" width={120} height={60} alt="kamakshi" />

    {/* DUPLICATE SAME LOGOS (IMPORTANT) */}
    <Image src="/zype.png" width={120} height={60} alt="zype" />
    <Image src="/moneyview.png" width={120} height={60} alt="moneyview" />
    <Image src="/ramfincorp.png" width={120} height={60} alt="ram" />
    <Image src="/fatakpay.png" width={120} height={60} alt="fatakpay" />
    <Image src="/olyv.png" width={120} height={60} alt="olyv" />
    <Image src="/mpocket.png" width={120} height={60} alt="mpocket" />
    <Image src="/salaryontime.png" width={120} height={60} alt="salary" />
    <Image src="/instantmudra.png" width={120} height={60} alt="instant" />
    <Image src="/clickmyloan.png" width={120} height={60} alt="loan" />
    <Image src="/trustpaisa.png" width={120} height={60} alt="trust" />
    <Image src="/creditsea.png" width={120} height={60} alt="credit" />
    <Image src="/branch.png" width={120} height={60} alt="branch" />
    <Image src="/mudraboxx.png" width={120} height={60} alt="mudra" />
    <Image src="/payme.png" width={120} height={60} alt="payme" />
    <Image src="/kamakshi.png" width={120} height={60} alt="kamakshi" />

  </div>

  

</div>
  
        </div>
         <div className=" py-16 px-4">
      
      <h2 className="text-3xl font-bold text-center mb-2">
        Our Certifications
      </h2>
      <p className=" text-center mb-6">Trusted and certified by recognized authorities</p>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">

        {/* MSME Card */}
        <div className="bg-green-100 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 text-center">
          <div className="text-5xl mb-4">🏢</div>
          <h3 className="text-xl font-semibold mb-2">
            MSME Registered
          </h3>
          <p className="">
            We are officially registered under MSME, ensuring compliance 
            with government standards and supporting small business growth.
          </p>
        </div>

        {/* ISO Card */}
        <div className="bg-blue-100 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 text-center">
          <div className="text-5xl mb-4">📜</div>
          <h3 className="text-xl font-semibold mb-2">
            ISO Certified
          </h3>
          <p className="">
            Our processes meet international ISO standards, ensuring 
            quality, reliability, and excellence in our services.
          </p>
        </div>

      </div>
  
    </div>
      </>
    );
}