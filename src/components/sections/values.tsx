import React from 'react';
import Image from 'next/image';

const ValuesSection = () => {
  // Asset links from the provided list
  const assets = {
    wisdom: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3fb504f2-ee4d-4d1f-ae14-1267095a93ca-glnt-tg/assets/images/wisdom-2.png",
    unity: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3fb504f2-ee4d-4d1f-ae14-1267095a93ca-glnt-tg/assets/images/Unity-3.png",
    light: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3fb504f2-ee4d-4d1f-ae14-1267095a93ca-glnt-tg/assets/images/Light-4.png",
  };

  const values = [
    {
      title: "La Sagesse",
      description: "L'aspiration à la compréhension profonde et à l'exercice du jugement éclairé",
      icon: assets.wisdom,
      alt: "Icône La Sagesse",
    },
    {
      title: "L'Unité",
      description: "L'engagement envers la fraternité universelle et l'unité parmi les diverses cultures et croyances",
      icon: assets.unity,
      alt: "Icône L'Unité",
    },
    {
      title: "La Lumière",
      description: "La quête de la connaissance et de l'illumination intellectuelle et spirituelle",
      icon: assets.light,
      alt: "Icône La Lumière",
    },
  ];

  return (
    <section className="bg-[#F4F6F8] py-[80px] md:py-[100px]">
      <div className="container mx-auto max-w-[1140px] px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
          {values.map((value, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center text-center group"
            >
              {/* Icon Container */}
              <div className="mb-6 w-[80px] h-[80px] flex items-center justify-center transition-transform duration-400 ease-in-out group-hover:scale-110">
                <Image
                  src={value.icon}
                  alt={value.alt}
                  width={80}
                  height={80}
                  className="object-contain"
                />
              </div>

              {/* Title */}
              <h3 className="font-serif text-[24px] font-bold uppercase tracking-[0.05em] text-[#000000] mb-4">
                {value.title}
              </h3>

              {/* Description */}
              <p className="font-sans text-[16px] leading-[1.6] text-[#404040] max-w-[300px]">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValuesSection;