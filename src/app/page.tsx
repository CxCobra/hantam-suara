"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const news = [
  "Band Metalcore Rilis Baru",
  "Event Gigs Underground Surakarta",
  "Review Single Terbaru",
];

export default function HomePage() {
  return (
    <main className="bg-dark text-[#f5f5f5] bg-[radial-gradient(circle_at_top,_rgba(222,49,99,0.15),_transparent_60%)]">
      {/* HERO */}
      <section className="min-h-screen flex flex-col justify-center px-8 md:px-20">
        <p className="uppercase tracking-[0.3em] text-xs text-[#de3163] mb-6">
          Media Music Partnership
        </p>
        <h1 className="text-[var(--font-gilland)] text-7x1 md:text-8xl font-bold leading-[0.95] max-w-5xl mb-10">
          Hantam{" "}
          <span className="text-[#de3163]">
            Suara
          </span>
        </h1>
        <p className="font-[var(--font-helvetica)] max-w-x1 text-[#f5f5f5] text-lg mb-12">
          Media musik yang membedah rilisan, event, reaction, dan kultur musik underground metalcore.
        </p>
        <div>
          <button className="border border-[#f5f5f5] px-8 py-4 text-sm uppercase tracking-widest hover:bg-[#de3163] hover:border-[#0b0b0b] transition duration-300">
            Explore for More!
          </button>
        </div>
      </section>


      {/* PREVIEW */}
      {/* <section className="border-t border-neutral-800 px-8 md:px-20py-24">
        <div className="grid md:grid-cols-3 gap-16">
          <div>
            <h3 className="text-x1 font-semibold mb-4 text-[#de3163]">
              Reviews
            </h3>
            <p className="text-[#f5f5f5] text-sm leading-relaxed">
              Analisis mendalam rilisan terbaru dari skena lokal dan global.
            </p>
          </div>

          <div>
            <h3 className="text-x1 font-semibold mb-4 text-[#f5f5f5]">
              Interviews
            </h3>
            <p className="text-[#f5f5f5] text-sm leading-relaxed">
              Percakapan dengan musisi, produser, dan aktor dibalik layar.
            </p>
          </div>

          <div>
            <h3 className="text-x1 font-semibold mb-4 text-[#de3163]">
              Culture
            </h3>
            <p className="text-[#f5f5f5] text-sm leading-relaxed">
              Membaca pergerakan komunitas dan dinamika industri independen.
            </p>
          </div>
        </div>
      </section> */}
    </main>  
  );
}




// Dummy

{/* <section className="min-h-screen flex items-center px-8 md:px-20">
        <p className="uppercase tracking-[0.3em] text-xs text-[#de3163] mb-6">
          Media Music Partnership
        </p>
        <h1 className="text-6xl md:text-8xl font-bold leading-[0.95] max-w-5xl mb-10">
          Hantam{" "}
          <span className="text-[#de3163]">
            Suara
          </span>
        </h1>
        <p className="max-w-x1 text-[#f5f5f5] text-lg mb-12">
          Media musik yang membedah rilisan, event, reaction, dan kultur musik underground metalcore.
        </p>
        <div>
          <button className="border border-[#f5f5f5] px-8 py-4 text-sm uppercase tracking-widest hover:bg-[#de3163] hover:border-[#0b0b0b] transition duration-300">
            Explore for More!
          </button>
        </div>
      </section> */}

      // <section className="min-h-screen flex items-center px-8 md:px-20">
      //   <div className="grid md:grid-cols-2 gap-16 w-full items-center">

      //     {/* LEFT IMG AREA */}
      //     <div className="hidden md:flex items-center justify-center">
      //         <Image
      //           src="/public/images/hero.jpg"
      //           alt="Live Stage"
      //           width={500}
      //           height={600}
      //           className="object-cover rounded-sm"
      //           priority
      //         />
      //     </div>

      //     {/* RIGHT TEXT AREA */}
      //     <div>
      //       <p className="uppercase tracking-[0.3em] text-xs text-[#de3163] mb-6">
      //       Media Music Partnership
      //       </p>
      //       <h1 className="text-6xl md:text-8xl font-bold leading-[0.95] max-w-5xl mb-10">
      //         Hantam{" "}
      //         <span className="text-[#de3163]">
      //           Suara
      //         </span>
      //       </h1>
      //       <p className="max-w-x1 text-[#f5f5f5] text-lg mb-12">
      //         Media musik yang membedah rilisan, event, reaction, dan kultur musik underground metalcore.
      //       </p>
      //       <div>
      //         <button className="border border-[#f5f5f5] px-8 py-4 text-sm uppercase tracking-widest hover:bg-[#de3163] hover:border-[#0b0b0b] transition duration-300">
      //           Explore for More!
      //         </button>
      //       </div>
      //     </div>
      //   </div>
      // </section>