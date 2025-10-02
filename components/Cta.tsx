import Image from "next/image";
import { crystalWaves, waveleft, waveright } from "@/public";
import ShinyText from "./ShinyText";
import Link from "next/link"
import { btnArrow } from "@/public";
const Cta = () => {
  return (
    <div className=" relative my-16 max-w-full h-[400px] flex justify-between  items-center">
      <Image className="z-[0]" src={waveright} alt="wave right" />

      <div className="absolute z-[1] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] rounded-xl overflow-hidden py-8 px-12 h-fit flex  gap-6  flex-col justify-center items-center">
      <ShinyText
        text="Join the Arab-African Summit on Non-Profit Financing. Sign up as Institutional Partner, Media Partner, or Sponsor."
        disabled={false}
        speed={8}
        className="custom-class text-center gap-6 z-[1] !text-black/80 text-2xl"
      />
      
       <button className="z-[1] reveal-button hover:bg-primary group hover:ring-primary transition-all duration-150 cursor-pointer w-fit flex gap-2 ring-black/90 ring-1 rounded-xl px-6 py-3 md:px-8 md:py-4">
            <Link href={"https://docs.google.com/forms/d/e/1FAIpQLSfcVy1sk4YTa5kO6F3JxU07ID0lDm1AiMn62PNjF_6x3eRYkA/viewform"} target="_blank" className="text-base md:text-lg capitlize text-black/90 group-hover:text-white  ">Register Now</Link>
            <Image className="z-[0]" src={btnArrow} alt={"Register now"} />
          </button>
          <div  className="absolute z-[0] top-0 left-0 w-full h-full backdrop:blur-2xl bg-white/80"/>
        <Image className="absolute z-[-1] top-0 left-0 w-full h-full object-fit" src={crystalWaves} alt="crystal waves" />
      </div>
      <Image className="scale-x-[-1]" src={waveleft} alt="wave left" />
    </div>
  );
};

export default Cta;
