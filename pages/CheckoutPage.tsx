
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { ChevronLeft, Calendar, Clock, Phone, MapPin, CreditCard, Check, CheckCircle } from 'lucide-react';

const CheckoutPage: React.FC = () => {
    const { navigateTo, placeOrder, getCartTotal, cart, findProductById } = useAppContext();
    const { total } = getCartTotal();

    const [step, setStep] = useState(1);
    const [selectedDate, setSelectedDate] = useState('Hôm nay');
    const [selectedSlot, setSelectedSlot] = useState('09:00 - 11:00');
    
    const dates = ['Hôm nay', 'Ngày mai', 'Ngày kia'];
    const timeSlots = ['09:00 - 11:00', '14:00 - 16:00', '18:00 - 20:00'];

    const handleConfirm = () => {
        const order = placeOrder({ date: selectedDate, slot: selectedSlot });
        if (order) {
            navigateTo('orderSuccess', { orderId: order.id });
        }
    };
    
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
    }
    
    const cartByStore = cart.reduce((acc, item) => {
        const product = findProductById(item.productId);
        if (product) {
            const storeName = product.store.name;
            if (!acc[storeName]) acc[storeName] = [];
            acc[storeName].push(product);
        }
        return acc;
    }, {} as { [key: string]: any[] });

    return (
        <div>
            <header className="sticky top-0 bg-[var(--white)] z-10 p-4 flex items-center shadow-sm">
                <button onClick={() => step === 1 ? navigateTo('cart') : setStep(step - 1)}><ChevronLeft size={24} /></button>
                <h1 className="text-xl font-bold text-center flex-grow">
                    {step === 1 ? 'Chọn thời gian nhận hàng' : 'Xác nhận đơn hàng'}
                </h1>
            </header>

            <div className="p-4">
                {step === 1 && (
                    <div className="animate-fadeIn">
                        <div className="bg-white p-4 rounded-xl shadow-md">
                            <h2 className="font-bold text-lg mb-4 flex items-center gap-2"><Calendar size={20} className="text-[var(--primary)]"/> Chọn ngày nhận hàng</h2>
                            <div className="flex gap-2">
                                {dates.map(date => (
                                    <button key={date} onClick={() => setSelectedDate(date)} className={`flex-1 p-3 rounded-lg border-2 transition-all ${selectedDate === date ? 'bg-[var(--primary)] text-white border-[var(--primary)]' : 'bg-gray-100 border-gray-100'}`}>
                                        {date}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="bg-white p-4 rounded-xl shadow-md mt-4">
                            <h2 className="font-bold text-lg mb-4 flex items-center gap-2"><Clock size={20} className="text-[var(--primary)]"/> Chọn khung giờ</h2>
                            <div className="grid grid-cols-1 gap-3">
                                {timeSlots.map(slot => (
                                    <button key={slot} onClick={() => setSelectedSlot(slot)} className={`w-full p-4 rounded-lg border-2 text-left flex justify-between items-center transition-all ${selectedSlot === slot ? 'bg-orange-100 text-[var(--primary)] border-[var(--primary)]' : 'bg-gray-100 border-gray-100'}`}>
                                        <span>{slot}</span>
                                        {selectedSlot === slot && <Check size={20} />}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <button onClick={() => setStep(2)} className="btn-primary w-full mt-8 py-4 text-lg">
                            Xác nhận
                        </button>
                    </div>
                )}
                
                {step === 2 && (
                     <div className="animate-fadeIn">
                         <div className="bg-white p-4 rounded-xl shadow-md">
                             <h2 className="font-bold text-lg mb-4">Thông tin nhận hàng</h2>
                            <div className="space-y-3 text-gray-700">
                                <p className="flex items-center gap-3"><Phone size={18} className="text-[var(--primary)]"/> Số điện thoại: <strong>0901234567</strong></p>
                                <p className="flex items-start gap-3"><MapPin size={18} className="text-[var(--primary)] mt-1"/> Nhận tại: 
                                    <strong className="flex flex-col">{Object.keys(cartByStore).map(name => <span key={name}>{name}</span>)}</strong>
                                </p>
                                <p className="flex items-center gap-3"><Clock size={18} className="text-[var(--primary)]"/> Thời gian: <strong>{selectedDate}, {selectedSlot}</strong></p>
                                <p className="flex items-center gap-3"><CreditCard size={18} className="text-[var(--primary)]"/> Thanh toán: <strong>Tiền mặt khi nhận hàng</strong></p>
                            </div>
                         </div>

                        <div className="bg-white p-4 rounded-xl shadow-md mt-4">
                             <h2 className="font-bold text-lg mb-4">Chi tiết đơn hàng</h2>
                             {cart.map(item => {
                                 const product = findProductById(item.productId);
                                 return product ? (
                                    <div key={product.id} className="flex justify-between items-center py-2 border-b last:border-0">
                                        <p>{product.name} <span className="text-gray-500">x{item.quantity}</span></p>
                                        <p className="font-bold">{formatCurrency(product.salePrice * item.quantity)}</p>
                                    </div>
                                 ) : null
                             })}
                             <div className="flex justify-between items-center pt-3 font-bold text-lg">
                                 <p>Tổng cộng</p>
                                 <p className="text-[var(--primary)] font-price">{formatCurrency(total)}</p>
                             </div>
                        </div>

                         <button onClick={handleConfirm} className="btn-primary w-full mt-8 py-4 text-lg flex items-center justify-center gap-2">
                            <CheckCircle size={24}/> Đặt hàng ngay
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CheckoutPage;
