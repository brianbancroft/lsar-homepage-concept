"use client";

import { Phone } from "lucide-react";
import { usePathname } from "next/navigation";

export function EmergencyFab() {
  const pathname = usePathname();

  // Optional: hide on donate page
  if (pathname === "/donate") {
    return null;
  }

  return (
    <a
      href="tel:911"
      aria-label="Call 911 for emergency"
      className="
        fixed bottom-6 right-6 z-40
        md:hidden
        w-14 h-14
        bg-red-600
        rounded-full
        flex items-center justify-center
        text-white
        shadow-lg
        opacity-90
        active:opacity-100
        hover:opacity-100
        transition-opacity
        duration-200
      "
    >
      <Phone className="h-6 w-6" fill="currentColor" />
    </a>
  );
}
