"use client";

import { motion } from "framer-motion";
import {
  Play,
  Pause,
  ArrowUpRight,
  ShieldCheck,
  Cpu,
  Server,
  Cloud,
  Headset,
} from "lucide-react";
import { useState, useRef, useId } from "react";
import Link from "next/link";

export default function AboutVideo() {
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef(null);

  const rawId = useId();
  const safeId = rawId.replace(/:/g, "");

  const desktopClipId = `${safeId}-desktop`;
  const mobileClipId = `${safeId}-mobile`;

  const togglePlay = () => {
    if (!videoRef.current) return;

    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }

    setIsPlaying(!isPlaying);
  };

  const desktopVideoPath = `
    M 18 0
    H 1054
    A 18 18 0 0 1 1072 18
    V 265
    A 18 18 0 0 1 1054 283
    H 758
    A 18 18 0 0 0 740 301
    V 375
    A 18 18 0 0 1 722 393
    H 18
    A 18 18 0 0 1 0 375
    V 18
    A 18 18 0 0 1 18 0
    Z
  `;

  const mobileVideoPath = `
    M 18 0
    H 1054
    A 18 18 0 0 1 1072 18
    V 375
    A 18 18 0 0 1 1054 393
    H 18
    A 18 18 0 0 1 0 375
    V 18
    A 18 18 0 0 1 18 0
    Z
  `;

  const services = [
    {
      id: 1,
      title: "IoT Devices",
      description:
        "Smart sensors, connected devices, and monitoring systems for real-time data.",
      icon: Cpu,
      href: "/solutions/iot-devices",
    },
    {
      id: 2,
      title: "Enterprise Hardware",
      description:
        "High-performance servers, workstations, and networking equipment.",
      icon: Server,
      href: "/solutions/enterprise-hardware",
    },
    {
      id: 3,
      title: "Software & Cloud",
      description:
        "Custom software development and scalable cloud infrastructure.",
      icon: Cloud,
      href: "/solutions/software-cloud",
    },
    {
      id: 4,
      title: "Managed IT Support",
      description:
        "Reliable technical support, maintenance, and infrastructure guidance.",
      icon: Headset,
      href: "/solutions/managed-it-support",
    },
  ];

  return (
    <section className="w-full bg-white p-2">
      <div className="flex flex-col lg:hidden mt-12 mb-4">
        <h4 className="text-3xl font-bold text-slate-950">
          Certified Hardware
        </h4>
        <p className="line-clamp-1 text-md text-slate-500">
          Guaranteed 100% original.
        </p>
      </div>
      <div className="relative overflow-hidden rounded-3xl">
        {/* Background glow */}
        {/* <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.16),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(14,165,233,0.12),transparent_30%)]" /> */}

        <div className="relative grid grid-cols-1 gap-2 lg:grid-cols-13 lg:items-stretch">
          {/* Left Video Section */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-8 lg:h-[520px]"
          >
            <div className="group/video relative aspect-video overflow-hidden rounded-3xl lg:h-full lg:aspect-auto">
              {/* Mobile video */}
              <svg
                className="absolute inset-0 h-full w-full lg:hidden"
                viewBox="0 0 1072 393"
                preserveAspectRatio="none"
              >
                <defs>
                  <clipPath id={mobileClipId} clipPathUnits="userSpaceOnUse">
                    <path d={mobileVideoPath} />
                  </clipPath>
                </defs>

                <foreignObject
                  width="1072"
                  height="393"
                  clipPath={`url(#${mobileClipId})`}
                >
                  <video
                    ref={videoRef}
                    src="/images/vid1.mp4"
                    className="h-full w-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster="/images/usecase.jpg"
                  />
                </foreignObject>
              </svg>

              {/* Desktop L-shaped video */}
              <svg
                className="absolute inset-0 hidden h-full w-full lg:block"
                viewBox="0 0 1072 393"
                preserveAspectRatio="none"
              >
                <defs>
                  <clipPath id={desktopClipId} clipPathUnits="userSpaceOnUse">
                    <path d={desktopVideoPath} />
                  </clipPath>
                </defs>

                <foreignObject
                  width="1072"
                  height="393"
                  clipPath={`url(#${desktopClipId})`}
                >
                  <video
                    ref={videoRef}
                    src="/images/vid1.mp4"
                    className="h-full w-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster="/images/usecase.jpg"
                  />
                </foreignObject>
              </svg>

              {/* Mobile overlay */}
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full opacity-35 transition-opacity duration-300 group-hover/video:opacity-50 lg:hidden"
                viewBox="0 0 1072 393"
                preserveAspectRatio="none"
              >
                <path className="fill-black" d={mobileVideoPath} />
              </svg>

              {/* Desktop overlay */}
              <svg
                className="pointer-events-none absolute inset-0 hidden h-full w-full opacity-35 transition-opacity duration-300 group-hover/video:opacity-50 lg:block"
                viewBox="0 0 1072 393"
                preserveAspectRatio="none"
              >
                <path className="fill-black" d={desktopVideoPath} />
              </svg>

              {/* Video heading */}
              {/* <div className="absolute left-5 top-5 z-30 max-w-[280px] md:left-8 md:top-8 md:max-w-lg">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/75 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                  Smart Infrastructure
                </div>

                <h2 className="text-3xl font-semibold leading-[1.02] tracking-tight text-white md:text-5xl">
                  Reliable technology, built for scale.
                </h2>

                <p className="mt-4 hidden max-w-md text-sm leading-relaxed text-white/65 md:block">
                  We deliver connected devices, enterprise systems, and
                  cloud-ready solutions for modern businesses.
                </p>
              </div> */}

              {/* Desktop certification card inside cutout */}
              <div className="absolute bottom-0 right-0 z-40 hidden h-[28%] w-[31%] items-center gap-4  pl-5 lg:flex">
                {/* <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-yellow-400 text-slate-950 ">
                  <ShieldCheck className="h-6 w-6" strokeWidth={2.2} />
                </div> */}

                <div className="min-w-0">
                  <h4 className="truncate text-[1.8vw] font-bold text-slate-950">
                    Certified Hardware
                  </h4>
                  <p className="line-clamp-1 text-[0.8vw] text-slate-500">
                    Guaranteed 100% original.
                  </p>
                </div>
              </div>

              {/* Play / Pause */}
              <button
                onClick={togglePlay}
                className="absolute bottom-4 left-4 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-white/35 md:bottom-8 md:left-8 md:h-14 md:w-14"
                aria-label={isPlaying ? "Pause video" : "Play video"}
              >
                {isPlaying ? (
                  <Pause size={21} fill="currentColor" />
                ) : (
                  <Play size={21} fill="currentColor" className="ml-1" />
                )}
              </button>

              {/* Arrow */}
              <Link href="/solutions">
                <div className="absolute right-4 top-4 z-30 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/15 text-white backdrop-blur-md transition-all duration-500 group-hover/video:-rotate-45 group-hover/video:scale-110 group-hover/video:bg-white group-hover/video:text-slate-950">
                  <ArrowUpRight className="h-5 w-5" />
                </div>
              </Link>
            </div>
          </motion.div>

          {/* Right Services Section */}
          <div className="lg:col-span-5 lg:h-[520px]">
            <div className="grid h-full grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 lg:grid-rows-2">
              {services.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: index * 0.05 }}
                    className="h-full"
                  >
                    <Link
                      href={item.href}
                      className="group/card relative flex min-h-[165px] overflow-hidden rounded-2xl bg-gray-50 p-4 transition-colors duration-300 hover:bg-gray-100 md:aspect-square md:min-h-0 md:p-3 lg:h-full lg:aspect-auto lg:rounded-3xl lg:p-5"
                    >
                      <div className="flex h-full w-full flex-col justify-between gap-5 md:gap-3 lg:gap-6">
                        {/* Top */}
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-200 text-gray-500 lg:h-11 lg:w-11 lg:rounded-2xl">
                            <Icon className="h-5 w-5" strokeWidth={2.2} />
                          </div>

                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600 transition-colors duration-300 group-hover/card:border-blue-200 md:h-8 md:w-8 lg:h-9 lg:w-9">
                            <ArrowUpRight className="h-4 w-4 md:h-3.5 md:w-3.5 lg:h-4 lg:w-4" />
                          </div>
                        </div>

                        {/* Bottom */}
                        <div>
                          <h3 className="text-base font-semibold tracking-tight text-slate-950 md:text-sm lg:text-lg xl:text-xl">
                            {item.title}
                          </h3>

                          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-500 sm:text-xs md:text-[11px] lg:text-[13px] xl:line-clamp-3 xl:text-sm">
                            {item.description}
                          </p>

                          {/* <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 md:mt-3 md:text-xs lg:mt-4 lg:text-sm">
                            Learn More
                            <span>→</span>
                          </div> */}
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}