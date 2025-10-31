"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";

import { motion } from "framer-motion";
// import { ArrowRight } from "lucide-react";
// import { HyperText } from "./ui/hyper-text";
import { TypingAnimation } from "./ui/typing-animation";
import { LineShadowText } from "./ui/line-shadow-text";
// import { useTheme } from "next-themes";
export default function HeroSection() {
  //   const theme = useTheme();
  //   const shadowColor = theme.resolvedTheme === "dark" ? "white" : "black";
  return (
    <section className="h-full" id="hero">
      <div className="container mx-auto h-full max-w-6xl">
        <div className="flex flex-col items-center justify-between pt-12 pb-24 sm:pt-44 md:pt-44 md:pb-32 lg:pt-44 lg:pb-56 xl:flex-row">
          <div className="order-2 justify-center text-center lg:px-5 xl:order-none xl:text-left">
            {/* <Link
              href="/"
              className="mx-auto flex w-fit items-center gap-2 rounded-(--radius) border p-1 pr-3 lg:ml-0"
            >
              <span className="px-2 py-2 text-sm">Hey! It's me Fadlan.</span>
              <span className="block h-4 w-px bg-(--color-border)"></span>

              <ArrowRight className="size-4" />
            </Link> */}
            <TypingAnimation typeSpeed={50} className="text-xl font-light">
              Hey! It's me Fadlan Buwono Mukti.
            </TypingAnimation>
            <h1 className="mt-8 max-w-2xl text-5xl font-medium text-balance md:text-6xl lg:mt-2 xl:text-7xl">
              Bangun ide Anda secara profesional dan
              <LineShadowText className="italic" shadowColor={"white"}>
                Cepat
              </LineShadowText>
            </h1>
            <p className="mt-8 max-w-2xl text-lg text-pretty">
              Saya adalah Fullstack Web Developer dan Android Developer yang
              siap membantu UMKM seperti Anda hadir secara online melalui
              website yang modern, responsif, dan dibangun dengan teknologi
              terkini.
            </p>
            <div className="mt-12 flex flex-col items-center justify-center gap-2 sm:flex-row xl:justify-start">
              <Button asChild size="lg" className="px-5 text-base">
                <Link href="/file/cv.pdf" target="_blank">
                  <span className="text-nowrap">Lihat CV</span>
                </Link>
              </Button>
              <Button
                key={2}
                asChild
                size="lg"
                variant="ghost"
                className="px-5 text-base"
              >
                <Link href="#link">
                  <span className="text-nowrap">Mari Berkolaborasi</span>
                </Link>
              </Button>
            </div>
          </div>
          <div className="order-1 mb-8 xl:order-none xl:mb-0">
            <div className="relative h-[300px] w-[300px] xl:h-[506px] xl:w-[506px]">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{
                  opacity: 1,
                  transition: { duration: 0.4, ease: "easeIn" },
                }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="relative h-[250px] w-[250px] xl:h-[450px] xl:w-[450px]">
                  <Image
                    src="/image/photo_profile.jpg"
                    priority
                    quality={100}
                    fill
                    alt=""
                    className="rounded-full object-cover"
                  />
                </div>
              </motion.div>

              <motion.svg
                className="absolute inset-0 h-full w-full"
                fill="transparent"
                viewBox="0 0 506 506"
                xmlns="http://www.w3.org/2000/svg"
              >
                <motion.circle
                  cx="253"
                  cy="253"
                  r="250"
                  stroke="#00FF99"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ strokeDasharray: "24 10 0 0" }}
                  animate={{
                    strokeDasharray: [
                      "15 120 25 25",
                      "16 25 92 72",
                      "4 250 22 22",
                    ],
                    rotate: [120, 360],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    repeatType: "reverse",
                  }}
                />
              </motion.svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
