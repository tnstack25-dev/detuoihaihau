import { useProductContext } from '@/context/product.context'
import { priceRanges, sortOptions } from '@/utils/product.mock'
import debounce from 'debounce'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Filter, Grid3X3, List, Search, Star } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'

interface IProps {
  searchTerm: string
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>
  sortBy: string
  setSortBy: React.Dispatch<React.SetStateAction<string>>
  viewMode: "grid" | "list"
  setViewMode: React.Dispatch<React.SetStateAction<"grid" | "list">>
  setShowFilters: React.Dispatch<React.SetStateAction<boolean>>
  showFilters: boolean
  setSelectedCategory: React.Dispatch<React.SetStateAction<string>>
  selectedCategory: string
  selectedPriceRange: string
  setSelectedPriceRange: React.Dispatch<React.SetStateAction<string>>
  setMinRating: React.Dispatch<React.SetStateAction<number>>
  minRating: number
}

const SearchProduct = (props: IProps) => {
  const {
    searchTerm,
    setSearchTerm,
    sortBy,
    setSortBy,
    viewMode,
    setViewMode,
    setShowFilters,
    showFilters,
    setSelectedCategory,
    selectedCategory,
    setSelectedPriceRange,
    selectedPriceRange,
    setMinRating,
    minRating
  } = props
  const [searchValue, setSearchValue] = useState<string>(searchTerm)
  const { categories } = useProductContext()


  const debouncedSearch = useMemo(
    () =>
      debounce((value: string) => {
        setSearchTerm(value)
      }, 500),
    []
  )

  const handleSearchChange = (value: string) => {
    setSearchValue(value)
    debouncedSearch(value)
  }

  useEffect(() => {
    return () => {
      debouncedSearch.clear()
    }
  }, [debouncedSearch])

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Search */}
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Tìm kiếm sản phẩm..."
            value={searchValue}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent outline-none"
            style={{ "--tw-ring-color": "oklch(.577 .245 27.325)" } as React.CSSProperties}
          />
        </div>

        {/* Filter Toggle */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="lg:hidden flex items-center justify-center px-4 py-3 text-white rounded-lg font-medium"
          style={{ backgroundColor: "oklch(.577 .245 27.325)" }}
        >
          <Filter className="w-5 h-5 mr-2" />
          Bộ lọc
        </button>

        {/* Sort */}
        <div className="relative">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-3 pr-8 focus:ring-2 focus:border-transparent outline-none"
            style={{ "--tw-ring-color": "oklch(.577 .245 27.325)" } as React.CSSProperties}
          >
            {sortOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.name}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
        </div>

        {/* View Mode */}
        <div className="hidden lg:flex border border-gray-300 rounded-lg">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-3 rounded-l-lg ${viewMode === "grid" ? "text-white" : "text-gray-600 hover:text-gray-900"}`}
            style={{
              backgroundColor: viewMode === "grid" ? "oklch(.577 .245 27.325)" : "transparent",
            }}
          >
            <Grid3X3 className="w-5 h-5" />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-3 rounded-r-lg border-l border-gray-300 ${
              viewMode === "list" ? "text-white" : "text-gray-600 hover:text-gray-900"
            }`}
            style={{
              backgroundColor: viewMode === "list" ? "oklch(.577 .245 27.325)" : "transparent",
            }}
          >
            <List className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Mobile Filters */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden mt-6 pt-6 border-t border-gray-200"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Danh mục</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:border-transparent outline-none"
                  style={{ "--tw-ring-color": "oklch(.577 .245 27.325)" } as React.CSSProperties}
                >
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name} ({category.count})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Mức giá</label>
                <select
                  value={selectedPriceRange}
                  onChange={(e) => setSelectedPriceRange(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:border-transparent outline-none"
                  style={{ "--tw-ring-color": "oklch(.577 .245 27.325)" } as React.CSSProperties}
                >
                  {priceRanges.map((range) => (
                    <option key={range.id} value={range.id}>
                      {range.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Đánh giá tối thiểu</label>
              <div className="flex space-x-2">
                {[0, 3, 4, 4.5].map((rating) => (
                  <button
                    key={rating}
                    onClick={() => setMinRating(rating)}
                    className={`flex items-center px-3 py-2 rounded-lg border transition-colors ${
                      minRating === rating ? "text-white" : "border-gray-300 hover:border-gray-400 text-gray-700"
                    }`}
                    style={{
                      backgroundColor: minRating === rating ? "oklch(.577 .245 27.325)" : "transparent",
                      borderColor: minRating === rating ? "oklch(.577 .245 27.325)" : undefined,
                    }}
                  >
                    <Star className="w-4 h-4 mr-1 fill-current text-yellow-400" />
                    {rating === 0 ? "Tất cả" : `${rating}+`}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default SearchProduct