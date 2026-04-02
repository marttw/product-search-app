//TODO: Actualizar el contenido del archivo dependiendo de la api que use

export interface ProductApiResponse {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand?: string;
  thumbnail: string;
  images: string[];
}

export interface SearchProductsApiResponse {
  products: ProductApiResponse[];
  total: number;
  skip: number;
  limit: number;
}
