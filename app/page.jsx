"use client";
import React from "react";
import Image from "next/image";
import { assets } from "@/assets/assets";
import Link from "next/link";
import Designs from "@/components/Designs";
import Services from "@/components/Services";
import Printing from "@/components/Printing";

const Home = () => {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-black-900 to-cyan-900/90 text-white">
        <main className="flex min-h-screen items-center justify-center px-2 sm:px-4 md:px-16 lg:px-32 py-4 sm:py-8 md:py-16">
          <section className="w-full max-w-6xl rounded-xl sm:rounded-2xl md:rounded-3xl backdrop-blur-sm">
            <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-4 sm:gap-6 md:gap-8">
              {/* Text Content */}
              <div className="w-full md:w-1/2 text-center md:text-left">
                <p className="text-xs text-center sm:text-sm uppercase tracking-[1.2em] sm:tracking-[1.3em] text-cyan-300">
                  Portfolio
                </p>

                <h1 className="mt-3 sm:mt-4 md:mt-6 text-2xl sm:text-3xl  md:text-4xl lg:text-5xl font-bold leading-snug md:leading-tight">
                  Ayinda Digital World
                </h1>
                <p className="text-xs mt-4 sm:text-sm uppercase  tracking-[0.2em] sm:tracking-[2.2em] text-amber-100  text-underline">
                  Multi-Service
                </p>


                <p className="mt-3 sm:mt-4 md:mt-6 text-xs sm:text-sm md:text-base  text-slate-200">
                  I specialize in graphic design, Printing and Publishing, Procurement Officer,
                  and Logistic Expert.
                </p>

                <div className="mt-4 sm:mt-6 md:mt-8 flex flex-wrap gap-1 sm:gap-2 md:gap-2 justify-center md:justify-start">
                  <Link
                    href="/graphics"
                    className="rounded-full bg-amber-300 px-2 sm:px-4 py-2 sm:py-3 text-black text-xs sm:text-sm md:text-base font-semibold text-slate-900 transition hover:bg-white hover:text-slate-900"
                  >
                    Designs
                  </Link>

                  <Link
                    href="/printing"
                    className="rounded-full border border-cyan-300 px-2 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm md:text-base font-semibold text-cyan-100 transition hover:bg-cyan-300 hover:text-slate-900"
                  >
                    Printing
                  </Link>
                  <Link
                    href="/services"
                    className="rounded-full bg-amber-300 text-black px-2 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm md:text-base font-semibold text-slate-900 transition hover:bg-amber-200"
                  >

                    Services
                  </Link>
                  <Link
                    href="/about"
                    className="rounded-full border border-cyan-300 px-2 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm md:text-base font-semibold text-cyan-100 transition hover:bg-cyan-300 hover:text-slate-900"
                  >
                    About Me
                  </Link>
                  <Link
                    href="/contact"
                    className="rounded-full bg-amber-300 text-black px-2 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm md:text-base font-semibold text-slate-900 transition hover:bg-amber-200"
                  >
                    Contact
                  </Link>

                </div>
              </div>

              {/* Image */}
              <div className="w-full md:w-1/2 flex justify-center">
                <div className="rounded-full sm:rounded-2xl md:rounded-full  p-2 sm:p-3 md:p-4 ">
                  <Image
                    className="w-full sm:w-80 md:w-80 lg:w-full rounded-full sm:rounded-2xl md:rounded-full "
                    src={assets.micem}
                    alt="Portfolio"
                    width={384}
                    height={384}
                  />
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-cyan-900 to-cyan-900/90 text-white">

        <h1 className="bg-white/8 text-4xl md:text-5xl pt-6 font-bold text-center mb-4 bg-gradient-to-r from-cyan-900 to-cyan-400 bg-clip-text text-transparent">
          Graphics Designs
        </h1>
        <p className="text-center text-orange mb-8 text-lg">
          Click on any image to view in full screen
        </p>
        <Designs />
      </div>
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-cyan-700 to-cyan-900/90 text-white">
        <section className="mb-12 text-center ">

          <h1 className="text-4xl pt-4 font-bold text-white md:text-5xl">
            Multi-Service
          </h1>
          <p className="mx-auto  max-w-4xl text-base leading-8 text-slate-200 md:text-lg">
            We offer a wide range of professional services including.
          </p>
        </section>
        <Services />

      </div>

      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-black-950 to-cyan-900/90 text-white">
        <section className=" text-center ">

          <h1 className="text-4xl pt-4 font-bold text-white md:text-5xl">
            Printing and Publishing
          </h1>
          <p className="mx-auto  max-w-4xl text-base leading-8 text-slate-200 md:text-lg">
            We offer quality printing and publishing services specific to your needs. From branding materials and business documents to flyers, posters, banners and other publications, we ensure professional designs and excellent finishing that communicate your message effectively
          </p>
          <Printing/>
        </section>
       

      </div>

    </>
  );
};

export default Home;