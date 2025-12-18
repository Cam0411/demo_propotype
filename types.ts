
export interface Store {
    name: string;
    address: string;
    distance: number;
}

export interface Product {
    id: number;
    name: string;
    brand: string;
    category: string;
    originalPrice: number;
    salePrice: number;
    discountPercent: number;
    store: Store;
    stock: number;
    rating: number;
    reviewCount: number;
    image: string; // Emoji or URL
    images?: string[];
    expiryDate: string;
    isHotDeal?: boolean;
    isFastSelling?: boolean;
    description?: string;
}

export interface CartItem {
    productId: number;
    quantity: number;
}

export interface Order {
    id: string;
    items: CartItem[];
    storeOrders: { storeName: string; items: CartItem[], qrCode: string }[];
    totalAmount: number;
    totalSavings: number;
    deliveryFee: number;
    status: 'ordered' | 'preparing' | 'ready' | 'completed' | 'cancelled';
    customerPhone: string;
    pickupTime: {
        date: string;
        slot: string;
    };
    createdAt: string;
}

export interface Category {
    id: string;
    name: string;
    icon: string;
}

export type Page = 'home' | 'productDetail' | 'cart' | 'checkout' | 'orderSuccess' | 'orderTracking' | 'orders' | 'search';

