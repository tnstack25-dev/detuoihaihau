"use client"
import { useRef, useEffect } from "react"
import Feedbacks from "@/components/home/feedbacks"
import ProductsHome from "@/components/home/products.home"
import ContactHome from "@/components/home/contact.home"
import About from "@/components/home/about"
import Features from "@/components/home/features"
import HeroHome from "@/components/home/hero.home"
import { useAppContext } from "@/context/app.context"
import { ICategory, IProduct } from "@/types/product"
import { useHomeContext } from "@/context/home.context"

interface IProps {
  listProducts?: IProduct[]
  listCategories?: ICategory[]
}

const ContentHome = (props: IProps) => {
  const { listProducts, listCategories } = props
  const { setActiveHeader, setScrollHomePage } = useAppContext()
  const { setCategories, setProducts } = useHomeContext()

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
    setScrollHomePage(window.scrollY)

    // Update active section based on scroll position
    const sections = ["home", "about", "products", "testimonials", "contact"]
    for (const section of sections) {
      const element = sectionRefs[section].current
      if (element) {
        const rect = element.getBoundingClientRect()
        if (rect.top <= 100 && rect.bottom >= 100) {
          setActiveHeader(section)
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

  useEffect(() => {
    if (listCategories) {
      setCategories(listCategories)
    }
    if (listProducts) {
      setProducts(listProducts)
    }
  }, [listCategories, setCategories, listProducts, setProducts])

  return (
    <div>
      {/* Hero Section with animation */}
      <HeroHome sectionRefs={sectionRefs} />

      {/* Features Section with scroll animation */}
      <Features />

      {/* About Section with scroll animation */}
      <About sectionRefs={sectionRefs} />

      {/* Products Section with scroll animation */}
      <ProductsHome sectionRefs={sectionRefs} />

      {/* Testimonials Section with scroll animation */}
      <Feedbacks sectionRefs={sectionRefs} />

      {/* Contact Section with scroll animation */}
      <ContactHome />
    </div>
  )
}

export default ContentHome