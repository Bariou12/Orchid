"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";

const Header = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Asset from the provided list
  const logoUrl = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3fb504f2-ee4d-4d1f-ae14-1267095a93ca-glnt-tg/assets/images/cropped-logo-1-1.png";

  return (
    <header className="fixed top-0 left-0 w-full z-[99] bg-white shadow-[0_0_10px_0_rgba(0,0,0,0.08)]">
      <div className="max-w-[1140px] mx-auto px-2.5 md:px-0 h-[100px] md:h-[132px] flex items-center justify-between">
        
        {/* Left: Logo and Organization Title */}
        <div className="flex items-center gap-2.5 md:gap-5">
          {/* Logo Container */}
          <div className="w-[80px] h-[80px] md:w-[92px] md:h-[92px] flex-shrink-0 relative overflow-hidden">
            <a href="/">
              <Image
                src={logoUrl}
                alt="GLNT Logo"
                width={92}
                height={92}
                className="object-contain"
                priority
              />
            </a>
          </div>

          {/* Branding Text */}
          <div className="flex flex-col justify-center">
            <div className="h-auto">
              <a 
                href="/" 
                className="text-[#D4B74E] text-[24px] md:text-[35px] font-serif leading-tight hover:opacity-80 transition-opacity"
                style={{ fontFamily: "'PT Serif', serif" }}
              >
                G∴L∴N∴T∴
              </a>
            </div>
            <h2 
              className="text-[#404040] text-[14px] md:text-[22px] font-serif leading-tight font-bold md:font-normal"
              style={{ fontFamily: "'PT Serif', serif", color: "rgb(51, 51, 51)" }}
            >
              Grande Loge Nationale <br className="hidden md:block" /> Togolaise
            </h2>
          </div>
        </div>

        {/* Right: Navigation Menu */}
        <nav className="hidden md:block">
          <ul className="flex items-center gap-8">
            <li 
              className="relative group"
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <button 
                className="flex items-center gap-1 text-[#404040] hover:text-[#4A90E2] font-display text-[15px] font-medium uppercase transition-colors"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                G∴L∴N∴T∴
                <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Dropdown Menu */}
              <div 
                className={`absolute top-full right-0 mt-0 w-56 bg-white shadow-lg border-t-2 border-[#4A90E2] transition-all duration-300 origin-top overflow-hidden
                  ${isDropdownOpen ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0 pointer-events-none'}`}
              >
                <ul className="py-2">
                  <li>
                    <a href="/historique" className="block px-6 py-3 text-[14px] text-[#404040] hover:bg-[#F4F6F8] hover:text-[#4A90E2] transition-colors border-b border-gray-100">
                      Historique
                    </a>
                  </li>
                  <li>
                    <a href="/les-ggmm" className="block px-6 py-3 text-[14px] text-[#404040] hover:bg-[#F4F6F8] hover:text-[#4A90E2] transition-colors border-b border-gray-100">
                      Les GGMM
                    </a>
                  </li>
                  <li>
                    <a href="/textes-fondamentaux" className="block px-6 py-3 text-[14px] text-[#404040] hover:bg-[#F4F6F8] hover:text-[#4A90E2] transition-colors border-b border-gray-100">
                      Textes fondamentaux
                    </a>
                  </li>
                  <li>
                    <a href="/les-rites" className="block px-6 py-3 text-[14px] text-[#404040] hover:bg-[#F4F6F8] hover:text-[#4A90E2] transition-colors">
                      Les Rites
                    </a>
                  </li>
                </ul>
              </div>
            </li>

            <li>
              <a 
                href="/contact" 
                className="text-[#404040] hover:text-[#4A90E2] font-display text-[15px] font-medium uppercase transition-colors"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>

        {/* Mobile Menu Toggle (Simplified) */}
        <div className="md:hidden">
          <button className="p-2 text-[#404040]">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>

      </div>
    </header>
  );
};

export default Header;