"use client";
import BenefitCrausel from "@/components/BenefitCrausel";
import MenuHighlight from "@/components/MenuHightlights";
import Image from "next/image";
import { useEffect, useState } from "react";


export default function Home() {
   const [count1, setCount1] = useState<number>(0);
  const [count2, setCount2] = useState<number>(0);
  const [count3, setCount3] = useState<number>(0);

  const animateCounter = (target: number, setter: (val: number) => void) => {
    let start = 0;
    const duration = 2000;
    const interval = 10;
    const step = target / (duration / interval);

    const counter = setInterval(() => {
      start += step;
      if (start >= target) {
        clearInterval(counter);
        setter(target);
      } else {
        setter(Math.ceil(start));
      }
    }, interval);
  };

  useEffect(() => {
    animateCounter(8000, setCount1); // target 1
    animateCounter(200, setCount2); // target 2
    animateCounter(100, setCount3);  // target 3
  }, []);



  return (
    <>
      <div className="min-w-full h-auto px-4 py-6 md:mt-20">
  <div className="w-full flex flex-col md:flex-row items-center justify-between gap-10 md:gap-0 px-6 py-6 bg-emerald-800 rounded-3xl">
    
    {/* BAGIAN TEKS */}
    <div className="w-full md:w-[50%] text-white flex flex-col gap-5 text-center md:text-left">
      <div className="flex justify-center md:justify-start">
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="currentColor" className="bi bi-claude text-white" viewBox="0 0 16 16">
          <path d="m3.127 10.604 3.135-1.76..."/>
        </svg>
      </div>



                          <div>
                            {/* SVG */}
                            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="currentColor" className="bi bi-claude text-white" viewBox="0 0 16 16">
                                <path d="m3.127 10.604 3.135-1.76.053-.153-.053-.085H6.11l-.525-.032-1.791-.048-1.554-.065-1.505-.08-.38-.081L0 7.832l.036-.234.32-.214.455.04 1.009.069 1.513.105 1.097.064 1.626.17h.259l.036-.105-.089-.065-.068-.064-1.566-1.062-1.695-1.121-.887-.646-.48-.327-.243-.306-.104-.67.435-.48.585.04.15.04.593.456 1.267.981 1.654 1.218.242.202.097-.068.012-.049-.109-.181-.9-1.626-.96-1.655-.428-.686-.113-.411a2 2 0 0 1-.068-.484l.496-.674L4.446 0l.662.089.279.242.411.94.666 1.48 1.033 2.014.302.597.162.553.06.17h.105v-.097l.085-1.134.157-1.392.154-1.792.052-.504.25-.605.497-.327.387.186.319.456-.045.294-.19 1.23-.37 1.93-.243 1.29h.142l.161-.16.654-.868 1.097-1.372.484-.545.565-.601.363-.287h.686l.505.751-.226.775-.707.895-.585.759-.839 1.13-.524.904.048.072.125-.012 1.897-.403 1.024-.186 1.223-.21.553.258.06.263-.218.536-1.307.323-1.533.307-2.284.54-.028.02.032.04 1.029.098.44.024h1.077l2.005.15.525.346.315.424-.053.323-.807.411-3.631-.863-.872-.218h-.12v.073l.726.71 1.331 1.202 1.667 1.55.084.383-.214.302-.226-.032-1.464-1.101-.565-.497-1.28-1.077h-.084v.113l.295.432 1.557 2.34.08.718-.112.234-.404.141-.444-.08-.911-1.28-.94-1.44-.759-1.291-.093.053-.448 4.821-.21.246-.484.186-.403-.307-.214-.496.214-.98.258-1.28.21-1.016.19-1.263.112-.42-.008-.028-.092.012-.953 1.307-1.448 1.957-1.146 1.227-.274.109-.477-.247.045-.44.266-.39 1.586-2.018.956-1.25.617-.723-.004-.105h-.036l-4.212 2.736-.75.096-.324-.302.04-.496.154-.162 1.267-.871z"/>
                            </svg>
                        </div>

      <h2 className="text-4xl sm:text-5xl md:text-7xl leading-tight font-normal">
        Fresh <span className="font-semibold">Coffee & Pastries</span> Every Day
      </h2>

      <p className="text-lg sm:text-xl md:text-2xl opacity-80">
        Hari yang gila ngebuat hari lo berantakan? Gak lagi, karena di <strong>CoffeYuk</strong> lo gak cuma beli kopi — tapi juga ketenangan. ☕✨
      </p>

      {/* ANIMASI COUNT */}
      <div className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-8">
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="text-5xl md:text-6xl font-bold text-orange-400 mt-4">{count1}+</div>
          <p>Happy Customers</p>
        </div>

        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="text-5xl md:text-6xl font-bold text-orange-400 mt-4">{count2}+</div>
          <p>Our Menus</p>
        </div>

        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="text-5xl md:text-6xl font-bold text-orange-400 mt-4">{count3}+</div>
          <p>Outlets</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 mt-6">
        <button className="w-full sm:w-auto md:px-14 md:py-6 px-10 py-4 bg-orange-400 font-semibold text-md rounded-full hover:bg-orange-500 transition">
          Order Online
        </button>
        <button className="w-full sm:w-auto md:px-14 md:py-6 px-10 py-4 border-2 border-orange-400 font-semibold rounded-full hover:bg-orange-400 hover:text-white transition">
          Browse Menu
        </button>
      </div>
    </div>

    {/* GAMBAR */}
    <div className="w-full md:w-[600px] h-[300px] sm:h-[400px] md:h-[600px] relative overflow-hidden rounded-3xl shadow-lg">
      <Image
        src="/cover.jpg"
        alt="Deskripsi gambar login"
        fill
        style={{ objectFit: "cover" }}
        className="rounded-3xl"
      />
    </div>

    
  </div>

    {/* <BenefitCrausel/> */}

    <div className="grid grid-cols-1 sm:grid-cols-2 md:flex md:justify-center md:gap-8 items-center mt-10 gap-3 px-4">
  {/* CARD 1 */}
  <div className="flex flex-col items-center text-center gap-3 w-full max-w-[320px] h-auto bg-white p-6 rounded-2xl transition-shadow duration-300">
    <div className="w-[60px] h-[60px] flex justify-center items-center bg-yellow-100 rounded-full">
      <img src="/coffee_cup.png" alt="Logo Kopi" className="w-[40px] h-[40px] object-contain" />
    </div>
    <h2 className="text-xl font-semibold">Specialty Coffee</h2>
    <p className="text-gray-500 text-sm sm:text-base">
      Partner roasters +100% Arabica extraction
    </p>
  </div>

  {/* CARD 2 */}
  <div className="flex flex-col items-center text-center gap-3 w-full max-w-[320px] h-auto bg-white p-6 rounded-2xl transition-shadow duration-300">
    <div className="w-[60px] h-[60px] flex justify-center items-center bg-yellow-100 rounded-full">
      <img src="/sun.png" alt="Logo Matahari" className="w-[40px] h-[40px] object-contain" />
    </div>
    <h2 className="text-xl font-semibold">Morning Bakery</h2>
    <p className="text-gray-500 text-sm sm:text-base">
      Roti, Krosant gimana dah itu cara ngomongnya, intinya roti yang cocok buat perut lo
    </p>
  </div>

  {/* CARD 3 */}
  <div className="flex flex-col items-center text-center gap-3 w-full max-w-[320px] h-auto bg-white p-6 rounded-2xl transition-shadow duration-300">
    <div className="w-[60px] h-[60px] flex justify-center items-center bg-yellow-100 rounded-full">
      <img src="/breakfast.png" alt="Logo Breakfast" className="w-[40px] h-[40px] object-contain" />
    </div>
    <h2 className="text-xl font-semibold">All-day Breakfast</h2>
    <p className="text-gray-500 text-sm sm:text-base">
      Semua yang dijual disini cocok buat lo jadiin Breakfast selalu, all day Breakfast
    </p>
  </div>

  {/* CARD 4 */}
  <div className="flex flex-col items-center text-center gap-3 w-full max-w-[320px] h-auto bg-white p-6 rounded-2xl transition-shadow duration-300">
    <div className="w-[60px] h-[60px] flex justify-center items-center bg-yellow-100 rounded-full">
      <img src="/food_pickup.png" alt="Logo Pickup" className="w-[40px] h-[40px] object-contain" />
    </div>
    <h2 className="text-xl font-semibold">Fast Pickup</h2>
    <p className="text-gray-500 text-sm sm:text-base">
      Order cepet, cocok buat lo yang buru buru buat Breakfast dan coffebreak
    </p>
  </div>
</div>


<MenuHighlight/>

</div>

    </>
  );
}
