'use client'

import { createContext, useContext, useState } from "react"

interface IPostContext {
  cateSelected: string
  setCateSelected: (v: string) => void
}

export const PostContext = createContext<IPostContext | null>(null)

export const PostContextProvider = ({ children }: { children: React.ReactNode }) => {

  const [cateSelected, setCateSelected] = useState<string>("")

  return (
    <PostContext.Provider value={{
      cateSelected, setCateSelected
    }}>
      {children}
    </PostContext.Provider>
  )
}

export const usePostContext = () => useContext(PostContext) as IPostContext