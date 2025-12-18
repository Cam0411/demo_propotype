
import React from 'react';
import { Home, Search, Ticket, User } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Page } from '../types';

const NavItem: React.FC<{ icon: React.ReactNode; label: string; pageName: Page; }> = ({ icon, label, pageName }) => {
    const { page, navigateTo } = useAppContext();
    const isActive = page === pageName;
    return (
        <button
            onClick={() => navigateTo(pageName)}
            className={`flex flex-col items-center justify-center gap-1 w-full transition-colors duration-200 ${isActive ? 'text-[var(--primary)]' : 'text-gray-400'}`}
        >
            {icon}
            <span className="text-xs font-medium">{label}</span>
        </button>
    );
};

const BottomNav: React.FC = () => {
    return (
        <nav className="fixed bottom-0 left-0 right-0 h-16 bg-[var(--white)] shadow-[0_-2px_10px_rgba(0,0,0,0.05)] flex items-center justify-around z-50 max-w-4xl mx-auto">
            <NavItem icon={<Home size={24} />} label="Trang chủ" pageName="home" />
            <NavItem icon={<Search size={24} />} label="Tìm kiếm" pageName="search" />
            <NavItem icon={<Ticket size={24} />} label="Đơn hàng" pageName="orders" />
            <NavItem icon={<User size={24} />} label="Tài khoản" pageName="home" />
        </nav>
    );
};

export default BottomNav;
