export interface Wine {
  id: string
  name: string
  type: 'red' | 'white' | 'rose' | 'sparkling'
  year: number
  region: string
  price: number
  description: string
  tasting: {
    taste: string
    body: string
    aroma: string
    finish: string
    special: string
  }
  images: string[]
  featured?: boolean
}

export interface WineCollection {
  id: string
  name: string
  wines: Wine[]
}