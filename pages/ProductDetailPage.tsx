
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { ChevronLeft, ShoppingCart, Star, MapPin, Clock, Box, Minus, Plus, Zap } from 'lucide-react';
import Rating from '../components/Rating';

const ProductDetailPage: React.FC = () => {
    const { pagePayload, findProductById, navigateTo, addToCart } = useAppContext();
    const [quantity, setQuantity] = useState(1);
    const product = findProductById(pagePayload.productId);

    if (!product) {
        return (
            <div className="p-4">
                <button onClick={() => navigateTo('home')} className="flex items-center gap-2 mb-4 text-[var(--primary)] font-bold">
                    <ChevronLeft size={20} /> Quay lại
                </button>
                <p>Sản phẩm không tồn tại.</p>
            </div>
        );
    }
    
    const formatCurrency = (amount: number) => {
      return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
    }
    
    const savings = product.originalPrice - product.salePrice;
    
    const handleAddToCart = () => {
        addToCart(product.id, quantity);
        // Maybe show a toast notification here
        navigateTo('cart');
    };
    
    const handleBuyNow = () => {
        addToCart(product.id, quantity);
        navigateTo('checkout');
    };

    const stockStatus = () => {
        if (product.stock < 10) {
            return <p className="text-sm text-[var(--warning)] font-bold">⚠️ Chỉ còn {product.stock} sản phẩm - Đặt ngay!</p>;
        }
        return <p className="text-sm text-[var(--success)] font-bold">✅ Còn hàng</p>;
    };

    return (
        <div className="animate-fadeIn">
            <div className="relative">
                <div className="w-full h-64 bg-gray-100 flex items-center justify-center text-8xl">
                   {product.image}
                </div>
                <button onClick={() => navigateTo('home')} className="absolute top-4 left-4 bg-white/70 backdrop-blur-sm rounded-full p-2">
                    <ChevronLeft size={24} className="text-[var(--dark)]" />
                </button>
            </div>
            
            <div className="p-4">
                <div className="bg-white p-4 rounded-xl shadow-md -mt-12 relative z-10">
                    <h1 className="text-2xl font-bold font-heading mb-2">{product.name}</h1>
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                        <Rating rating={product.rating}/>
                        <span>{product.rating}</span>
                        <span>({product.reviewCount} đánh giá)</span>
                    </div>
                    
                    <div className="flex items-baseline gap-2 mb-2">
                        <p className="text-3xl font-price text-[var(--primary)]">{formatCurrency(product.salePrice)}</p>
                        <p className="text-lg text-gray-400 line-through">{formatCurrency(product.originalPrice)}</p>
                    </div>
                    
                    <div className="bg-orange-100 text-orange-800 text-sm font-bold px-3 py-1.5 rounded-lg inline-block">
                        🎉 Tiết kiệm: {formatCurrency(savings)} ({product.discountPercent}%)
                    </div>
                </div>

                <div className="my-4 bg-white p-4 rounded-xl shadow-md">
                    <div className="flex items-start gap-3 mb-3">
                        <MapPin size={20} className="text-[var(--primary)] mt-1"/>
                        <div>
                            <p className="font-bold">{product.store.name}</p>
                            <p className="text-sm text-gray-600">{product.store.address}</p>
                             <p className="text-sm text-gray-500">🚶 {product.store.distance}km - Khoảng {Math.round(product.store.distance * 12)} phút đi bộ</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 mb-3">
                        <Clock size={20} className="text-[var(--primary)]"/>
                        <p className="text-sm">Hết hạn: {product.expiryDate}</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Box size={20} className="text-[var(--primary)]"/>
                        {stockStatus()}
                    </div>
                </div>

                <div className="my-4 bg-white p-4 rounded-xl shadow-md">
                    <p className="font-bold mb-2">Mô tả sản phẩm</p>
                    <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>
                </div>

            </div>

            <div className="sticky bottom-0 left-0 right-0 bg-white p-4 shadow-[0_-2px_10px_rgba(0,0,0,0.1)] flex items-center gap-4">
                <div className="flex items-center border border-gray-300 rounded-lg">
                    <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="p-3 text-gray-600"><Minus size={16}/></button>
                    <span className="px-4 font-bold text-lg">{quantity}</span>
                    <button onClick={() => setQuantity(q => Math.min(product.stock, q + 1))} className="p-3 text-gray-600"><Plus size={16}/></button>
                </div>
                <button onClick={handleAddToCart} className="flex-1 border-2 border-[var(--primary)] text-[var(--primary)] font-bold py-3 rounded-xl flex items-center justify-center gap-2">
                    <ShoppingCart size={20}/>
                </button>
                <button onClick={handleBuyNow} className="flex-[3] bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2">
                    <Zap size={20}/>
                    Mua ngay
                </button>
            </div>
        </div>
    );
};

export default ProductDetailPage;
