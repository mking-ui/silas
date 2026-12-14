import Image from "next/image";

export default function Footer() {
  return (
    <footer className="flex min-h-24 flex-col items-center justify-center gap-2 border-t border-gray-200 bg-white px-4 py-5 text-sm text-gray-600 sm:flex-row sm:gap-3">
      <span>Designed by</span>
      <Image
        src="/Jimex-bg.gif"
        alt="Jimex TechSol"
        width={150}
        height={60}
        unoptimized
        className="h-10 w-auto"
      />
      <span className="text-center text-black text-sm sm:text-left">
        © {new Date().getFullYear()} Jimex TechSol. All rights reserved.
      </span>
    </footer>
  );
}