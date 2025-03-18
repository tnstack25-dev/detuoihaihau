"use client"
import type React from "react"
import { useRef, useState, useEffect } from "react"
import AppFooter from "@/components/app.footer"
import Feedbacks from "@/components/feedbacks"
import Products from "@/components/products"
import Contact from "@/components/contact"
import AppHeader from "@/components/app.header"
import About from "@/components/about"
import Features from "@/components/features"
import Hero from "@/components/hero"
import ContactButtons from "@/components/button/contact.button"
import BackToTopButton from "@/components/button/back.totop.button"


export default function Home() {
  const [scrollY, setScrollY] = useState<number>(0)
  const [activeSection, setActiveSection] = useState<string>("home")

  // Add type for sectionRefs
  const sectionRefs: SectionRefs = {
    home: useRef<HTMLElement>(null),
    about: useRef<HTMLElement>(null),
    products: useRef<HTMLElement>(null),
    testimonials: useRef<HTMLElement>(null),
    contact: useRef<HTMLElement>(null),
  }

  // Handle scroll event
  const handleScroll = () => {
    setScrollY(window.scrollY)

    // Update active section based on scroll position
    const sections = ["home", "about", "products", "testimonials", "contact"]
    for (const section of sections) {
      const element = sectionRefs[section].current
      if (element) {
        const rect = element.getBoundingClientRect()
        if (rect.top <= 100 && rect.bottom >= 100) {
          setActiveSection(section)
          break
        }
      }
    }
  }

  // Handle scroll events
  useEffect(() => {
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])


  return (
    <div className="flex min-h-screen flex-col bg-gray-50 overflow-hidden">
      {/* Header */}
      <AppHeader activeSection={activeSection} scrollY={scrollY} />

      <main>
        {/* Hero Section with animation */}
        <Hero sectionRefs={sectionRefs} />

        {/* Features Section with scroll animation */}
        <Features />

        {/* About Section with scroll animation */}
        <About sectionRefs={sectionRefs} />

        {/* Products Section with scroll animation */}
        <Products sectionRefs={sectionRefs} />

        {/* Testimonials Section with scroll animation */}
        <Feedbacks sectionRefs={sectionRefs} />

        {/* Contact Section with scroll animation */}
        <Contact sectionRefs={sectionRefs} />
      </main>
      {/* App Footer */}
      <AppFooter />

      <ContactButtons />
      <BackToTopButton />
    </div>
  )
}

