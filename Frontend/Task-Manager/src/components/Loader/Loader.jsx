
import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom";

const Loader = ({ background = "bg-white/70" }) => {
  useEffect(() => {
    document.body.classList.add("no-scroll");
    return () => {
      document.body.classList.remove("no-scroll");
    };
  }, []);

  // For interactive effect: animate dots
  const [active, setActive] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % 3);
    }, 250);
    return () => clearInterval(interval);
  }, []);

  return ReactDOM.createPortal(
    <div className={`fixed inset-0 z-50 flex justify-center items-center ${background}`}>
      <div className="flex space-x-2">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={`block w-4 h-4 rounded-full bg-indigo-500 transition-all duration-300 ${
              active === i ? "scale-125 opacity-100" : "scale-90 opacity-60"
            }`}
            style={{ animation: `bounce 1s infinite ${i * 0.15}s` }}
          />
        ))}
      </div>
      <style>{`
        @keyframes bounce {
          0%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-16px); }
        }
      `}</style>
    </div>,
    document.body
  );
};

export default Loader;
