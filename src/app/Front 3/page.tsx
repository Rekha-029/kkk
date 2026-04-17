"use client";
import Image from "next/image";

export default function appsection (){
    return (
<>
<div className="grid md:grid-cols-2 grid-cols-1 items-center gap-10 px-6 py-16 bg-gray-100 rounded-2xl m-2">

      {/* LEFT SIDE */}
      <div className="pl-10">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Get the <span className="text-green-700">KeshvaCredits </span>App
        </h1>

        <p className="text-gray-600 mb-6">
          Download our app to manage your finances easily and securely.
        </p>

        <div className="flex gap-4">
          {/* Play Store Button */}
          {/* <button className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition"> */}
           <a
  href="https://play.google.com/store"
  target="_blank"
  rel="noopener noreferrer"
>
            <Image
          src="/n.png" // apni image path dalna
          alt="App Preview"
          width={200}
          height={100} className="rounded-2xl hover:scale-110  duration-400  "/></a>
         

        
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex justify-center ">
        <Image
          src="/app-image-latest.webp" // apni image path dalna
          alt="App Preview"
          width={400}
          height={400}
          className="rounded-xl hover:shadow-2xl hover:scale-110  duration-400 "
        />
      </div>

    </div>
</>
    );
}