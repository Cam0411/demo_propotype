
import React from 'react';
import { ShoppingCart, Search, Bell } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

interface HeaderProps {
    title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
    const { navigateTo, getCartTotal } = useAppContext();
    const { itemCount } = getCartTotal();

    return (
        <header className="sticky top-0 bg-[var(--white)] shadow-sm z-10 p-4">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-heading text-[var(--primary)]">{title}</h1>
                <div className="flex items-center gap-4">
                     <button className="relative text-gray-500">
                        <Bell size={24} />
                    </button>
                    <button onClick={() => navigateTo('cart')} className="relative text-gray-500">
                        <ShoppingCart size={24} />
                        {itemCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-[var(--danger)] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                                {itemCount}
                            </span>
                        )}
                    </button>
                </div>
            </div>
            <div className="mt-4">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Tìm kiếm sản phẩm..."
                        className="w-full bg-[var(--light)] border border-gray-200 rounded-lg py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                    />
                </div>
            </div>
        </header>
    );
};

export default Header;
