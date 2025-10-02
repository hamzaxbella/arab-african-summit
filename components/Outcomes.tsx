'use client'
import Image from "next/image"
import SectionTitle from "./SectionTitle"
import { out1, out2, out3 } from "@/public"
import { useRef, useLayoutEffect, useState } from "react"
import { gsap } from "gsap"

const Outcomes = () => {
  const [currentImage, setCurrentImage] = useState(0)
  const imageRef = useRef<HTMLDivElement>(null)
  const imageElementsRef = useRef<HTMLImageElement[]>([])
  
  const outcomContent = [
    {
      number : "01.",
      title : "RoadMap",
      image : out1,
      description : "A joint roadmap for more resilient and sustainable financing."
      
    },
    {
      number : "02.",
      title : "Pilot Initiatives",
      image : out2,
      description : "Launching collaborative initiatives between African and Arab countries."
    },
    {
      number : "03.",
      title : "Dialogue Platform",
      image : out3,
      description : "Creating a permanent platform for knowledge sharing and concerted action."
    },
  ]

  useLayoutEffect(() => {
    // Initialize GSAP and set initial state for images
    if (imageElementsRef.current) {
      imageElementsRef.current.forEach((img, index) => {
        if (img) {
          gsap.set(img, { 
            opacity: index === 0 ? 1 : 0,
            scale: index === 0 ? 1 : 1.1
          })
        }
      })
    }
  }, [])

  const handleMouseEnter = (index: number) => {
    if (index === currentImage) return

    const currentImg = imageElementsRef.current[currentImage]
    const nextImg = imageElementsRef.current[index]

    if (currentImg && nextImg) {
      // Animate out current image
      gsap.to(currentImg, {
        opacity: 0,
        scale: 0.95,
        duration: 0.4,
        ease: "power2.out"
      })

      // Animate in new image
      gsap.fromTo(nextImg, 
        { opacity: 0, scale: 1.1 },
        { 
          opacity: 1, 
          scale: 1,
          duration: 0.4,
          ease: "power2.out"
        }
      )
    }

    setCurrentImage(index)
  }
  
  return (
    <div>
      <SectionTitle title="summit outcomes" />
      <div className="flex gap-6 h-[700px] ">
        <div className="flex-1 w-full  overflow-hidden rounded-2xl relative">
          {outcomContent.map((outcome, index) => (
            <Image 
              key={index}
              ref={el => {
                if (el) imageElementsRef.current[index] = el
              }}
              className="absolute top-0 left-0 w-full h-full object-cover" 
              src={outcome.image} 
              width={1800} 
              height={640} 
              alt={outcome.title}
            />
          ))}
        </div>
        <div className="flex-1 flex justify-center items-center ">
          <div className="flex flex-col justify-between gap-8  ">
            {
              outcomContent.map((outcome, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-12 p-4 rounded-xl transition-all duration-300 cursor-pointer hover:bg-gray-100"
                  onMouseEnter={() => handleMouseEnter(index)}
                >
                  <div className="p-8 text-xl font-semibold bg-primary text-white rounded-full">
                    {outcome.number}
                  </div>
                  <div> 
                    <h3 className="text-2xl font-medium uppercase">{outcome.title}</h3>
                    <p className="text-xl font-light">{outcome.description}</p>
                  </div>
                </div>
              ))
          } 
          </div>
        </div>
      </div>
    </div>
  )
}

export default Outcomes