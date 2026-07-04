"use client";
import Slider from "react-slick";
import React, { Component } from "react";
import Image from "next/image";

interface DataType {
  profession: string;
  name: string;
  imgSrc: string;
}

const postData: DataType[] = [
  { profession: "Co-founder", name: "John Doe", imgSrc: "/images/wework/avatar.svg" },
  { profession: "Co-founder", name: "John Doe", imgSrc: "/images/wework/avatar3.svg" },
  { profession: "Co-founder", name: "John Doe", imgSrc: "/images/wework/avatar4.svg" },
  { profession: "Co-founder", name: "John Doe", imgSrc: "/images/wework/avatar.svg" },
  { profession: "Co-founder", name: "John Doe", imgSrc: "/images/wework/avatar3.svg" },
  { profession: "Co-founder", name: "John Doe", imgSrc: "/images/wework/avatar4.svg" },
];

export default class MultipleItems extends Component {
  render() {
    const settings = {
      dots: false,
      infinite: true,
      slidesToShow: 5,
      slidesToScroll: 1,
      arrows: false,
      autoplay: true,
      speed: 4000,
      autoplaySpeed: 0,
      cssEase: "linear",
      responsive: [
        {
          breakpoint: 1280,
          settings: {
            slidesToShow: 4,
            slidesToScroll: 1,
          },
        },
        {
          breakpoint: 1024,
          settings: {
            slidesToShow: 3,
            slidesToScroll: 1,
          },
        },
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
          },
        },
        {
          breakpoint: 480,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
          },
        },
      ],
    };

    return (
      <section className="bg-wework py-20 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h3 className="text-2xl sm:text-4xl lg:text-6xl font-bold text-black my-2">
              We work in several verticals.
            </h3>
            <h3 className="text-2xl sm:text-4xl lg:text-6xl font-bold text-black opacity-50 my-2">
              We work in several verticals.
            </h3>
            <h3 className="text-2xl sm:text-4xl lg:text-6xl font-bold text-black opacity-25 my-2">
              We work in several verticals.
            </h3>
          </div>
          <Slider {...settings}>
            {postData.map((item, i) => (
              <div key={i} className="px-2 sm:px-3">
                <div className="bg-white rounded-3xl shadow-lg py-10 sm:py-12 lg:py-14 text-center mx-auto w-[90%] sm:w-full transition-all hover:shadow-2xl">
                  <div className="relative flex justify-center">
                    <Image
                      src={item.imgSrc}
                      alt={item.name}
                      width={150}
                      height={150}
                      className="rounded-full object-cover"
                    />
                    <Image
                      src="/images/wework/linkedin.svg"
                      alt="LinkedIn icon"
                      width={90}
                      height={90}
                      className="absolute bottom-0 right-[30%] sm:right-[35%] md:right-[38%] lg:right-[40%] xl:right-[42%]"
                    />
                  </div>
                  <h4 className="text-xl sm:text-2xl lg:text-3xl font-bold pt-8 text-gray-900">
                    {item.name}
                  </h4>
                  <h3 className="text-sm sm:text-base lg:text-lg font-normal pt-2 text-gray-500">
                    {item.profession}
                  </h3>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </section>
    );
  }
}
