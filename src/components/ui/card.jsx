import React from "react";
export function Card({ className = "", ...props }) {
  return <div {...props} className={`rounded-xl border border-white/10 ${className}`} />;
}
