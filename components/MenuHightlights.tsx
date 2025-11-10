"use client";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css"; 
import { useEffect } from "react";
import Image from "next/image";


const productHighlights = [
  {
    tittle : "Ecpreso Creation",
    desc : "from Ecspresso to mata melek",
    image : "/cover.jpg",
  },

  {
    tittle : "Signature Cupcakes",
    desc : "Manis ga bikin eneg karena pake stevia",
    image : "/formimages.jpg",
  },


  {
    tittle : "Ecpreso Creation",
    desc : "from Ecspresso to mata melek",
    image : "/formimages.jpg",
  }
]

export default function MenuCarousel() {
  // Inisialisasi Keen Slider
  const [sliderRef, instanceRef] = useKeenSlider({
    loop: true,
    mode: "free-snap",
    renderMode: "performance",
    slides: {
      perView: 1, // default smartphone
      spacing: 12,
    },
    breakpoints: {
      "(min-width: 640px)": {
        slides: { perView: 2, spacing: 16 }, // tablet
      },
      "(min-width: 1024px)": {
        slides: { perView: 3, spacing: 20 }, // desktop
      },
    },
  });

  // Autoplay
  useEffect(() => {
    const interval = setInterval(() => {
      instanceRef.current?.next();
    }, 2500);
    return () => clearInterval(interval);
  }, [instanceRef]);

  return (
    <div className="flex justify-center items-center md:mt-20 mt-10">
      <div className="w-11/12 md:w-3/5">
        {/* Header */}
        <div className="text-center flex flex-col gap-2 md:flex-row items-center justify-between mb-8">
          <h2 className="text-2xl font-semibold">Menu Highlights</h2>
          <p className="opacity-50">Full menu available in store and online</p>
        </div>

        {/* Carousel */}
        <div ref={sliderRef} className="keen-slider px-2">
          {productHighlights.map((item, index) => (
            <div
              key={index}
              className="keen-slider__slide relative overflow-hidden rounded-3xl  h-[300px] md:h-[500px]"
            >
              {/* Gambar */}
              <Image
              src={item.image}
              alt={item.tittle}
              fill
              className="object-cover object-center"
              priority={index === 0}/>

              {/* Overlay teks */}
              <div className="absolute bottom-0 w-full bg-black bg-opacity-50 text-white text-center py-3 text-lg">
                <h2 className="text-xl font-semibold">{item.tittle}</h2>
                <p className="text-sm">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
