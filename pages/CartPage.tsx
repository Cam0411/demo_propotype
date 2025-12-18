
import React from 'react';
import { useAppContext } from '../context/AppContext';
import { ChevronLeft, Minus, Plus, Trash2, Tag, Truck, ShoppingCart } from 'lucide-react';

const CartPage: React.FC = () => {
    const { cart, findProductById, updateCartQuantity, removeFromCart, getCartTotal, navigateTo } = useAppContext();

    const { total, savings } = getCartTotal();
    
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
    }
    
    const cartByStore: { [key: string]: { product: any; quantity: number }[] } = cart.reduce((acc, item) => {
        const product = findProductById(item.productId);
        if (product) {
            const storeName = product.store.name;
            if (!acc[storeName]) {
                acc[storeName] = [];
            }
            acc[storeName].push({ product, quantity: item.quantity });
        }
        return acc;
    }, {} as { [key: string]: { product: any; quantity: number }[] });

    if (cart.length === 0) {
        return (
            <div className="flex flex-col h-screen justify-center items-center text-center p-4 bg-gray-50">
                <ShoppingCart size={80} className="text-gray-300 mb-4" />
                <h2 className="text-xl font-bold text-gray-700 mb-2">Giỏ hàng của bạn đang trống</h2>
                <p className="text-gray-500 mb-6">Hãy lấp đầy giỏ hàng với các deal hot nhé!</p>
                <button onClick={() => navigateTo('home')} className="btn-primary py-3 px-6 text-base">
                    Săn Deal ngay
                </button>
            </div>
        );
    }

    return (
        <div className="pb-32">
            <header className="sticky top-0 bg-[var(--white)] z-10 p-4 flex items-center shadow-sm">
                <button onClick={() => navigateTo('home')}><ChevronLeft size={24} /></button>
                <h1 className="text-xl font-bold text-center flex-grow">Giỏ hàng ({cart.length})</h1>
            </header>

            <div className="p-4 space-y-4">
                {Object.entries(cartByStore).map(([storeName, items]) => (
                    <div key={storeName} className="bg-white rounded-xl shadow-md overflow-hidden">
                        <h2 className="p-3 font-bold text-gray-700 border-b">{storeName}</h2>
                        <div className="divide-y">
                            {items.map(({ product, quantity }) => (
                                <div key={product.id} className="flex items-center p-3 gap-3">
                                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-3xl">{product.image}</div>
                                    <div className="flex-grow">
                                        <p className="font-bold text-sm leading-tight">{product.name}</p>
                                        <p className="font-price text-[var(--primary)] text-sm">{formatCurrency(product.salePrice)}</p>
                                    </div>
                                    <div className="flex items-center border border-gray-200 rounded">
                                        <button onClick={() => updateCartQuantity(product.id, quantity - 1)} className="p-1.5"><Minus size={14}/></button>
                                        <span className="px-2 text-sm font-bold">{quantity}</span>
                                        <button onClick={() => updateCartQuantity(product.id, quantity + 1)} className="p-1.5"><Plus size={14}/></button>
                                    </div>
                                     <button onClick={() => removeFromCart(product.id)} className="text-gray-400 hover:text-red-500 p-1.5">
                                        <Trash2 size={18}/>
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
            
            <div className="fixed bottom-16 left-0 right-0 bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.1)] p-4 max-w-4xl mx-auto rounded-t-2xl">
                <div className="flex justify-between items-center text-sm mb-2">
                    <span className="flex items-center gap-2 text-gray-600"><Tag size={16}/> Tổng tiền hàng</span>
                    <span>{formatCurrency(total + savings)}</span>
                </div>
                <div className="flex justify-between items-center text-sm mb-2">
                    <span className="flex items-center gap-2 text-[var(--success)] font-bold"><Tag size={16}/> Tiết kiệm</span>
                    <span className="font-bold text-[var(--success)]">-{formatCurrency(savings)}</span>
                </div>
                <div className="flex justify-between items-center text-sm mb-4">
                    <span className="flex items-center gap-2 text-gray-600"><Truck size={16}/> Phí nhận hàng</span>
                    <span className="font-bold text-green-600">MIỄN PHÍ</span>
                </div>
                <div className="border-t pt-4 flex justify-between items-center">
                    <div>
                        <p className="text-gray-600">Tổng thanh toán</p>
                        <p className="text-2xl font-bold font-price text-[var(--primary)]">{formatCurrency(total)}</p>
                    </div>
                    <button onClick={() => navigateTo('checkout')} className="btn-primary py-3 px-8 text-base rounded-full">
                        Đặt hàng ngay
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
