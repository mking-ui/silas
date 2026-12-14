"use client";

import { assets } from "@/assets/assets";
import Printing from "@/components/Printing";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";



export default function PrintingPage() {

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-black-900 to-cyan-900/90 text-white">
      <Link
        href="/"
        className="absolute top-4 right-4 md:top-4 md:right-4 text-white text-3xl md:text-4xl hover:text-cyan-400 transition-colors z-20 bg-black/50 hover:bg-black/70 rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center"
      >
        ✕
      </Link>

      <section className=" text-center ">

        <h1 className="text-4xl pt-4 font-bold text-white md:text-5xl">
          Printing and Publishing
        </h1>
        <p className="mx-auto  max-w-4xl text-base leading-8 text-slate-200 md:text-lg">
          We offer quality printing and publishing services specific to your needs. From branding materials and business documents to flyers, posters, banners and other publications, we ensure professional designs and excellent finishing that communicate your message effectively
        </p>

      </section>
      
      <Printing />
    </div>
  );
}
