'use client'

import { ICategory, IProduct } from "@/types/product"
import { createContext, useContext, useState } from "react"

interface IHomeContext {
  categories: ICategory[]
  setCategories: (v: ICategory[]) => void
  products: IProduct[]
  setProducts: (v: IProduct[]) => void
}

export const HomeContext = createContext<IHomeContext | null>(null)

export const HomeContextProvider = ({ children }: { children: React.ReactNode }) => {

  const [categories, setCategories] = useState<ICategory[]>([])
  const [products, setProducts] = useState<IProduct[]>([])

  return (
    <HomeContext.Provider value={{
      categories, setCategories, products, setProducts
    }}>
      {children}
    </HomeContext.Provider>
  )
}

export const useHomeContext = () => useContext(HomeContext) as IHomeContext