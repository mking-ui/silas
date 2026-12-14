"use client";

import Services from "@/components/Services";
import Link from "next/link";
import { useState } from "react";





export default function ServicesPage() {

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-black-900 to-cyan-900/90 text-white">
      <Link
        href="/"
        className="fixed top-4 right-4 md:top-4 md:right-4 text-white text-3xl md:text-4xl hover:text-cyan-400 transition-colors z-20 bg-black/50 hover:bg-black/70 rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center"
      >
        ✕
      </Link>
       <section className="mb-12 text-center ">

          <h1 className="text-4xl pt-4 font-bold text-cyan-400 md:text-5xl">
            Multi-Service
          </h1>
          <p className="mx-auto  max-w-4xl text-base leading-8 text-slate-200 md:text-lg">
            We offer a wide range of professional services including.
          </p>
        </section>

     
       <Services/>
    
    </div>
  );
}
