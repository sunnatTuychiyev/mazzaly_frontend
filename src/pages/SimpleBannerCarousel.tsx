// import { useEffect, useState } from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react";

// const banners = [
//   {
//     id: 1,
//     img: "/banner.jpg",
//     title: "Bor mahsulotingizdan mazali taom toping!",
//     sub: "Retsept qidirishning eng oson yo‘li - Mazzaly!",
//   },
//   {
//     id: 2,
//     img: "/banner.jpg",
//     title: "Sog‘lom hayot uchun foydali ovqatlar!",
//     sub: "Tanangiz uchun quvvat manbai bo‘lgan taomlar.",
//   },
//   {
//     id: 3,
//     img: "/banner.jpg",
//     title: "Har kuni yangi retseptlar!",
//     sub: "Mazzaly bilan har kungi menyuingizni boyiting.",
//   },
// ];

// export default function SimpleBannerCarousel() {
//   const [idx, setIdx] = useState(0);
//   const [imageLoaded, setImageLoaded] = useState(false);

//   const goPrev = () =>
//     setIdx((p) => (p - 1 + banners.length) % banners.length);
//   const goNext = () => setIdx((p) => (p + 1) % banners.length);

//   useEffect(() => {
//     const auto = setInterval(goNext, 3000);
//     return () => clearInterval(auto);
//   }, []);

//   const cur = banners[idx];

//   return (
//     <section className="relative w-full md:w-[90%] mx-auto md:h-96 h-64 rounded-lg overflow-hidden mb-8">
//       {/* Banner image */}
//       <div className="relative w-full h-full">
//         {!imageLoaded && (
//           <div className="absolute inset-0 animate-pulse bg-gray-200" />
//         )}
//         <img
//           src={cur.img}
//           alt={cur.title}
//           className={`w-full h-full object-fill transition-opacity duration-300 ${
//             imageLoaded ? "opacity-100" : "opacity-0"
//           }`}
//           onLoad={() => setImageLoaded(true)}
//         />
//         {/* Gradient overlay */}
//         {/* <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" /> */}

//         {/* Text overlay */}
//         {/* <div className="absolute top-6 left-6 sm:top-10 sm:left-10 text-white z-10">
//           <h2 className="text-2xl sm:text-4xl font-bold max-w-lg drop-shadow-lg">
//             {cur.title}
//           </h2>
//           <p className="mt-2 text-base sm:text-lg opacity-90">{cur.sub}</p>
//         </div> */}
//       </div>

//       {/* Navigation buttons */}
//       <button
//         onClick={goPrev}
//         className="absolute top-[45%] left-4 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full transition-all z-20"
//         aria-label="Previous"
//       >
//         <ChevronLeft className="w-6 h-6" />
//       </button>

//       <button
//         onClick={goNext}
//         className="absolute top-[45%] right-4 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full transition-all z-20"
//         aria-label="Next"
//       >
//         <ChevronRight className="w-6 h-6" />
//       </button>

//       {/* Pagination dots */}
//       <div className="absolute bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 flex gap-2 z-20">
//         {banners.map((_, i) => (
//           <button
//             key={i}
//             onClick={() => setIdx(i)}
//             className={`w-3 h-3 rounded-full ${
//               i === idx ? "bg-white" : "bg-white/50"
//             } transition-all`}
//           />
//         ))}
//       </div>
//     </section>
//   );
// }

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const banners = [
  {
    id: 1,
    img: "/banner.jpg",
    title: "Bor mahsulotingizdan mazali taom toping!",
    sub: "Retsept qidirishning eng oson yo‘li - Mazzaly!",
  },
  {
    id: 2,
    img: "/banner2.jpg",
    title: "Sog‘lom hayot uchun foydali ovqatlar!",
    sub: "Tanangiz uchun quvvat manbai bo‘lgan taomlar.",
  },
];

export default function SimpleBannerCarousel() {
  const [idx, setIdx] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);

  const goPrev = () => setIdx((p) => (p - 1 + banners.length) % banners.length);
  const goNext = () => setIdx((p) => (p + 1) % banners.length);

  useEffect(() => {
    const auto = setInterval(goNext, 5000);
    return () => clearInterval(auto);
  }, []);

  const cur = banners[idx];

  return (
    <section className="relative w-full md:w-[95%] mx-auto h-[220px] sm:h-[300px] md:h-[500px] rounded-xl overflow-hidden mb-8">
      {/* Banner image */}
      <div className="relative w-full h-full">
        {!imageLoaded && (
          <div className="absolute inset-0 animate-pulse bg-gray-200" />
        )}
        <img
          src={cur.img}
          alt={cur.title}
          className={`w-full h-full object-fill transition-opacity duration-300 ${
            imageLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setImageLoaded(true)}
        />
      </div>

      {/* Navigation buttons */}
      {/* <button
        onClick={goPrev}
        className="absolute top-1/2 -translate-y-1/2 left-3 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full transition-all z-20"
        aria-label="Previous"
      >
        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      <button
        onClick={goNext}
        className="absolute top-1/2 -translate-y-1/2 right-3 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full transition-all z-20"
        aria-label="Next"
      >
        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
      </button> */}

      {/* Pagination dots */}
      {/* <div className="absolute bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {banners.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            className={`w-2.5 h-2.5 rounded-full ${
              i === idx ? "bg-white" : "bg-white/50"
            } transition-all`}
          />
        ))}
      </div> */}
    </section>
  );
}
