import React from "react";
export function Badge({ className = "", ...props }) {
  return <span {...props} className={`inline-flex items-center px-2 py-1 text-xs rounded-md border ${className}`} />;
}
