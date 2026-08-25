export interface ProductSpecification {
  sleeveLength?: string;
  collar?: string;
  pattern?: string;
  fit?: string;
  pockets?: string;
  occasion?: string;
  fabric?: string;
  lining?: string;
  closure?: string;
  // Accessories & Bags Specifications
  material?: string;
  lensMaterial?: string;
  frameShape?: string;
  uvProtection?: string;
  dimensions?: string;
  warranty?: string;
  strapMaterial?: string;
  buckleType?: string;
  bagStyle?: string;
  compartments?: string;
  laptopFit?: string;
  hardware?: string;
  beltWidth?: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  gender: 'Women' | 'Men' | 'Kids' | 'Unisex';
  price: number;
  originalPrice: number;
  discountPercent: number;
  rating: number;
  reviewsCount: number;
  image: string;
  images: string[];
  colors: { name: string; hex: string; image?: string }[];
  sizes: string[];
  isTrending?: boolean;
  isDeal?: boolean;
  isNew?: boolean;
  description: string;
  specifications: ProductSpecification;
  dealTag?: string; // e.g. "Under ₹799", "Best of Styles"
  stock?: number;
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  itemCount: number;
  slug: string;
  featured?: boolean;
  colSpan?: string;
  gender?: string;
}

export interface Order {
  id: string;
  _id?: string;
  orderId?: string;
  date: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  items: CartItem[];
  totalAmount: number;
  discountAmount: number;
  shippingFee: number;
  status: 'Pending' | 'Confirmed' | 'Shipped' | 'Delivered' | 'Cancelled';
  paymentMethod: 'COD' | 'UPI' | 'Card';
  shippingAddress: {
    fullName?: string;
    street: string;
    city: string;
    state: string;
    pincode: string;
    phone?: string;
  };
}

export interface FilterState {
  searchQuery: string;
  categories: string[];
  genders: string[];
  brands: string[];
  sizes: string[];
  colors: string[];
  priceRange: [number, number];
  minDiscount: number;
  sortBy: 'recommended' | 'price-low' | 'price-high' | 'newest' | 'discount';
}

export interface User {
  id: string;
  _id?: string;
  name: string;
  email: string;
  phone?: string;
  role: 'customer' | 'admin';
  addresses?: {
    _id?: string;
    name: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
    isDefault?: boolean;
  }[];
}

export interface Review {
  id: string;
  _id?: string;
  user?: string;
  userName: string;
  userAvatar?: string;
  userLocation?: string;
  product: string;
  productName?: string;
  rating: number;
  comment: string;
  isVerifiedPurchase?: boolean;
  createdAt?: string;
  date?: string;
}
