
import React, { createContext, useState, useContext, ReactNode, useMemo } from 'react';
import { Page, Product, CartItem, Order } from '../types';
import { mockProducts } from '../data/mockData';

interface AppContextType {
    page: Page;
    pagePayload: any;
    cart: CartItem[];
    orders: Order[];
    products: Product[];
    navigateTo: (page: Page, payload?: any) => void;
    findProductById: (id: number) => Product | undefined;
    addToCart: (productId: number, quantity: number) => void;
    updateCartQuantity: (productId: number, quantity: number) => void;
    removeFromCart: (productId: number) => void;
    clearCart: () => void;
    placeOrder: (pickupTime: { date: string, slot: string }) => Order | null;
    getCartTotal: () => { total: number, savings: number, itemCount: number };
    getOrderByID: (id: string) => Order | undefined;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [page, setPage] = useState<Page>('home');
    const [pagePayload, setPagePayload] = useState<any>(null);
    const [cart, setCart] = useState<CartItem[]>([]);
    const [orders, setOrders] = useState<Order[]>([]);
    const [products] = useState<Product[]>(mockProducts);

    const navigateTo = (page: Page, payload: any = null) => {
        setPage(page);
        setPagePayload(payload);
        window.scrollTo(0, 0);
    };

    const findProductById = (id: number): Product | undefined => {
        return products.find(p => p.id === id);
    };

    const addToCart = (productId: number, quantity: number) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.productId === productId);
            if (existingItem) {
                return prevCart.map(item =>
                    item.productId === productId
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            }
            return [...prevCart, { productId, quantity }];
        });
    };

    const updateCartQuantity = (productId: number, quantity: number) => {
        if (quantity <= 0) {
            removeFromCart(productId);
            return;
        }
        setCart(prevCart =>
            prevCart.map(item =>
                item.productId === productId ? { ...item, quantity } : item
            )
        );
    };
    
    const removeFromCart = (productId: number) => {
        setCart(prevCart => prevCart.filter(item => item.productId !== productId));
    };

    const clearCart = () => {
        setCart([]);
    };

    const getCartTotal = useMemo(() => () => {
        let total = 0;
        let savings = 0;
        let itemCount = 0;
        cart.forEach(item => {
            const product = findProductById(item.productId);
            if (product) {
                total += product.salePrice * item.quantity;
                savings += (product.originalPrice - product.salePrice) * item.quantity;
                itemCount += item.quantity;
            }
        });
        return { total, savings, itemCount };
    }, [cart, products]);

    const placeOrder = (pickupTime: { date: string, slot: string }): Order | null => {
        if (cart.length === 0) return null;

        const { total, savings } = getCartTotal();
        const newOrderId = `DH${Date.now()}`;
        
        const itemsByStore: { [key: string]: CartItem[] } = {};
        cart.forEach(item => {
            const product = findProductById(item.productId);
            if(product) {
                if (!itemsByStore[product.store.name]) {
                    itemsByStore[product.store.name] = [];
                }
                itemsByStore[product.store.name].push(item);
            }
        });
        
        const storeOrders = Object.entries(itemsByStore).map(([storeName, items]) => ({
            storeName,
            items,
            qrCode: `QR_${newOrderId}_${storeName.replace(/\s+/g, '')}`
        }));

        const newOrder: Order = {
            id: newOrderId,
            items: [...cart],
            storeOrders,
            totalAmount: total,
            totalSavings: savings,
            deliveryFee: 0,
            status: 'ordered',
            customerPhone: '0901234567',
            pickupTime,
            createdAt: new Date().toISOString(),
        };

        setOrders(prevOrders => [newOrder, ...prevOrders]);
        clearCart();
        
        // Simulate order processing
        setTimeout(() => {
            setOrders(prev => prev.map(o => o.id === newOrderId ? {...o, status: 'preparing'} : o));
        }, 1000 * 10); // 10 seconds to preparing

        setTimeout(() => {
            setOrders(prev => prev.map(o => o.id === newOrderId ? {...o, status: 'ready'} : o));
        }, 1000 * 20); // 20 seconds to ready

        return newOrder;
    };
    
    const getOrderByID = (id: string): Order | undefined => {
        return orders.find(o => o.id === id);
    };

    return (
        <AppContext.Provider value={{
            page,
            pagePayload,
            cart,
            orders,
            products,
            navigateTo,
            findProductById,
            addToCart,
            updateCartQuantity,
            removeFromCart,
            clearCart,
            placeOrder,
            getCartTotal,
            getOrderByID
        }}>
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = (): AppContextType => {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};
