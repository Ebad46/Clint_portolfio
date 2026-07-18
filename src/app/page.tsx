"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import styles from "@/../Components/styler.module.css"
import Offers from "../../Components/Offers";
import CardComponent from "../../Components/Card";
import Button from "../../Components/Button";

export default function Home() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      offset: 160,
      mirror: true,
    });
  }, []);
  const handleClick = () => {
    window.open("Ebad's Resume.pdf");
  };
  const sentences: string[] = [
    "Pricebook Specialist.",
    "Retail Pricing Analyst.",
    "Across 300+ U.S. Store Locations.",
  ];
  const [currentSentence, setCurrentSentence] = useState("React developer.");
  const [typingIndex, setTypingIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (typingIndex + 1) % sentences.length;
      const nextSentence = sentences[nextIndex];
      setTypingIndex(nextIndex);
      typeSentence(nextSentence);
    }, 3000);

    return () => {
      clearInterval(interval);
    };
  }, [typingIndex]);

  const typeSentence = (sentence: any) => {
    let currentText = "";
    let currentIndex = 0;

    const typingInterval = setInterval(() => {
      if (currentIndex < sentence.length) {
        currentText += sentence[currentIndex];
        setCurrentSentence(currentText);
        currentIndex++;
      } else {
        clearInterval(typingInterval);
      }
    }, 100);
  };
  return (
    <div className="">
      <div className={`bg-black lg:h-screen h-fit 2xl:h-[60rem]`}>
        <div className="flex flex-col-reverse md:flex-row items-center md:items-start justify-between mb-20 pt-[7rem] gap-6">
          <div
            className={`${styles.index} md:mt-10 mt-10 sm:text-4xl text-2xl ml-4 md:ml-10 lg:ml-20 max-w-xl`}
          >
            <div className="flex">
              Hey its me{" "}
              <div
                className={`h-fit text-7xl  brightness-200 -mb-5 text-blue-500 `}
              >
                Muhammad Mustafa
              </div>
            </div>
            I am a
            <div className="sm:text-5xl ml-3 text-3xl h-fit relative mb-[-1rem]">
              <h1
                className={`text-blue-500 shadow-blue-500 brightness-200 w-fit `}
              >
                {currentSentence}
                <span
                  className="absolute -ml-1 -mb-2 w-[3px] h-10 bg-blue-500  animate-ping transition-transform duration-300 ease-in-out"
                  style={{
                    animationDuration: "0.8s",
                    animationIterationCount: "infinite",
                  }}
                ></span>
              </h1>
            </div>
            <br />
            <div className="-mt-5">
              Pricebook & Retail Pricing Specialist | Keeping Pricing Accurate Across 300+ U.S. Store Locations | PDI • Modisoft • CStore.
            </div>
            <div>
              <Button />
              <div className="text-4xl flex space-x-6 ml-10 text-blue-500 mt-10  ">
                <div className=" mt-5 p-1 ml-10 w-fit text-blue-500 brightness-200 border-2 rounded-3xl border-blue-500 hover:shadow-lg hover:shadow-blue-500 hover:bg-blue-500 hover:text-white active:animate-bounce transition-all duration-300">
                  <button className="" onClick={handleClick}>
                    Download CV
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className={`${styles.heroImage} w-full md:w-1/2 flex justify-center md:justify-end -mt-[4rem]`}>
            <Image
              src="/mu.png"
              alt="Muhammad Mustafa"
              width={400}   
              height={700}
              className="object-contain rounded-md"
              priority
            />
          </div>
        </div>
      </div>

      <div className=" bg-gray-900">
        <div className=" flex justify-evenly flex-wrap">
          <div
            className={`${styles.info} xl:mt-[-4em] mt-[-4rem] sm:mt-[-3rem] lg:mt-[3rem] md:mt-[-6rem] space-y-3`}
            data-aos="fade-up"
          >
            <CardComponent
              Header="PDI"
              Parse="PDI empowers businesses with comprehensive software solutions for automotive retail, enhancing efficiency, customer experience, and profitability through innovative technology and data-driven insights."
            />
          </div>
          <div
            className={`${styles.info}  xl:mt-[-4em] sm:mt-[-3rem] lg:mt-[3rem] md:mt-[-6rem] space-y-3`}
            data-aos="fade-up"
          >
            <CardComponent
              Header="Modisoft"
              Parse="Modisoft is a leading provider of innovative software solutions for the automotive industry, offering advanced tools and technologies to streamline operations, enhance customer experiences, and drive business growth."
            />
          </div>
          <div
            className={`${styles.info}  xl:mt-[-4em] sm:mt-[-3rem] lg:mt-[3rem] md:mt-[-6rem] space-y-3`}
            data-aos="fade-up"
          >
            <CardComponent
              Header="CStore"
              Parse="CStore is a comprehensive software platform designed for convenience store management, providing tools for inventory control, sales tracking, and operational efficiency to optimize business performance."
            />
          </div>
        </div>

        <div className="justify-between overflow-hidden lg:flex hidden ">
          <div
            data-aos="fade-right"
            className="text-xl w-[40%] mt-28 ml-14 items-center"
          >
            <div className="">
              <h3 className="text-4xl mb-5 underline  -ml-5 text-blue-600 brightness-200">
                <b>Proficient</b>
              </h3>
              CStore, Modisoft, and PDI are leading software platforms that provide comprehensive solutions for convenience stores, fuel stations, and automotive retail businesses. Their tools help streamline inventory management, sales tracking, operational processes, data analysis, and customer engagement, enabling businesses to improve efficiency, make data-driven decisions, enhance customer experiences, and drive overall growth and profitability.
            </div>
          </div>
          <div className="flex  justify-end pt-14 mt-4 w-[60%]">
            <div className="">
              <Image
                data-aos="fade-left"
                className=" rounded-xl overflow-hidden mt-7 -z-1 brightness-150"
                src="/programmer.webp"
                height={900}
                width={550}
                alt="image"
              />
            </div>
            <div className="hidden lg:block absolute">
              <Image
                data-aos="flip-left"
                className=" rounded-2xl overflow-hidden mt-40 mr-60"
                src="/upper.jpeg"
                height={900}
                width={450}
                alt="image"
              />
            </div>
          </div>
        </div>
      </div>
      <Offers />
    </div>
  );
}
