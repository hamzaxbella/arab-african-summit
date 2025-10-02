'use client'
import React, { useRef, useLayoutEffect } from 'react'
import Image from 'next/image'
import { logo } from '@/public'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Footer = () => {
  const footerRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const dividerRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Set initial states
      gsap.set([logoRef.current, contentRef.current], { 
        y: 50, 
        opacity: 0 
      })
      gsap.set(dividerRef.current, { 
        scaleX: 0,
        transformOrigin: "left center"
      })

      // Create timeline for footer reveal
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top bottom-=100",
          end: "bottom bottom",
          toggleActions: "play none none reverse"
        }
      })

      // Animate divider first
      tl.to(dividerRef.current, {
        scaleX: 1,
        duration: 0.8,
        ease: "power2.out"
      })
      
      // Then animate logo
      .to(logoRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power2.out"
      }, "-=0.4")
      
      // Finally animate content
      .to(contentRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power2.out"
      }, "-=0.3")

    }, footerRef)

    return () => ctx.revert()
  }, [])

  return (
    <footer ref={footerRef} className="bg-white py-16 px-8">
      <div className="max-w-6xl mx-auto">
        {/* Divider Line */}
        <div 
          ref={dividerRef}
          className="h-[1px] bg-gray-200 mb-12"
        ></div>
        
        {/* Footer Content */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo Section */}
          <div ref={logoRef} className="flex items-center">
            <Image 
              src={logo} 
              alt="Arab Summit Logo" 
              width={120} 
              height={60}
              className="object-contain"
            />
          </div>

          {/* Content Section */}
          <div ref={contentRef} className="flex flex-col md:flex-row items-center gap-8 text-gray-600">
            {/* Contact Info */}
            <div className="text-center md:text-left">
              <p className="text-sm font-light">
                Arab Summit for NPO Financing
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Bridging Arab-African Cooperation
              </p>
            </div>

            {/* Year */}
            <div className="text-center">
              <p className="text-xs text-gray-400">
                © 2025 All Rights Reserved
              </p>
            </div>

            {/* Links */}
            <div className="flex gap-6 text-xs">
              <a 
                href="#" 
                className="text-gray-400 hover:text-gray-600 transition-colors duration-300"
              >
                Privacy
              </a>
              <a 
                href="#" 
                className="text-gray-400 hover:text-gray-600 transition-colors duration-300"
              >
                Terms
              </a>
              <a 
                href="#" 
                className="text-gray-400 hover:text-gray-600 transition-colors duration-300"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer