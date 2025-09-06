import React, { useEffect } from "react";

export function Dialog({ open, onOpenChange, children }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && open && onOpenChange(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/50" onClick={() => onOpenChange(false)} />
      <div className="absolute inset-0 flex items-center justify-center p-4">{children}</div>
    </div>
  );
}

export function DialogContent({ className = "", ...props }) {
  return <div {...props} className={`bg-gray-900 border border-white/20 rounded-xl shadow-2xl ${className}`} />;
}
