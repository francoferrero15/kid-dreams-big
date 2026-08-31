export type Category = 'designed' | 'treated' | 'paintings' | 'jewelry' | 'objects'
export type PieceStatus = 'available' | 'sold'

export interface Piece {
  id: string
  slug: string
  name: string
  piece_number: string
  category: Category
  year: string | null
  medium: string | null
  description: string | null
  status: PieceStatus
  is_featured: boolean
  created_at: string
}

export interface PieceImage {
  id: string
  piece_id: string
  url: string
  alt: string | null
  display_order: number
  is_primary: boolean
}

export interface PieceWithImages extends Piece {
  piece_images: PieceImage[]
}
