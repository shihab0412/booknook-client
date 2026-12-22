
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const slides = [
  {
    id: 1,
    subtitle: "WELCOME TO BOOKNOOK",
    title: "Discover Your Next Favorite Book",
    description:
      "Explore a world of stories, knowledge and imagination. Find the perfect book and make every reading moment special.",
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=2000",
    button: "Browse Books",
  },
  {
    id: 2,
    subtitle: "A WORLD OF STORIES",
    title: "Every Book Opens a New World",
    description:
      "From timeless classics to exciting new discoveries, your next great reading adventure starts right here.",
    image:
      "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?q=80&w=2000",
    button: "Explore Collection",
  },
  {
    id: 3,
    subtitle: "READ • LEARN • SHARE",
    title: "Make Reading a Beautiful Habit",
    description:
      "Discover inspiring stories, borrow your favorite books and share the joy of reading with our growing community.",
    image:
      "https://images.unsplash.com/photo-1519682337058-a94d519337bc?q=80&w=2000",
    button: "Start Exploring",
  },
];

export default function HeroSlider() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="w-full bg-[#faf8f3]">
      <div className="w-full overflow-hidden">
        {mounted ? (
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            slidesPerView={1}
            loop={true}
            autoplay={{
              delay: 4500,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
            }}
            navigation={true}
            className="hero-swiper w-full"
          >
            {slides.map((slide) => (
              <SwiperSlide key={slide.id}>
                <div
                  className="relative flex min-h-[500px] w-full items-center bg-cover bg-center sm:min-h-[560px] lg:min-h-[650px]"
                  style={{
                    backgroundImage: `url('${slide.image}')`,
                  }}
                >
                  {/* Background Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#17271f]/95 via-[#26352d]/75 to-[#26352d]/20" />

                  {/* Content */}
                  <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 sm:px-10 lg:px-16">
                    <div className="max-w-3xl">
                      <span className="mb-5 inline-block rounded-full border border-[#d9a66b]/60 bg-[#d9a66b]/15 px-5 py-2 text-xs font-bold tracking-[3px] text-[#f0c18c] sm:text-sm">
                        {slide.subtitle}
                      </span>

                      <h1 className="mb-6 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-7xl">
                        {slide.title}
                      </h1>

                      <p className="mb-9 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">
                        {slide.description}
                      </p>

                      <Link
                        href="/books"
                        className="inline-flex items-center gap-3 rounded-full bg-[#d9a66b] px-8 py-4 text-sm font-bold text-[#26352d] shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-white"
                      >
                        {slide.button}
                        <span className="text-lg">→</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <div className="min-h-[500px] w-full bg-[#26352d] sm:min-h-[560px] lg:min-h-[650px]" />
        )}
      </div>

      <style jsx global>{`
        .hero-swiper .swiper-button-next,
        .hero-swiper .swiper-button-prev {
          color: #d9a66b;
          width: 45px;
          height: 45px;
          border-radius: 50%;
          background: rgba(38, 53, 45, 0.65);
          transition: all 0.3s ease;
        }

        .hero-swiper .swiper-button-next:hover,
        .hero-swiper .swiper-button-prev:hover {
          background: #d9a66b;
          color: #26352d;
        }

        .hero-swiper .swiper-button-next::after,
        .hero-swiper .swiper-button-prev::after {
          font-size: 17px;
          font-weight: bold;
        }

        .hero-swiper .swiper-pagination-bullet {
          width: 10px;
          height: 10px;
          background: #ffffff;
          opacity: 0.65;
        }

        .hero-swiper .swiper-pagination-bullet-active {
          width: 28px;
          border-radius: 10px;
          background: #d9a66b;
          opacity: 1;
        }

        .hero-swiper .swiper-pagination {
          bottom: 25px !important;
        }

        @media (max-width: 640px) {
          .hero-swiper .swiper-button-next,
          .hero-swiper .swiper-button-prev {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
