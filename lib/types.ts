export type Category = 'tops' | 'bottoms' | 'outerwear' | 'accessories'
export type DropStatus = 'new' | 'archive'

export interface Product {
  id: string
  slug: string
  name: string
  product_number: string
  category: Category
  drop_name: string | null
  drop_status: DropStatus
  price_ars: number
  description: string | null
  materials: string | null
  sizes: string[]
  is_featured: boolean
  is_sold_out: boolean
  created_at: string
}

export interface ProductImage {
  id: string
  product_id: string
  url: string
  alt: string | null
  display_order: number
  is_primary: boolean
}

export interface ProductWithImages extends Product {
  product_images: ProductImage[]
}
