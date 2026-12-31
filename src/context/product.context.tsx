'use client'

import { ICategory, IVariant } from "@/types/product"
import { IProduct } from "@/types/product"
import { createContext, useContext, useState } from "react"

interface IProductContext {
  categories: ICategory[]
  setCategories: (v: ICategory[]) => void
  products: IProduct[]
  setProducts: (v: IProduct[]) => void
  product: IProduct | null
  setProduct: (v: IProduct | null) => void
  variants: IVariant[]
  setVariants: (v: IVariant[]) => void
}

export const ProductContext = createContext<IProductContext | null>(null)

export const ProductContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [categories, setCategories] = useState<ICategory[]>([])
  const [products, setProducts] = useState<IProduct[]>([])
  const [product, setProduct] = useState<IProduct | null>(null)
  const [variants, setVariants] = useState<IVariant[]>([])

  return (
    <ProductContext.Provider value={{
      categories, setCategories, products, setProducts, product, setProduct, variants, setVariants
    }}>
      {children}
    </ProductContext.Provider>
  )
}

export const useProductContext = () => useContext(ProductContext) as IProductContext