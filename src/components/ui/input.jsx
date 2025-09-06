import React from "react";
export function Input({ className = "", ...props }) {
  return <input {...props} className={`rounded-md px-3 py-2 bg-white/10 border border-white/20 text-white outline-none ${className}`} />;
}
