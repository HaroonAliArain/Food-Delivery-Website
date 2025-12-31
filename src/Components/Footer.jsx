import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-t from-gray-900 to-gray-800 text-gray-300 py-8 border-t border-gray-700">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center gap-4">
        {/* Logo with animation */}
        <div className="transform transition-transform duration-300 hover:scale-105">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
            Foodie
          </h2>
          <div className="h-0.5 w-12 bg-gradient-to-r from-green-400 to-emerald-300 mx-auto mt-1 rounded-full"></div>
        </div>

        <p className="text-sm text-center max-w-md leading-relaxed text-gray-200 px-4">
          Fresh food, fast delivery, bringing your favorite meals straight to your door{" "}
          <span className="inline-block animate-bounce">🍔</span>
        </p>

        <div className="w-24 h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent my-2"></div>

        <div className="flex flex-col items-center gap-2">
          <p className="text-xs text-gray-400 transition-colors duration-300 hover:text-gray-300">
            © {currentYear} Foodie. All rights reserved.
          </p>
          
          <div className="flex gap-2 mt-1">
            <div className="w-1 h-1 rounded-full bg-gray-600"></div>
            <div className="w-1 h-1 rounded-full bg-gray-600"></div>
            <div className="w-1 h-1 rounded-full bg-gray-600"></div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;