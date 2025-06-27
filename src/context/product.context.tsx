'use client'

import { ICategory } from "@/types/product"
import { IProduct } from "@/types/product"
import { createContext, useContext, useState } from "react"

interface IProductContext {
  categories: ICategory[]
  setCategories: (v: ICategory[]) => void
  products: IProduct[]
  setProducts: (v: IProduct[]) => void
}

export const ProductContext = createContext<IProductContext | null>(null)

export const ProductContextProvider = ({ children }: { children: React.ReactNode }) => {

  const [categories, setCategories] = useState<ICategory[]>([])
  const [products, setProducts] = useState<IProduct[]>([])

  return (
    <ProductContext.Provider value={{
      categories, setCategories, products, setProducts
    }}>
      {children}
    </ProductContext.Provider>
  )
}

export const useProductContext = () => useContext(ProductContext) as IProductContext