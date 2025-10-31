"use client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ChartBarIncreasingIcon,
  Database,
  Fingerprint,
  IdCard,
} from "lucide-react";
import { useState } from "react";
import { Highlighter } from "./ui/highlighter";

export default function Features() {
  type ImageKey = "item-1" | "item-2" | "item-3" | "item-4";
  const [activeItem, setActiveItem] = useState<ImageKey>();

  return (
    <section className="py-12 md:py-20 lg:py-32" id="features">
      <div className="absolute inset-0 -z-10 bg-linear-to-b sm:inset-6 sm:rounded-b-3xl"></div>
      <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-16 lg:space-y-20 dark:[--color-border:color-mix(in_oklab,var(--color-white)_10%,transparent)]">
        <div className="relative z-10 mx-auto max-w-2xl space-y-6 text-center">
          <h2 className="text-4xl font-semibold text-balance lg:text-6xl">
            Tentang diri saya
          </h2>
          {/* <p>
            Halo! Saya Fadlan Buwono Mukti, seorang Fullstack Web Developer yang
            berkomitmen membantu UMKM naik kelas melalui digitalisasi.
          </p> */}
        </div>

        <div className="grid gap-12 sm:px-12 md:grid-cols-2 lg:gap-20 lg:px-0">
          <p className="leading-relaxed">
            Halo! Saya{" "}
            <Highlighter action="underline" color="#FF9800">
              Fadlan Buwono Mukti
            </Highlighter>{" "}
            , seorang
            <Highlighter action="underline" color="#FF9800">
              Fullstack Web Developer dan Android Developer
            </Highlighter>{" "}
            yang berkomitmen membantu UMKM naik kelas melalui digitalisasi. Saya
            membangun website yang cepat, modern, dan mudah digunakan dengan
            teknologi terkini seperti{" "}
            <Highlighter action="highlight" color="#FF9800">
              React.js, Next.js, React Native,dan Nest.js
            </Highlighter>{" "}
            — semuanya dengan harga yang terjangkau untuk pelaku usaha kecil dan
            menengah. Sebagai bagian dari gerakan{" "}
            <Highlighter action="underline" color="#FF9800">
              #GoDigital
            </Highlighter>
            , saya ingin memastikan setiap UMKM memiliki akses ke website atau
            aplikasi profesional yang bisa meningkatkan kepercayaan pelanggan
            dan memperluas jangkauan bisnis secara online. Saya juga
            memanfaatkan teknologi AI secara efisien untuk mempercepat proses
            pengembangan tanpa mengorbankan kualitas hasil akhir.
          </p>

          <Accordion
            type="single"
            value={activeItem}
            onValueChange={(value) => setActiveItem(value as ImageKey)}
            className="w-full"
          >
            <AccordionItem value="item-1">
              <AccordionTrigger>
                <div className="flex items-center gap-2 text-base">
                  <Database className="size-4" />
                  Website UMKM
                </div>
              </AccordionTrigger>
              <AccordionContent>
                Lyra is evolving to be more than just the models. It supports an
                entire to the APIs and platforms helping developers and
                businesses innovate.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>
                <div className="flex items-center gap-2 text-base">
                  <Fingerprint className="size-4" />
                  Landing Page Bisnis
                </div>
              </AccordionTrigger>
              <AccordionContent>
                Lyra is evolving to be more than just the models. It supports an
                entire to the APIs and platforms helping developers and
                businesses innovate.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>
                <div className="flex items-center gap-2 text-base">
                  <IdCard className="size-4" />
                  Website Katalog Produk
                </div>
              </AccordionTrigger>
              <AccordionContent>
                Lyra is evolving to be more than just the models. It supports an
                entire to the APIs and platforms helping developers and
                businesses innovate.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>
                <div className="flex items-center gap-2 text-base">
                  <ChartBarIncreasingIcon className="size-4" />
                  Sistem Pemesanan / Booking
                </div>
              </AccordionTrigger>
              <AccordionContent>
                Lyra is evolving to be more than just the models. It supports an
                entire to the APIs and platforms helping developers and
                businesses innovate.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5">
              <AccordionTrigger>
                <div className="flex items-center gap-2 text-base">
                  <ChartBarIncreasingIcon className="size-4" />
                  Website Toko Online
                </div>
              </AccordionTrigger>
              <AccordionContent>
                Lyra is evolving to be more than just the models. It supports an
                entire to the APIs and platforms helping developers and
                businesses innovate.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-6">
              <AccordionTrigger>
                <div className="flex items-center gap-2 text-base">
                  <ChartBarIncreasingIcon className="size-4" />
                  Website performa tinggi @ SEO Friendly
                </div>
              </AccordionTrigger>
              <AccordionContent>
                Lyra is evolving to be more than just the models. It supports an
                entire to the APIs and platforms helping developers and
                businesses innovate.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </section>
  );
}
