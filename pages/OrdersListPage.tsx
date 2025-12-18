
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Order } from '../types';
import { ChevronRight, Package, History, PackageCheck, PackageX } from 'lucide-react';

const OrderCard: React.FC<{ order: Order }> = ({ order }) => {
    const { navigateTo, findProductById } = useAppContext();
    
    const firstProduct = findProductById(order.items[0].productId);

    const getStatusInfo = () => {
        switch(order.status) {
            case 'ordered':
            case 'preparing':
                return { text: 'Đang xử lý', color: 'text-blue-600' };
            case 'ready':
                return { text: 'Sẵn sàng lấy hàng', color: 'text-orange-500' };
            case 'completed':
                return { text: 'Hoàn thành', color: 'text-green-600' };
            case 'cancelled':
                return { text: 'Đã hủy', color: 'text-red-600' };
        }
    };
    
    const statusInfo = getStatusInfo();
    
    return (
        <div onClick={() => navigateTo('orderTracking', { orderId: order.id })} className="bg-white p-4 rounded-xl shadow-md cursor-pointer hover:shadow-lg transition-shadow">
            <div className="flex justify-between items-center border-b pb-3 mb-3">
                <p className="font-bold text-sm">Đơn hàng #{order.id.slice(-6)}</p>
                <p className={`text-sm font-bold ${statusInfo.color}`}>{statusInfo.text}</p>
            </div>
            <div className="flex gap-4">
                <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-3xl">
                    {firstProduct?.image || '📦'}
                </div>
                <div className="flex-grow">
                    <p className="font-bold">{firstProduct?.name}</p>
                    {order.items.length > 1 && <p className="text-sm text-gray-500">và {order.items.length - 1} sản phẩm khác</p>}
                     <p className="text-sm text-gray-500 mt-1">{new Date(order.createdAt).toLocaleDateString('vi-VN')}</p>
                </div>
                <div className="flex flex-col items-end justify-between">
                    <p className="font-price text-lg">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(order.totalAmount)}</p>
                    <ChevronRight className="text-gray-400"/>
                </div>
            </div>
        </div>
    );
};

const OrdersListPage: React.FC = () => {
    const { orders } = useAppContext();
    const [activeTab, setActiveTab] = useState('processing');
    
    const processingOrders = orders.filter(o => o.status === 'ordered' || o.status === 'preparing' || o.status === 'ready');
    const completedOrders = orders.filter(o => o.status === 'completed' || o.status === 'cancelled');

    const tabs = [
        { id: 'processing', label: 'Đang xử lý', icon: <Package size={20}/>, count: processingOrders.length },
        { id: 'completed', label: 'Lịch sử', icon: <History size={20}/>, count: completedOrders.length },
    ];
    
    return (
        <div>
            <header className="sticky top-0 bg-[var(--white)] z-10 p-4 shadow-sm">
                <h1 className="text-xl font-bold text-center">Đơn hàng của tôi</h1>
            </header>

            <div className="sticky top-[72px] bg-white z-9 p-2">
                 <div className="flex bg-gray-100 rounded-xl p-1">
                    {tabs.map(tab => (
                        <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`w-full flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-bold transition-colors ${activeTab === tab.id ? 'bg-white shadow text-[var(--primary)]' : 'text-gray-500'}`}>
                           {tab.icon} {tab.label} ({tab.count})
                        </button>
                    ))}
                </div>
            </div>

            <div className="p-4 space-y-4">
                {activeTab === 'processing' && (
                    processingOrders.length > 0 ? processingOrders.map(order => <OrderCard key={order.id} order={order} />)
                    : <div className="text-center py-16 text-gray-500">
                        <PackageX size={48} className="mx-auto mb-2"/>
                        <p>Không có đơn hàng nào đang xử lý.</p>
                      </div>
                )}
                {activeTab === 'completed' && (
                    completedOrders.length > 0 ? completedOrders.map(order => <OrderCard key={order.id} order={order} />)
                    : <div className="text-center py-16 text-gray-500">
                        <PackageCheck size={48} className="mx-auto mb-2"/>
                        <p>Chưa có đơn hàng nào hoàn thành.</p>
                      </div>
                )}
            </div>
        </div>
    );
};

export default OrdersListPage;
