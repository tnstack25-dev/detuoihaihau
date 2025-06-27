'use client'
import { IProduct } from '@/types/product'
import CardProduct from '../product/card.product'

interface IProps {
  relatedProducts: IProduct[]
}

const RelatedProducts = (props: IProps) => {
  const { relatedProducts } = props
  return (
    <div>
      {
        relatedProducts && relatedProducts.length > 0 && (
          <>
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Sản phẩm liên quan</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <CardProduct
                  key={relatedProduct.id}
                  product={relatedProduct}
                />
              ))}
            </div>
          </>
        )
      }
    </div>
  )
}

export default RelatedProducts