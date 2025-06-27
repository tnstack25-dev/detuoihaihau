import { useProductContext } from '@/context/product.context'
import { priceRanges } from '@/utils/product.mock'
import { Star, X } from 'lucide-react'

interface IProps {
  selectedCategory: string
  setSelectedCategory: (category: string) => void
  selectedPriceRange: string
  setSelectedPriceRange: (range: string) => void
  minRating: number
  setMinRating: (rating: number) => void
  searchTerm: string
  setSearchTerm: (term: string) => void
}

const SidebarProduct = (props: IProps) => {
  const {
    selectedCategory,
    setSelectedCategory,
    selectedPriceRange,
    setSelectedPriceRange,
    minRating,
    setMinRating,
    searchTerm,
    setSearchTerm
  } = props

  const { categories } = useProductContext()


  return (
    <div className="hidden lg:block w-64 flex-shrink-0">
      <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Bộ lọc</h3>

        {/* Category Filter */}
        <div className="mb-6">
          <h4 className="text-sm font-medium text-gray-700 mb-3">Danh mục</h4>
          <div className="space-y-2">
            {categories.map((category) => (
              <label key={category.id} className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="category"
                  value={category.id}
                  checked={selectedCategory === ''+category.id}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-4 h-4"
                  style={{ accentColor: "oklch(.577 .245 27.325)" }}
                />
                <span className="ml-2 text-sm text-gray-700">
                  {category.name} ({category.count})
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Price Filter */}
        <div className="mb-6">
          <h4 className="text-sm font-medium text-gray-700 mb-3">Mức giá</h4>
          <div className="space-y-2">
            {priceRanges.map((range) => (
              <label key={range.id} className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="price"
                  value={range.id}
                  checked={selectedPriceRange === range.id}
                  onChange={(e) => setSelectedPriceRange(e.target.value)}
                  className="w-4 h-4"
                  style={{ accentColor: "oklch(.577 .245 27.325)" }}
                />
                <span className="ml-2 text-sm text-gray-700">{range.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Rating Filter */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-3">Đánh giá</h4>
          <div className="space-y-2">
            {[0, 3, 4, 4.5].map((rating) => (
              <label key={rating} className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="rating"
                  value={rating}
                  checked={minRating === rating}
                  onChange={() => setMinRating(rating)}
                  className="w-4 h-4"
                  style={{ accentColor: "oklch(.577 .245 27.325)" }}
                />
                <span className="ml-2 flex items-center text-sm text-gray-700">
                  <Star className="w-4 h-4 mr-1 fill-current text-yellow-400" />
                  {rating === 0 ? "Tất cả" : `${rating} sao trở lên`}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Clear Filters */}
        {(searchTerm || selectedCategory !== "all" || selectedPriceRange !== "all" || minRating > 0) && (
          <button
            onClick={() => {
              setSearchTerm("")
              setSelectedCategory("all")
              setSelectedPriceRange("all")
              setMinRating(0)
            }}
            className="w-full mt-6 flex items-center justify-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            <X className="w-4 h-4 mr-2" />
            Xóa bộ lọc
          </button>
        )}
      </div>
    </div>
  )
}

export default SidebarProduct