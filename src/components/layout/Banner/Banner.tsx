import React from "react";
import { Button } from "@/components/ui/button";
import type { ReactNode } from "react";


interface props {
  children1Image :ReactNode,
  children2Headline :ReactNode,
  children3Title :ReactNode,
  children4Button :ReactNode,
}

const Banner: React.FC<props> = (props) => (
  <section className="bg-[#2D4B3E] dark:bg-gray-900 justify-center items-center flex">
    {props.children1Image}
    <div className="py-8 mt-9 px-4 mx-auto max-w-200 max-md:w-90 text-center max-lg:py-16 lg:px-12 absolute justify-center items-center flex flex-col">
      {props.children2Headline}
      <div className="w-220 max-md:w-70">
        {props.children3Title}
      </div>
      <section className="gap-4 flex items-center justify-center">
        {props.children4Button}
      </section>
    </div>
  </section>
);

export default Banner;
