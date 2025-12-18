
import React from 'react';
import { useAppContext } from '../context/AppContext';
import { ChevronLeft, Phone, XCircle } from 'lucide-react';

const OrderTrackingPage: React.FC = () => {
    const { navigateTo, pagePayload, getOrderByID } = useAppContext();
    const order = getOrderByID(pagePayload.orderId);
    
    if (!order) {
        return (
            <div className="p-4">
                 <header className="p-4 flex items-center shadow-sm -mx-4 -mt-4 mb-4 bg-white">
                    <button onClick={() => navigateTo('orders')}><ChevronLeft size={24} /></button>
                    <h1 className="text-xl font-bold text-center flex-grow">Theo dõi đơn hàng</h1>
                </header>
                <p>Không tìm thấy đơn hàng.</p>
            </div>
        );
    }
    
    const statuses = [
        { key: 'ordered', label: 'Đã đặt hàng', icon: '📦' },
        { key: 'preparing', label: 'Đang chuẩn bị', icon: '⏳' },
        { key: 'ready', label: 'Sẵn sàng lấy hàng', icon: '✅' },
        { key: 'completed', label: 'Đã hoàn thành', icon: '🎉' },
    ];
    
    const currentStatusIndex = statuses.findIndex(s => s.key === order.status);

    const getStatusTime = (statusKey: string) => {
        if (statusKey === 'ordered') return new Date(order.createdAt).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) + ' - ' + new Date(order.createdAt).toLocaleDateString('vi-VN');
        if (statusKey === 'preparing') return `Dự kiến: ${new Date(new Date(order.createdAt).getTime() + 10000).toLocaleTimeString('vi-VN')}`;
        if (statusKey === 'ready') return `${order.pickupTime.slot} - ${order.pickupTime.date}`;
        return '';
    };

    return (
        <div>
            <header className="sticky top-0 bg-[var(--white)] z-10 p-4 flex items-center shadow-sm">
                <button onClick={() => navigateTo('orders')}><ChevronLeft size={24} /></button>
                <h1 className="text-xl font-bold text-center flex-grow">Đơn hàng #{order.id.slice(-6)}</h1>
            </header>

            <div className="p-4">
                <div className="bg-white p-6 rounded-xl shadow-md">
                    <div className="relative pl-8">
                        {statuses.map((status, index) => (
                            <div key={status.key} className={`relative pb-8 ${index === statuses.length - 1 ? 'pb-0' : ''}`}>
                                {index < statuses.length - 1 && <div className={`absolute top-4 left-4 -ml-px mt-0.5 h-full w-0.5 ${index < currentStatusIndex ? 'bg-[var(--primary)]' : 'bg-gray-200'}`}></div>}
                                <div className="flex items-center">
                                    <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center ${index <= currentStatusIndex ? 'bg-[var(--primary)] text-white' : 'bg-gray-200 text-gray-500'}`}>
                                       {status.icon}
                                    </div>
                                    <div className="ml-4">
                                        <p className={`font-bold ${index <= currentStatusIndex ? 'text-[var(--dark)]' : 'text-gray-500'}`}>{status.label}</p>
                                        <p className="text-xs text-gray-500">{getStatusTime(status.key)}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                 <div className="mt-4 bg-white p-4 rounded-xl shadow-md">
                     <h3 className="font-bold mb-2">Chi tiết sản phẩm</h3>
                     {order.items.map(item => {
                         const product = useAppContext().findProductById(item.productId);
                         return product ? (
                            <div key={item.productId} className="flex justify-between text-sm py-1">
                                <span className="text-gray-600">{product.name} x{item.quantity}</span>
                                <span className="font-medium">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.salePrice * item.quantity)}</span>
                            </div>
                         ) : null
                     })}
                 </div>
            </div>

             <div className="p-4 flex gap-4">
                <button className="flex-1 flex items-center justify-center gap-2 py-3 border-2 border-gray-300 rounded-xl font-bold text-gray-700">
                    <Phone size={20} /> Gọi cửa hàng
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 py-3 border-2 border-gray-300 rounded-xl font-bold text-gray-700">
                    <XCircle size={20} /> Hủy đơn
                </button>
            </div>
        </div>
    );
};

export default OrderTrackingPage;
