import React from 'react';

/**
 * MissionSection - Clones the core philosophy section of the Grande Loge Nationale Togolaise website.
 * Features a white background, a faint watermark of the square and compass symbol, 
 * high-centered text, and an outlined button.
 */
const MissionSection: React.FC = () => {
  return (
    <section 
      className="relative overflow-hidden bg-white py-[80px] md:py-[100px]"
      aria-label="Mission Statement"
    >
      {/* Watermark Background */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center opacity-[0.05]"
        style={{
          backgroundImage: `url('https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3fb504f2-ee4d-4d1f-ae14-1267095a93ca-glnt-tg/assets/svgs/912px-Masonic_SquareCompassesG_svg-871x1024-1.png')`,
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundSize: '400px',
        }}
      />

      <div className="container relative z-10 mx-auto px-4">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-6">
          
          {/* Top slogan */}
          <h3 className="font-display text-[14px] md:text-[16px] font-bold uppercase tracking-wider text-black">
            Nous œuvrons pour l'harmonie, pas pour la discorde.
          </h3>

          {/* Main poetic title */}
          <h2 className="font-serif text-[28px] md:text-[36px] font-normal leading-tight text-[#4A90E2] max-w-2xl px-4">
            Sous l&apos;équerre et le compas… <br />
            s&apos;éveille la Sagesse.
          </h2>

          {/* Descriptive mission text */}
          <p className="font-sans text-[16px] md:text-[18px] text-[#404040] leading-[1.6] max-w-3xl px-4">
            En naviguant dans un monde dominé par le matérialisme et les conflits,<br className="hidden md:block" />
            nous cultivons la fraternité et l&apos;unité comme antidotes à la division.
          </p>

          {/* Call to Action Button */}
          <div className="pt-6">
            <a 
              href="https://glnt.tg/textes-fondamentaux/"
              className="group flex items-center justify-center gap-2 border-[2px] border-[#4A90E2] text-[#4A90E2] font-sans font-bold text-[14px] uppercase px-8 py-3 transition-all duration-400 ease-in-out hover:bg-[#4A90E2] hover:text-white"
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                className="w-4 h-4 transition-transform group-hover:scale-110"
              >
                <path d="M2 13a2 2 0 0 0 2-2V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2" />
                <path d="M12 22V5" />
                <path d="m9 8 3-3 3 3" />
                <path d="M22 17H2" />
                <path d="M22 21H2" />
              </svg>
              Lire les textes fondamentaux
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;