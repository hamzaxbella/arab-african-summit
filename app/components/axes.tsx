"use client";
import React from "react";
import SectionTitle from "./SectionTitle";
import { ax1, ax2, ax3 } from "@/public";
import Image from "next/image";

const Axes = () => {
  const content = [
    {
      image: ax1,
      title: "Traditional Financing in the Face of New Geopolitical Dynamics:",
      ax1: "The impact of global crises and donor priorities on NPO funding.",
      ax2: "Strategies for diversifying funding sources and reducing dependence on international aid.",
    },
    {
      image: ax2,
      title: "The Rise of Islamic Finance and Social Impact Investment:",
      ax1: "The role of Zakat and Waqfs (endowments) as sustainable funding mechanisms.",
      ax2: "Opportunities for partnerships with social investment funds and private companies.",
    },
    {
      image: ax3,
      title: "Governance and Transparency in a Changing World:",
      ax1: "How improved governance and increased transparency build donor and partner trust.",
      ax2: "Using technology to optimize financial management and accountability.",
    },
  ];

  return (
    <div>
      <SectionTitle title="Thematic axes" />
      <div className=" flex flex-col gap-8 ">
        {content.map((axe, idx) => (
          <div
            key={idx}
            className="relative w-full h-screen rounded-2xl overflow-hidden"
          >
            <Image
              className="absolute left-0 top-0 w-full h-full object-cover"
              src={axe.image}
              width={1800}
              height={600}
              alt={axe.title}
            />
            <div className="p-8 flex gap-3 flex-col justify-end w-full h-full bg-black/40 absolute left-0 top-0">
              <h2 className="text-white text-3xl font-light">{axe.title}</h2>
              <div className="flex gap-6">
                <div className="flex   items-center">
                  <div className="w-16 h-[1px] bg-white/90"></div>
                  <div className="w-2 h-2 bg-white/90 rounded-full"></div>
                </div>
                <p className="text-xl text-white font-extralight">
                  {axe.ax1}
                </p>
              </div>
              <div className="flex gap-6">
                <div className="flex   items-center">
                  <div className="w-16 h-[1px] bg-white/90"></div>
                  <div className="w-2 h-2 bg-white/90 rounded-full"></div>
                </div>
                <p className="text-xl text-white font-extralight">
                  {axe.ax2}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Axes;
