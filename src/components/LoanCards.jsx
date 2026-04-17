"use client";
import React from "react";
import { useEffect, useState } from "react";

export default function IntroVideo({ children }) {
  const [showVideo, setShowVideo] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowVideo(false);
    }, 5000); // ⏱️ 5 seconds

    return () => clearTimeout(timer);
  }, []);

  if (showVideo) {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
        <video autoPlay muted className="w-full h-full object-cover">
          <source src="/c.mp4" type="video/mp4" />
        </video>
      </div>
    );
  }

  return <>{children}</>;
}