import React from 'react';
import Image from 'next/image';

/**
 * Footer component for the Grande Loge Nationale Togolaise website.
 * Features the symbolic blue background, Square and Compass icon, 
 * and specific copyright information.
 */
const Footer: React.FC = () => {
  // Asset for the Square and Compass icon at the top of the footer
  const footerIcon = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3fb504f2-ee4d-4d1f-ae14-1267095a93ca-glnt-tg/assets/svgs/912px-Masonic_SquareCompassesG_svg-871x1024-1.png";

  return (
    <footer className="bg-[#4A90E2] w-full py-[40px] md:py-[60px] flex flex-col items-center justify-center">
      <div className="container mx-auto px-4 flex flex-col items-center">
        {/* Symbolic Compass and Square Icon */}
        <div className="mb-4">
          <div className="relative w-[50px] h-[50px] md:w-[60px] md:h-[60px]">
            <Image
              src={footerIcon}
              alt="Masonic Square and Compasses"
              fill
              style={{ objectFit: 'contain' }}
              priority
            />
          </div>
        </div>

        {/* Copyright Text */}
        <div className="text-center">
          <p className="text-white font-display text-[14px] md:text-[15px] font-normal tracking-wide">
            © 2025 - G∴L∴N∴T∴
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;