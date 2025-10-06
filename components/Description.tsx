"use client"
import ScrollReveal from './ScrollReveal';


const Description = () => {
  return (
    <div className="w-full  flex justify-center text-center lg:py-32 pt-16 px-1 ">
    <ScrollReveal
      baseOpacity={0}
      enableBlur={true}
      baseRotation={5}
      blurStrength={15}
      textClassName='font-medium text-[#4b5563] text-2xl lg:text-4xl'
      containerClassName='lg:max-w-[80%]'
    >
      Non-profit organizations (NPOs) and charitable associations play a crucial role in socio-economic development and humanitarian aid in the Arab and African regions. This summit brings together stakeholders to explore innovative and resilient solutions for sustainable financing.
    </ScrollReveal>
    </div>
  );
};

export default Description;