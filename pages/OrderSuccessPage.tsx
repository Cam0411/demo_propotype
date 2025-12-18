
import React, { useEffect, useState } from 'react';
import { useAppContext } from '../context/AppContext';

const OrderSuccessPage: React.FC = () => {
    const { navigateTo, pagePayload, getOrderByID } = useAppContext();
    const [showConfetti, setShowConfetti] = useState(false);
    const order = getOrderByID(pagePayload.orderId);

    useEffect(() => {
        const timer = setTimeout(() => setShowConfetti(true), 100);
        return () => clearTimeout(timer);
    }, []);

    if (!order) {
        return (
            <div className="p-4 text-center">
                <p>Không tìm thấy đơn hàng.</p>
                <button onClick={() => navigateTo('home')} className="mt-4 text-[var(--primary)] font-bold">Về trang chủ</button>
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen text-center p-4 bg-gray-50 relative overflow-hidden">
            {showConfetti && Array.from({ length: 50 }).map((_, i) => (
                <div key={i} className="confetti" style={{
                    left: `${Math.random() * 100}%`,
                    animationDuration: `${Math.random() * 3 + 2}s`,
                    animationDelay: `${Math.random() * 2}s`,
                    backgroundColor: `hsl(${Math.random() * 360}, 70%, 50%)`
                }}></div>
            ))}
            <style>{`
                @keyframes confetti-fall {
                    0% { transform: translateY(-10vh) rotate(0deg); opacity: 1; }
                    100% { transform: translateY(110vh) rotate(720deg); opacity: 0; }
                }
                .confetti {
                    position: absolute;
                    top: 0;
                    width: 10px;
                    height: 20px;
                    opacity: 0;
                    animation: confetti-fall linear infinite;
                }
            `}</style>

            <div className="bg-green-100 text-green-700 rounded-full w-24 h-24 flex items-center justify-center mb-6">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
            </div>
            
            <h1 className="text-2xl font-bold font-heading mb-2">Đặt hàng thành công!</h1>
            <p className="text-gray-600 mb-6">Cảm ơn bạn đã mua sắm tại DealDay. Vui lòng đưa mã QR cho nhân viên tại cửa hàng.</p>
            
            <div className="space-y-4 w-full max-w-sm">
                {order.storeOrders.map(storeOrder => (
                     <div key={storeOrder.storeName} className="bg-white p-6 rounded-xl shadow-lg">
                        <p className="font-bold text-lg">{storeOrder.storeName}</p>
                        <div className="w-48 h-48 bg-gray-200 mx-auto my-4 flex items-center justify-center font-mono text-gray-500">
                           {storeOrder.qrCode}
                        </div>
                        <p className="text-sm text-gray-500">Mã đơn hàng: <span className="font-bold text-gray-800">{order.id}</span></p>
                    </div>
                ))}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 w-full max-w-sm">
                <button onClick={() => navigateTo('orderTracking', { orderId: order.id })} className="w-full border-2 border-[var(--primary)] text-[var(--primary)] font-bold py-3 rounded-xl">
                    Theo dõi đơn hàng
                </button>
                 <button onClick={() => navigateTo('home')} className="w-full bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] text-white font-bold py-3 rounded-xl">
                    Tiếp tục mua sắm
                </button>
            </div>
        </div>
    );
};

export default OrderSuccessPage;
