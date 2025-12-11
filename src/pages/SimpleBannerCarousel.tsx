import { useEffect, useState } from "react";
import Banner from "@/assets/images/banner.jpg";
import Banner2 from "@/assets/images/banner2.jpg";

const banners = [
  { id: 1, img: Banner },
  { id: 2, img: Banner2 },
];

export default function SimpleBannerCarousel() {
  const [idx, setIdx] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [imageLoaded, setImageLoaded] = useState(false);

  const slides = [...banners, banners[0]];

  useEffect(() => {
    const interval = setInterval(() => {
      setIdx((prev) => prev + 1);
      setIsTransitioning(true);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (idx === slides.length - 1) {
      const timeout = setTimeout(() => {
        setIsTransitioning(false);
        setIdx(0);
      }, 1000);
      return () => clearTimeout(timeout);
    }
  }, [idx, slides.length]);

  return (
    <section className="relative w-full md:w-[95%] mx-auto h-[220px] sm:h-[300px] md:h-[500px] rounded-xl overflow-hidden mb-8">
      <div
        className={`flex w-full h-full ${
          isTransitioning
            ? "transition-transform duration-1000 ease-in-out"
            : ""
        }`}
        style={{
          transform: `translateX(-${idx * 100}%)`,
        }}
      >
        {slides.map((cur, i) => (
          <div key={i} className="relative w-full h-full flex-shrink-0">
            {!imageLoaded && (
              <div className="absolute inset-0 animate-pulse bg-gray-200" />
            )}
            <img
              src={cur.img}
              alt=""
              className={`w-full h-full object-fill transition-opacity duration-300 ${
                imageLoaded ? "opacity-100" : "opacity-0"
              }`}
              onLoad={() => setImageLoaded(true)}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
