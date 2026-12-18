import Image from "next/image";

export default function Footer() {
  return (
    <footer className="flex min-h-24 flex-col items-center justify-center gap-2  bg-cyan-900 px-4 py-5 text-sm text-white sm:flex-row sm:gap-3">
      <span className="text-white">Designed by</span>
      <Image
        src="/Jimex-bg.gif"
        alt="Jimex TechSol"
        width={150}
        height={60}
        unoptimized
        className="h-10 w-auto"
      />
      <span className="text-center text-white text-sm sm:text-left">
        © {new Date().getFullYear()} Jimex TechSol. All rights reserved. enochmicah3@gmail.com
      </span>
    </footer>
  );
}