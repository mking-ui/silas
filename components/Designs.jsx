"use client";

import { assets } from "@/assets/assets";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

const designCategories = [
  "Portrait",
  "Branding",
  "Poster",
  "Flyer",
  "Social Media",
  "Business",
  "Event",
  "Marketing",
];

const fallbackGallery = [
  { id: 1, src: assets.Desmond, name: "Professional Portrait", category: "Portrait" },
  { id: 2, src: assets.Zippor, name: "Modern Brand Concept", category: "Branding" },
  { id: 3, src: assets.graduate, name: "Graduation Celebration", category: "Event" },
  { id: 5, src: assets.na, name: "Brand Identity Pack", category: "Branding" },
  { id: 6, src: assets.nb, name: "Branding Poster", category: "Poster" },
  { id: 7, src: assets.nc, name: "Integrity Menu Design", category: "Business" },
 ];

const Designs = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const graphicsGallery = fallbackGallery;

  const handlePrevious = () => {
    const currentIndex = graphicsGallery.findIndex((img) => img.id === selectedImage.id);
    const previousIndex = currentIndex === 0 ? graphicsGallery.length - 1 : currentIndex - 1;
    setSelectedImage(graphicsGallery[previousIndex]);
  };

  const handleNext = () => {
    const currentIndex = graphicsGallery.findIndex((img) => img.id === selectedImage.id);
    const nextIndex = currentIndex === graphicsGallery.length - 1 ? 0 : currentIndex + 1;
    setSelectedImage(graphicsGallery[nextIndex]);
  };

  return (
    <div className="min-h-screen ">
    
      <div className=" max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {graphicsGallery.map((image) => (
            <div
              key={image.id}
              className="group cursor-pointer relative overflow-hidden rounded-xl"
              onClick={() => setSelectedImage(image)}
            >
              <div className="relative h-72 bg-white/5 rounded-xl overflow-hidden shadow-lg hover:shadow-cyan-500/30 transition-all duration-300">
                
                <Image
                  src={image.src}
                  alt={image.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300 flex items-end">
                  <div className="w-full p-4 bg-gradient-to-t from-black/80 to-transparent">
                    <p className="text-white font-semibold text-lg">{image.name}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mb-8 mt-4 flex flex-wrap justify-center gap-3">
          {designCategories.map((category) => (
            <span
              key={category}
              className="rounded-full border bg-white px-4 py-2 text-sm font-medium text-black"
            >
              {category}
            </span>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/graphics"
            className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-base font-semibold text-slate-950 shadow-lg shadow-cyan-500/30 transition hover:bg-cyan-400"
          >
            More designs
          </Link>
        </div>
      </div>

      {selectedImage && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-4xl mt-4 md:mt-16 lg:mt-24">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-2 right-2 md:top-4 md:right-4 text-white text-3xl md:text-4xl hover:text-cyan-400 transition-colors z-20 bg-black/50 hover:bg-black/70 rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center"
            >
              ✕
            </button>

            <div className="relative h-96 md:h-[500px] w-full rounded-lg overflow-hidden bg-black">
              <Image
                src={selectedImage.src}
                alt={selectedImage.name}
                fill
                className="object-contain"
                priority
              />
            </div>

            <div className="mt-3 text-center">
              <h2 className="text-3xl font-bold">{selectedImage.name}</h2>
              {selectedImage.date && (
                <p className="mt-2 text-sm text-slate-300">Completed: {selectedImage.date}</p>
              )}
              {selectedImage.purpose && (
                <p className="mt-3 text-sm leading-7 text-slate-200">{selectedImage.purpose}</p>
              )}
              {selectedImage.liveLink && (
                <a
                  href={selectedImage.liveLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-block rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-white"
                >
                  Open Live Link
                </a>
              )}
            </div>

            <div className="mt-2 flex items-center justify-center gap-8">
              <button onClick={handlePrevious} className="rounded-lg text-white font-semibold transition-colors">
                ← Previous
              </button>
              <button onClick={handleNext} className="rounded-lg text-white font-semibold transition-colors">
                Next →
              </button>
            </div>

            <div className="text-center mt-6 text-gray-400">
              {graphicsGallery.findIndex((img) => img.id === selectedImage.id) + 1} / {graphicsGallery.length}
            </div>

            <p className="text-center text-gray-500 text-sm mt-4">Press ESC or click the ✕ to close</p>
          </div>
        </div>
      )}

      {selectedImage && (
        <div
          onKeyDown={(e) => {
            if (e.key === "Escape") setSelectedImage(null);
            if (e.key === "ArrowLeft") handlePrevious();
            if (e.key === "ArrowRight") handleNext();
          }}
          style={{ position: "fixed", width: 0, height: 0 }}
          tabIndex={0}
          autoFocus
        />
      )}
    </div>
  );
};

export default Designs;