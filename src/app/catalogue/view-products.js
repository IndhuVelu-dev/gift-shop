"use client";
import React, { useState, useEffect } from "react";

export default function ViewProducts({ products }) {
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200
  );

  useEffect(() => {
    function handleResize() {
      setWindowWidth(window.innerWidth);
    }
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Responsive grid columns like home page
  let gridCols = "grid-cols-2";
  if (windowWidth >= 1280) gridCols = "xl:grid-cols-4";
  else if (windowWidth >= 1024) gridCols = "lg:grid-cols-3";
  else if (windowWidth >= 768) gridCols = "md:grid-cols-2";
  else gridCols = "grid-cols-2";

  return (
    <div className={`grid ${gridCols} gap-3 sm:gap-6 md:gap-6 lg:gap-8`}>
      {products.map((product) => (
        <div key={product.id} className="group cursor-pointer">
          <div className="bg-white rounded-xl sm:rounded-2xl shadow-md sm:shadow-lg overflow-hidden hover:shadow-xl sm:hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 sm:hover:-translate-y-2 border border-gray-100 flex flex-col h-full">
            <div className="h-32 sm:h-40 md:h-48 lg:h-64 relative overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700"
                style={{ display: "block" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <div className="p-3 sm:p-4 md:p-6 text-left flex flex-col flex-1">
              <h4 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold text-gray-800 mb-2 group-hover:text-theme-primary transition-colors duration-300 truncate">
                {product.name}
              </h4>
              <div className="flex items-center mb-2">
                <div className="flex text-yellow-400 mr-2">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-4 h-4 ${i < Math.round(product.rating) ? 'fill-current' : 'fill-gray-300'}`}
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-xs text-gray-600">{product.rating?.toFixed(1) ?? "4.5"}</span>
              </div>
              <div className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-theme-primary mb-2 group-hover:scale-110 transition-transform duration-300">
                ₹{product.price}
              </div>
              <button
                className="bg-theme-brown text-white rounded-lg px-4 py-2 text-sm font-semibold mt-auto hover:bg-theme-brown-dark transition-all duration-200"
                onClick={() => alert("Added to cart!")}
              >
                Order
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

