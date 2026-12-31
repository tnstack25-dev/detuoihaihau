"use client"
import { useState, useMemo, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search } from "lucide-react"
import CardProduct from "@/components/product/card.product"
import SearchProduct from "@/components/product/search.product"
import SidebarProduct from "@/components/product/sidebar.product"
import { priceRanges } from "@/utils/product.mock"
import { ICategory } from "@/types/product"
import { IProduct } from "@/types/product"
import { useProductContext } from "@/context/product.context"
import Pagination from "./pagination"
import { useRouter, useSearchParams } from "next/navigation"

interface IProps {
  listCategories: ICategory[]
  listProducts: IProduct[]
}


const ContentProduct = (props: IProps) => {
  const { listCategories, listProducts } = props
  const { setCategories, setProducts } = useProductContext()

  const [searchTerm, setSearchTerm] = useState<string>("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>("all")
  const [minRating, setMinRating] = useState<number>(0)
  const [sortBy, setSortBy] = useState<string>("default")
  const [showFilters, setShowFilters] = useState<boolean>(false)
  const [favorites, setFavorites] = useState<number[]>([])
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  const router = useRouter()
  const searchParams = useSearchParams();
  const per_page = Number(searchParams.get('limit') || '9');

  const filteredProducts = useMemo(() => {
    const filtered = listProducts.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === "all" || product.categories.some((cat) => cat.id === parseInt(selectedCategory))
      const priceRange = priceRanges.find((range) => range.id === selectedPriceRange)
      const matchesPrice = priceRange ? product.price >= priceRange.min && product.price <= priceRange.max : true
      const matchesRating = 5 >= minRating
      // const matchesRating = product.rating >= minRating

      return matchesSearch && matchesCategory && matchesPrice && matchesRating
    })

    switch (sortBy) {
      case "price-asc":
        filtered.sort((a, b) => a.price - b.price)
        break
      case "price-desc":
        filtered.sort((a, b) => b.price - a.price)
        break
      // case "rating":
      //   filtered.sort((a, b) => b.rating - a.rating)
      //   break
      case "newest":
        filtered.sort((a, b) => (b.date_created > a.date_created ? 1 : -1))
        break
    }

    return filtered
  }, [listProducts, sortBy, searchTerm, selectedCategory, minRating, selectedPriceRange])

  const toggleFavorite = (productId: number) => {
    setFavorites((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]))
  }

  const handlePaginateChange = (page: number) => {
    console.log("Change to page:", page)
  }

  const handleChangePerPage = (itemsPerPage: number) => {
    router.push(`/san-pham?page=1&limit=${itemsPerPage}`)
  }

  useEffect(() => {
    if (listCategories) {
      setCategories(listCategories)
    }
    if (listProducts) {
      setProducts(listProducts)
    }
  }, [listCategories, listProducts, setCategories, setProducts])


  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Search and Filter Bar */}
      <SearchProduct
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        sortBy={sortBy}
        setSortBy={setSortBy}
        viewMode={viewMode}
        setViewMode={setViewMode}
        setShowFilters={setShowFilters}
        showFilters={showFilters}
        setSelectedCategory={setSelectedCategory}
        selectedCategory={selectedCategory}
        setSelectedPriceRange={setSelectedPriceRange}
        selectedPriceRange={selectedPriceRange}
        setMinRating={setMinRating}
        minRating={minRating}
      />

      <div className="flex gap-8">
        {/* Desktop Sidebar */}
        <SidebarProduct
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedPriceRange={selectedPriceRange}
          setSelectedPriceRange={setSelectedPriceRange}
          minRating={minRating}
          setMinRating={setMinRating}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        {/* Product Grid */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <p className="text-gray-600">Hiển thị {listProducts.length} sản phẩm</p>
          </div>

          <motion.div
            layout
            className={viewMode === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}
          >
            <AnimatePresence>
              {filteredProducts.map((product) => (
                <CardProduct
                  key={product.id}
                  product={product}
                  viewMode={viewMode}
                  favorites={favorites}
                  toggleFavorite={toggleFavorite}
                />
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Search className="w-16 h-16 mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Không tìm thấy sản phẩm</h3>
              <p className="text-gray-600 mb-4">Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
              <button
                onClick={() => {
                  setSearchTerm("")
                  setSelectedCategory("all")
                  setSelectedPriceRange("all")
                  setMinRating(0)
                }}
                className="text-white px-6 py-2 rounded-lg font-medium"
                style={{ backgroundColor: "oklch(.577 .245 27.325)" }}
              >
                Xem tất cả sản phẩm
              </button>
            </div>
          )}


          <Pagination
            currentPage={1}
            totalPages={Math.ceil(filteredProducts.length / per_page)}
            totalItems={filteredProducts.length}
            itemsPerPage={per_page}
            onPageChange={handlePaginateChange}
            onItemsPerPageChange={handleChangePerPage}
          />
        </div>
      </div>
    </div>
  )
}

export default ContentProduct