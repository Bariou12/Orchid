import React from 'react';
import Image from 'next/image';

const HeroSection = () => {
  // Assets from the provided list
  const bgImage = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3fb504f2-ee4d-4d1f-ae14-1267095a93ca-glnt-tg/assets/images/banner-01-5.jpg";
  const logoCrest = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3fb504f2-ee4d-4d1f-ae14-1267095a93ca-glnt-tg/assets/images/cropped-logo-1-1.png";

  return (
    <section 
      className="relative w-full overflow-hidden flex flex-col items-center justify-center min-h-[600px] lg:min-h-[800px]"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'scroll'
      }}
    >
      <div className="container relative z-10 flex flex-col items-center px-4 py-20 text-center lg:items-start lg:text-left">
        {/* Badge */}
        <div className="mb-6">
          <span className="bg-[#E8B13D] text-white font-display text-[14px] font-bold px-[15px] py-[8px] uppercase tracking-wider inline-block">
            Assemblée Générale
          </span>
        </div>

        {/* Title */}
        <h1 className="hero-title text-white max-w-[900px] mb-4 text-[32px] md:text-[40px] lg:text-[48px] font-extrabold leading-[1.1]">
          Assemblée Générale Solennelle d’Installation de la Grande Loge Nationale Togolaise
        </h1>

        {/* Date */}
        <p className="text-white font-sans text-[20px] md:text-[24px] font-normal mb-10">
          Date : 18 janvier 2025
        </p>

        {/* Crest Logo */}
        <div className="flex justify-center lg:justify-start w-full lg:w-auto">
          <div className="relative w-[180px] h-[180px] md:w-[220px] md:h-[220px]">
            <Image 
              src={logoCrest}
              alt="G.L.N.T. Crest"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>
      </div>

      {/* Subtle overlay transition at bottom if needed for integration */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white/10 to-transparent pointer-events-none"></div>
    </section>
  );
};

export default HeroSection;