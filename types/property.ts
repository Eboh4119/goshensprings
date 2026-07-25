export interface Property {
  id: number
  title: string
  location: string
  price: string
  beds: number
  sqft: string | number
  type: 'Villa' | 'Penthouse' | 'Estate' | 'Condo'
  tag: string
  status: 'New Listing' | 'Pending' | 'Sold'
  image: string
}

export type PropertyFormData = Omit<Property, 'id'>
