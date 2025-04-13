'use client'
import { Facebook, Heart, MessageCircle, Share2, Twitter } from "lucide-react"
import { useState } from "react"

const SocialShare = () => {
  const [isLiked, setIsLiked] = useState(false)
    const [likeCount, setLikeCount] = useState(42)

    const toggleLike = () => {
      if (isLiked) {
        setLikeCount((prev) => prev - 1)
      } else {
        setLikeCount((prev) => prev + 1)
      }
      setIsLiked(!isLiked)
    }

  return (
    <div className="mt-12 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <button
          className={`inline-flex items-center px-3 py-1 rounded-full border ${
            isLiked ? "text-red-500 border-red-200" : "border-gray-200"
          } hover:bg-gray-50 transition-colors duration-200`}
          onClick={toggleLike}
        >
          <Heart size={16} className={`mr-2 ${isLiked ? "fill-red-500" : ""}`} />
          {likeCount}
        </button>
        <button className="inline-flex items-center px-3 py-1 rounded-full border border-gray-200 hover:bg-gray-50 transition-colors duration-200">
          <MessageCircle size={16} className="mr-2" />
          24
        </button>
      </div>
      <div className="flex items-center gap-2">
        <button className="p-2 rounded-full border border-gray-200 hover:bg-gray-50 transition-colors duration-200">
          <Facebook size={16} />
        </button>
        <button className="p-2 rounded-full border border-gray-200 hover:bg-gray-50 transition-colors duration-200">
          <Twitter size={16} />
        </button>
        <button className="p-2 rounded-full border border-gray-200 hover:bg-gray-50 transition-colors duration-200">
          <Share2 size={16} />
        </button>
      </div>
    </div>
  )
}

export default SocialShare