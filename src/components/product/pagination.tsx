"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  MoreHorizontal
} from "lucide-react"

interface PaginationProps {
  currentPage: number
  totalPages: number
  totalItems: number
  itemsPerPage: number
  onPageChange: (page: number) => void
  onItemsPerPageChange: (itemsPerPage: number) => void
  showItemsPerPage?: boolean
  showPageInfo?: boolean
  showJumpToPage?: boolean
  className?: string
}


const Pagination = ({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  onPageChange,
  onItemsPerPageChange,
  showItemsPerPage = true,
  showPageInfo = true,
  showJumpToPage = true,
  className = "",
}: PaginationProps) => {
  const [jumpToPage, setJumpToPage] = useState("")
  const [showJumpInput, setShowJumpInput] = useState(false)

  const itemsPerPageOptions = [9, 12, 15, 24, 30]

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages = []
    const maxVisiblePages = 7

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      if (currentPage <= 4) {
        for (let i = 1; i <= 5; i++) {
          pages.push(i)
        }
        pages.push("ellipsis")
        pages.push(totalPages)
      } else if (currentPage >= totalPages - 3) {
        pages.push(1)
        pages.push("ellipsis")
        for (let i = totalPages - 4; i <= totalPages; i++) {
          pages.push(i)
        }
      } else {
        pages.push(1)
        pages.push("ellipsis")
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i)
        }
        pages.push("ellipsis")
        pages.push(totalPages)
      }
    }

    return pages
  }

  const handleJumpToPage = () => {
    const page = Number.parseInt(jumpToPage)
    if (page >= 1 && page <= totalPages) {
      onPageChange(page)
      setJumpToPage("")
      setShowJumpInput(false)
    }
  }

  const getItemRange = () => {
    const start = (currentPage - 1) * itemsPerPage + 1
    const end = Math.min(currentPage * itemsPerPage, totalItems)
    return { start, end }
  }

  const { start, end } = getItemRange()

  return (
    <div className={`bg-white rounded-lg shadow-sm p-4 mt-10 ${className}`}>
      {/* Top Section - Items per page and page info */}
      {(showItemsPerPage || showPageInfo) && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {showItemsPerPage && (
            <div className="flex items-center space-x-3">
              <span className="text-sm text-gray-600 font-medium">Hiển thị:</span>
              <select
                value={itemsPerPage}
                onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none bg-white"
              >
                {itemsPerPageOptions.map((option) => (
                  <option key={option} value={option}>
                    {option} sản phẩm
                  </option>
                ))}
              </select>
            </div>
          )}

          {showPageInfo && (
            <div className="text-sm text-gray-600">
              Hiển thị <span className="font-semibold text-gray-900">{start}</span> - <span className="font-semibold text-gray-900">{end}</span> / <span className="font-semibold text-orange-600">{totalItems}</span> sản phẩm
            </div>
          )}

          {/* Page Navigation */}
          <div className="flex items-center space-x-1">
            {/* First Page */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onPageChange(1)}
              disabled={currentPage === 1}
              className="p-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-orange-50 hover:border-orange-300 hover:text-orange-600 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:border-gray-300 disabled:hover:text-gray-600 transition-all"
              title="Trang đầu"
            >
              <ChevronsLeft className="w-4 h-4" />
            </motion.button>

            {/* Previous Page */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="p-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-orange-50 hover:border-orange-300 hover:text-orange-600 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:border-gray-300 disabled:hover:text-gray-600 transition-all"
              title="Trang trước"
            >
              <ChevronLeft className="w-4 h-4" />
            </motion.button>

            {/* Page Numbers */}
            <div className="flex items-center space-x-1">
              {getPageNumbers().map((page, index) => (
                <div key={index}>
                  {page === "ellipsis" ? (
                    <button
                      onClick={() => setShowJumpInput(!showJumpInput)}
                      className="px-3 py-2 text-gray-400 hover:text-orange-600 transition-colors"
                      title="Nhảy đến trang"
                    >
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  ) : (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => onPageChange(page as number)}
                      className={`px-3 py-2 rounded-lg border font-medium transition-all ${
                        currentPage === page
                          ? "bg-gradient-to-r from-orange-500 to-red-600 text-white border-orange-500 shadow-md"
                          : "border-gray-300 text-gray-600 hover:bg-orange-50 hover:border-orange-300 hover:text-orange-600"
                      }`}
                    >
                      {page}
                    </motion.button>
                  )}
                </div>
              ))}
            </div>

            {/* Next Page */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-orange-50 hover:border-orange-300 hover:text-orange-600 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:border-gray-300 disabled:hover:text-gray-600 transition-all"
              title="Trang sau"
            >
              <ChevronRight className="w-4 h-4" />
            </motion.button>

            {/* Last Page */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onPageChange(totalPages)}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-orange-50 hover:border-orange-300 hover:text-orange-600 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:border-gray-300 disabled:hover:text-gray-600 transition-all"
              title="Trang cuối"
            >
              <ChevronsRight className="w-4 h-4" />
            </motion.button>
          </div>

          {/* Jump to Page */}
          {showJumpToPage && (
            <AnimatePresence>
              {showJumpInput && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex items-center space-x-2"
                >
                  <span className="text-sm text-gray-600">Đến trang:</span>
                  <input
                    type="number"
                    min="1"
                    max={totalPages}
                    value={jumpToPage}
                    onChange={(e) => setJumpToPage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleJumpToPage()}
                    className="w-16 px-2 py-1 border border-gray-300 rounded text-center text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                    placeholder="1"
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleJumpToPage}
                    className="px-3 py-1 bg-orange-500 text-white rounded text-sm hover:bg-orange-600 transition-colors"
                  >
                    Đi
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          )}
          </div>
        )}
    </div>
  )
}

// Compact Pagination for mobile
const CompactPagination = ({
  currentPage,
  totalPages,
  onPageChange,
}: {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}) => {
  return (
    <div className="flex items-center justify-center space-x-2 py-4">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-600 hover:bg-orange-50 hover:border-orange-300 hover:text-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
      >
        <ChevronLeft className="w-4 h-4" />
        <span className="text-sm font-medium">Trước</span>
      </motion.button>

      <div className="flex items-center space-x-2 px-4 py-2 bg-orange-50 border border-orange-200 rounded-lg">
        <span className="text-sm font-medium text-orange-600">
          {currentPage} / {totalPages}
        </span>
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-600 hover:bg-orange-50 hover:border-orange-300 hover:text-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
      >
        <span className="text-sm font-medium">Sau</span>
        <ChevronRight className="w-4 h-4" />
      </motion.button>
    </div>
  )
}

export { Pagination, CompactPagination }
export default Pagination
