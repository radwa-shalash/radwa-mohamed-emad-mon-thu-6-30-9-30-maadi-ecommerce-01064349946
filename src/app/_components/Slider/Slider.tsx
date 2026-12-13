"use client";
// Import Swiper React components

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import Image from "next/image";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Slider({
  spaceBetween = 0,
  slidesPerView = 1,
  listOfImages,
}: {
  spaceBetween?: number;
  slidesPerView?: number;
  listOfImages: string[];
}) {
  return (
    <Swiper
      className="w-full h-100 my-4"
      modules={[Navigation, Pagination]}
      spaceBetween={spaceBetween}
      slidesPerView={slidesPerView}
      navigation
      pagination={{
        clickable: true,
        renderBullet: function (index, className) {
          return `<span class= "${className} size-3! bg-white!"></span>`;
        },
        bulletActiveClass:
          "swiper-pagination-bullet-active !w-8 !bg-white rounded-lg!",
      }}
    >
      {listOfImages.map((src) => {
        return (
          <SwiperSlide key={src}>
            <div className="relative h-100 w-full overflow-hidden">
              <img
                src={src}
                alt={src}
                className=" absolute inset-0 h-full w-full object-cover"
              />

              <div className={`absolute inset-0 z-[1] bg-green-500/75`}></div> 

              <div className="relative z-[2] flex h-full  max-w-[60%] flex-col justify-center pl-[10%] text-white">
                <h2 className="mb-2 text-3xl font-bold leading-tight">
                  Fresh Products Delivered <br/> to your Door
                </h2>

                <p className="mb-5 text-base">Get 20% off your first order</p>

                <div className="flex gap-3">
                  <button className="rounded-md border-2 border-white bg-white px-5.5 py-2.5 font-semibold text-green-600 transition hover:bg-green-50">
                    Shop Now
                  </button>
                  <button className="rounded-md border-2 border-white/60 bg-transparent px-5.5 py-2.5 font-semibold text-white transition hover:border-white">
                    View Deals
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        );
      })}
    </Swiper>
  );
}
