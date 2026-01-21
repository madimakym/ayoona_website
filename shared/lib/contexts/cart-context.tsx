'use client';
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Types pour le panier
export interface CartItem {
    id: string;
    name: string;
    price: number;
    originalPrice?: number;
    image: string;
    slug: string;
    quantity: number;
    category?: string;
}

export interface CartContextType {
    items: CartItem[];
    totalItems: number;
    totalPrice: number;
    addToCart: (product: Omit<CartItem, 'quantity'>) => void;
    removeFromCart: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    clearCart: () => void;
    isInCart: (productId: string) => boolean;
    getItemQuantity: (productId: string) => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);

    // Charger le panier depuis localStorage au démarrage
    useEffect(() => {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            try {
                setItems(JSON.parse(savedCart));
            } catch (error) {
                console.error('Erreur lors du chargement du panier:', error);
            }
        }
    }, []);

    // Sauvegarder le panier dans localStorage à chaque modification
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(items));
    }, [items]);

    // Calculer le nombre total d'articles
    const totalItems = items.reduce((total, item) => total + item.quantity, 0);

    // Calculer le prix total
    const totalPrice = items.reduce((total, item) => total + (item.price * item.quantity), 0);

    // Ajouter un produit au panier
    const addToCart = (product: Omit<CartItem, 'quantity'>) => {
        setItems(currentItems => {
            const existingItem = currentItems.find(item => item.id === product.id);
            
            if (existingItem) {
                // Si le produit existe déjà, augmenter la quantité
                return currentItems.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            } else {
                // Sinon, ajouter le nouveau produit
                return [...currentItems, { ...product, quantity: 1 }];
            }
        });
    };

    // Retirer un produit du panier
    const removeFromCart = (productId: string) => {
        setItems(currentItems => currentItems.filter(item => item.id !== productId));
    };

    // Mettre à jour la quantité d'un produit
    const updateQuantity = (productId: string, quantity: number) => {
        if (quantity <= 0) {
            removeFromCart(productId);
            return;
        }

        setItems(currentItems =>
            currentItems.map(item =>
                item.id === productId
                    ? { ...item, quantity }
                    : item
            )
        );
    };

    // Vider le panier
    const clearCart = () => {
        setItems([]);
    };

    // Vérifier si un produit est dans le panier
    const isInCart = (productId: string) => {
        return items.some(item => item.id === productId);
    };

    // Obtenir la quantité d'un produit dans le panier
    const getItemQuantity = (productId: string) => {
        const item = items.find(item => item.id === productId);
        return item ? item.quantity : 0;
    };

    const value: CartContextType = {
        items,
        totalItems,
        totalPrice,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isInCart,
        getItemQuantity,
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}