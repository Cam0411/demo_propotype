
import React from 'react';
import { Product } from '../types';
import { useAppContext } from '../context/AppContext';
import { ShoppingCart, Star, Zap, Flame } from 'lucide-react';
import Rating from './Rating';

interface ProductCardProps {
    product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const { navigateTo, addToCart } = useAppContext();

    const handleCardClick = () => {
        navigateTo('productDetail', { productId: product.id });
    };

    const handleAddToCart = (e: React.MouseEvent) => {
        e.stopPropagation();
        addToCart(product.id, 1);
    };
    
    const formatCurrency = (amount: number) => {
      return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
    }

    return (
        <div className="product-card cursor-pointer flex flex-col" onClick={handleCardClick}>
            <div className="relative">
                <div className="w-full h-32 sm:h-40 bg-[var(--light)] flex items-center justify-center text-6xl">
                    {product.image}
                </div>
                <div className={`absolute top-2 right-2 bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg ${product.isHotDeal ? 'hot-deal-badge' : ''}`}>
                    -{product.discountPercent}%
                </div>
                <div className="absolute top-2 left-2 flex flex-col gap-1.5">
                    {product.isHotDeal && (
                        <span className="bg-[var(--danger)] text-white text-xs p-1 rounded-full flex items-center justify-center shadow-md">
                           <Zap size={14} />
                        </span>
                    )}
                    {product.isFastSelling && (
                         <span className="bg-[var(--warning)] text-white text-xs p-1 rounded-full flex items-center justify-center shadow-md">
                            <Flame size={14} />
                        </span>
                    )}
                </div>
            </div>
            <div className="p-3 flex flex-col flex-grow">
                <p className="text-xs text-gray-500 mb-1">{product.store.name}</p>
                <h3 className="text-sm font-bold text-[var(--dark)] flex-grow mb-2 leading-tight">{product.name}</h3>
                <div className="flex items-center gap-1 mb-2">
                    <Rating rating={product.rating} />
                    <span className="text-xs text-gray-400">({product.reviewCount})</span>
                </div>
                <div className="mt-auto">
                    <div className="flex items-baseline gap-2 mb-2">
                        <p className="text-lg font-price text-[var(--primary)]">{formatCurrency(product.salePrice)}</p>
                        <p className="text-xs text-gray-400 line-through">{formatCurrency(product.originalPrice)}</p>
                    </div>
                     <button onClick={handleAddToCart} className="w-full bg-[var(--primary)] bg-opacity-10 text-[var(--primary)] hover:bg-opacity-20 transition-colors duration-300 font-bold py-2 px-4 rounded-lg text-sm flex items-center justify-center gap-2">
                        <ShoppingCart size={16} />
                        Thêm
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
