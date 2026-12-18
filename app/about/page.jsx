"use client";

import Image from "next/image";
import { assets } from "@/assets/assets";
import Link from "next/link";

const skills = [
    "Graphic Design",
    "Brand Design",
    "Logistic Expert",
  "Printing and Publishing",
  "Procurement Specialist",
  "Supply Chain Officer",
  "Outsourcing Specialist",
  "Warehouse Specialist",
  "Social Media Manager",
  "General Contractor",
];

const tools = [

    "Adobe Photoshop",
    "Pixellap",
    "Corel Draw",
    "GitHub",
    "Microsoft Excel",
    "Word",
    "Google Workspace",
];



const stats = [
    { value: "7+", label: "Years of Creative Work" },
    { value: "30+", label: "Projects Completed" },
    { value: "100%", label: "Client Focused" },
    { value: "24/7", label: "Creative Mindset" },
];

export default function AboutPage() {
    return (

        <div className="backdrop-blur-sm min-h-screen bg-gradient-to-br from-slate-950 via-black-900 to-cyan-900/90 text-white">

            <Link
                href="/"
                className=" fixed top-4 right-4 md:top-4 md:right-4 text-white text-3xl md:text-4xl hover:text-cyan-400 transition-colors z-20 bg-black/50 hover:bg-black/70 rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center"
            >
                ✕
            </Link>
            <div className="  mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">

                <section className="mb-16 grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
                    <div className="order-2 lg:order-1">
                       
                        <h1 className=" text-sm font-semibold text-center md:text-start uppercase tracking-[0.3em]  text-amber-300 ">
                           About Me
                        </h1>
                        <h1 className="text-center md:text-start mb-6 text-3xl font-bold leading-tight text-white md:text-5xl">
                            Silas Simon.
                        </h1>
                        <p className="mb-5 text-base text-justify leading-8 text-slate-200 md:text-lg">
                          Ayinda Digital World Multi Service is a customer-focused business committed to providing reliable, innovative and professional solutions across different sectors. We bring together creativity, expertise and efficiency to meet the diverse needs of individuals, businesses and organization
                        </p>
                        <p className="text-base leading-8  text-justify text-slate-300 md:text-lg">
                            My goal is simple: to turn ideas into polished digital experiences that feel
                            professional, memorable, and easy to use. Whether it’s a printing and publishing,
                            branding material, or a business project, I focus on clarity, quality, and
                            meaningful design.
                        </p>
                    </div>

                    <div className="order-1 mt-2 flex justify-center lg:order-2 lg:mt-0">
                        <div className="flex flex-col items-center gap-4">
                            <div className="rounded-full border border-white/10 bg-white/5 p-3 shadow-[0_0_30px_rgba(34,211,238,0.15)] backdrop-blur-sm">
                                <Image
                                    src={assets.micem}
                                    alt="About Me"
                                    width={500}
                                    height={500}
                                    className="rounded-full object-cover w-full max-w-[320px] sm:max-w-[380px] lg:max-w-none"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                <section className="mb-16 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                    {stats.map((stat) => (
                        <div
                            key={stat.label}
                            className="rounded-2xl border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm"
                        >
                            <p className="mb-2 text-3xl font-bold text-cyan-400">{stat.value}</p>
                            <p className="text-sm text-slate-300">{stat.label}</p>
                        </div>
                    ))}
                </section>

                <section className="mb-16 grid gap-8 lg:grid-cols-2">
                    <div className="rounded-3xl  bg-yellow/5 p-8 backdrop-blur-sm">
                        <h2 className="mb-6 text-2xl font-bold text-white">My Skills</h2>
                        <div className="flex flex-wrap gap-3">
                            {skills.map((skill) => (
                                <span
                                    key={skill}
                                    className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-3xl  bg-yellow-500 p-8 backdrop-blur-sm">
                        <h2 className="mb-6 text-2xl font-bold text-black">Tools I Use</h2>
                        <div className="flex flex-wrap gap-3">
                            {tools.map((tool) => (
                                <span
                                    key={tool}
                                    className="rounded-full bg-black-400/10 px-4 py-2 text-sm font-medium text-black"
                                >
                                    {tool}
                                </span>
                            ))}
                        </div>
                    </div>
                </section>

               
                <section className="  p-8 text-center ">
                    <h2 className="mb-4 text-3xl font-bold text-white">Let’s Build Something Great</h2>
                    <p className="mx-auto max-w-2xl text-base leading-7 text-slate-200">
                       Have a project, business need, or partnership opportunity? we are ready to serve you.
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-4">
                        <a
                            href="/contact"
                            className="rounded-full bg-cyan-500 px-6 py-3 font-semibold text-white transition hover:bg-cyan-400"
                        >
                            Contact Me
                        </a>
                        
                    </div>
                </section>
            </div>
        </div>
    );
}
