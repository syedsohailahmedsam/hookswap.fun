"use client";

import { useState, useEffect } from "react";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && !localStorage.getItem("cookies-accepted")) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-700 p-4 z-50">
      <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-300">
          We use cookies for analytics and preferences. By continuing you agree to our use of cookies.
        </p>
        <button
          className="btn-primary text-sm px-4 py-1"
          onClick={() => {
            localStorage.setItem("cookies-accepted", "1");
            setVisible(false);
          }}
        >
          Accept
        </button>
      </div>
    </div>
  );
}
