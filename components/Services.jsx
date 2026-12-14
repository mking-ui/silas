"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";



const webHighlights = [
  "Graphics design",
  "Printing and Publishing",
  "Procurement Specialist",
  "Supply Chain Officer",
  "Outsourcing Specialist",
  "Warehouse Specialist",
  "Social Media Manager",
  "General Contractor",
];

export default function Services() {
  const [selectedImage, setSelectedImage] = useState(null);






  return (


    <div className=" mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">


      <section className="mb-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {webHighlights.map((item) => (
          <div
            key={item}
            className="rounded-2xl border bg-white border-white bg-black p-5 text-center backdrop-blur-sm"
          >
            <p className="text-sm font-medium text-cyan-900">{item}</p>
          </div>
        ))}
      </section>



      <section className="mt-2 rounded-3xl  from-cyan-500/10 to-emerald-500/10 p-4 text-center">
        <h2 className="text-3xl font-bold text-white">In need of any of this service!</h2>

        <div className="mt-6 flex justify-center ">
          <Link
            href="/contact"
            className="inline-block rounded-full bg-cyan-500 px-6 py-3 font-semibold text-white transition hover:bg-cyan-400"
          >
            Contact Me
          </Link>

        </div>
      </section>
    </div>



  );
}
