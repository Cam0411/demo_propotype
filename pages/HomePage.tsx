
import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { heroBanners, mockCategories } from '../data/mockData';
import ProductCard from '../components/ProductCard';
import Header from '../components/Header';
import CountdownTimer from '../components/CountdownTimer';
import { ArrowRight, ChevronLeft, ChevronRight, BarChart, Clock, MapPin } from 'lucide-react';

const HeroBanner: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const { navigateTo, findProductById } = useAppContext();

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % heroBanners.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);
    
    const nextSlide = () => setCurrentIndex((currentIndex + 1) % heroBanners.length);
    const prevSlide = () => setCurrentIndex((currentIndex - 1 + heroBanners.length) % heroBanners.length);

    const activeBanner = heroBanners[currentIndex];
    const product = findProductById(activeBanner.productId);

    return (
        <div className="relative w-full h-48 md:h-64 rounded-xl overflow-hidden group">
            {heroBanners.map((banner, index) => (
                <div
                    key={banner.productId}
                    className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}
                    onClick={() => navigateTo('productDetail', { productId: banner.productId })}
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-amber-400"></div>
                    <div className="absolute inset-0 flex items-center justify-between px-6 text-white">
                        <div className="w-1/2">
                            <h2 className="text-xl md:text-3xl font-bold font-heading">{banner.title}</h2>
                            <p className="text-sm md:text-lg">{banner.subtitle}</p>
                            <button className="mt-4 bg-white text-[var(--primary)] font-bold py-2 px-4 rounded-full text-sm">
                                Mua ngay
                            </button>
                        </div>
                        <div className="text-7xl md:text-8xl transform scale-125 -rotate-12">
                            {banner.image}
                        </div>
                    </div>
                </div>
            ))}
             <button onClick={prevSlide} className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 p-2 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <ChevronLeft size={24} />
            </button>
            <button onClick={nextSlide} className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 p-2 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <ChevronRight size={24} />
            </button>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {heroBanners.map((_, index) => (
                    <div key={index} className={`w-2 h-2 rounded-full transition-all ${currentIndex === index ? 'bg-white w-4' : 'bg-white/50'}`} />
                ))}
            </div>
        </div>
    );
};

const QuickStatsBar: React.FC = () => (
    <div className="grid grid-cols-3 gap-2 text-center text-sm my-4">
        <div className="bg-orange-100 text-orange-700 p-2 rounded-lg flex flex-col items-center gap-1">
            <BarChart size={20}/>
            <span className="font-bold">1.2M VNĐ</span>
            <span className="text-xs">Đã tiết kiệm</span>
        </div>
         <div className="bg-red-100 text-red-700 p-2 rounded-lg flex flex-col items-center gap-1">
            <Clock size={20}/>
            <span className="font-bold">12 deals</span>
            <span className="text-xs">Sắp hết hạn</span>
        </div>
        <div className="bg-blue-100 text-blue-700 p-2 rounded-lg flex flex-col items-center gap-1">
            <MapPin size={20}/>
            <span className="font-bold">8 cửa hàng</span>
            <span className="text-xs">Gần bạn</span>
        </div>
    </div>
);

const CategoriesGrid: React.FC = () => (
     <div className="my-6">
        <h3 className="text-xl font-bold mb-4">Danh mục</h3>
        <div className="grid grid-cols-4 md:grid-cols-6 gap-4">
            {mockCategories.map(category => (
                <div key={category.id} className="flex flex-col items-center gap-2 text-center cursor-pointer">
                    <div className="w-16 h-16 bg-[var(--light)] rounded-2xl flex items-center justify-center text-3xl">{category.icon}</div>
                    <p className="text-xs font-medium">{category.name}</p>
                </div>
            ))}
        </div>
    </div>
);


const FlashDealsSection: React.FC = () => {
    const { products } = useAppContext();
    const flashDeals = products.filter(p => p.isHotDeal).slice(0, 4);
    const flashDealEndDate = new Date();
    flashDealEndDate.setHours(flashDealEndDate.getHours() + 3);

    return (
        <div className="my-6 p-4 bg-gradient-to-r from-red-50 to-orange-50 rounded-xl">
             <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-[var(--danger)]">⚡ Flash Deals</h3>
                 <CountdownTimer targetDate={flashDealEndDate} />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {flashDeals.map(product => <ProductCard key={product.id} product={product} />)}
            </div>
        </div>
    );
};

const HomePage: React.FC = () => {
    const { products } = useAppContext();
    
    return (
        <div>
            <Header title="DealDay" />
            <div className="p-4">
                <HeroBanner />
                <QuickStatsBar />
                <CategoriesGrid />
                <FlashDealsSection />

                <div className="my-6">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold">Tất cả Deals</h3>
                        <a href="#" className="text-sm font-bold text-[var(--primary)] flex items-center gap-1">Xem tất cả <ArrowRight size={16} /></a>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                        {products.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomePage;
