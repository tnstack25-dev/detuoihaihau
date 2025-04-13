'use client'

import { createContext, useContext, useState } from "react"

interface IAppContext {
  activeHeader: string
  setActiveHeader: (v: string) => void
  scrollHomePage: number
  setScrollHomePage: (v: number) => void
  isMenuOpen: boolean
  setIsMenuOpen: (v: boolean) => void
  // setActiveHeader: React.Dispatch<React.SetStateAction<string>>
}

export const AppContext = createContext<IAppContext | null>(null)

export const AppContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false)
  const [activeHeader, setActiveHeader] = useState<string>("home")
  const [scrollHomePage, setScrollHomePage] = useState<number>(0)

  return (
    <AppContext.Provider value={{
      activeHeader, setActiveHeader,
      scrollHomePage, setScrollHomePage,
      isMenuOpen, setIsMenuOpen
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useAppContext = () => useContext(AppContext) as IAppContext