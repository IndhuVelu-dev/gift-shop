import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#f7ede2] text-theme-primary-darker py-6 px-4 mt-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-gray-700">
          &copy; {new Date().getFullYear()} GiftShop. All rights reserved.
        </div>
        <div className="flex gap-4">
          <a href="#" aria-label="Instagram" className="hover:text-theme-primary transition-colors">
            <svg width="24" height="24" fill="currentColor" className="inline-block"><path d="M7 2C4.243 2 2 4.243 2 7v10c0 2.757 2.243 5 5 5h10c2.757 0 5-2.243 5-5V7c0-2.757-2.243-5-5-5H7zm0 2h10c1.654 0 3 1.346 3 3v10c0 1.654-1.346 3-3 3H7c-1.654 0-3-1.346-3-3V7c0-1.654 1.346-3 3-3zm5 2.5A4.5 4.5 0 1 0 16.5 9 4.505 4.505 0 0 0 12 4.5zm0 2A2.5 2.5 0 1 1 9.5 9 2.5 2.5 0 0 1 12 6.5zm5.25.75a1 1 0 1 0 1 1a1 1 0 0 0-1-1z"/></svg>
          </a>
          <a href="#" aria-label="Facebook" className="hover:text-theme-primary transition-colors">
            <svg width="24" height="24" fill="currentColor" className="inline-block"><path d="M22 12A10 10 0 1 0 12 22v-7h-2v-3h2v-2c0-2.07 1.23-3.22 3.13-3.22c.91 0 1.87.16 1.87.16v2.06h-1.05c-1.04 0-1.36.65-1.36 1.32v1.68h2.31l-.37 3h-1.94v7A10 10 0 0 0 22 12z"/></svg>
          </a>
          <a href="#" aria-label="Twitter" className="hover:text-theme-primary transition-colors">
            <svg width="24" height="24" fill="currentColor" className="inline-block"><path d="M22.46 6c-.77.35-1.6.59-2.47.7a4.3 4.3 0 0 0 1.88-2.37a8.59 8.59 0 0 1-2.72 1.04A4.28 4.28 0 0 0 11.5 10.5c0 .34.04.67.1.99A12.13 12.13 0 0 1 3 5.16a4.28 4.28 0 0 0 1.32 5.71a4.24 4.24 0 0 1-1.94-.54v.05a4.28 4.28 0 0 0 3.44 4.19a4.3 4.3 0 0 1-1.93.07a4.29 4.29 0 0 0 4 2.98A8.6 8.6 0 0 1 2 19.54a12.13 12.13 0 0 0 6.56 1.92c7.88 0 12.2-6.53 12.2-12.2c0-.19 0-.37-.01-.56A8.7 8.7 0 0 0 24 4.59a8.48 8.48 0 0 1-2.54.7z"/></svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
