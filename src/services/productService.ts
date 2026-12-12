const API_BASE_URL = "https://narnid.com/api";

export interface ProductVariation {
  id: number;
  product_id: number;
  size: string | null;
  color: string | null;
  stock: number;
}

export interface Product {
  id: number;
  title: string;
  price: string;
  old_price: string;
  image_url: string | null;
  excerpt: string | null;
  variations: ProductVariation[];
}

interface ProductsResponse {
  success: boolean;
  data: {
    data: Product[];
    current_page: number;
    last_page: number;
    total: number;
  };
}

export async function getProducts(): Promise<Product[]> {
  const response = await fetch(`${API_BASE_URL}/products`);

  if (!response.ok) {
    throw new Error(`خطا در دریافت محصولات: ${response.status}`);
  }

  const result: ProductsResponse = await response.json();

  if (!result.success) {
    throw new Error("دریافت محصولات با خطا مواجه شد.");
  }

  return result.data.data;
}
