'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem } from '@/types/database';

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number, selectedVariant?: any) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState<boolean>(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('sulemani_cart');
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
    } catch (e) {
      console.error('Failed to load cart from storage', e);
    }
  }, []);

  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem('sulemani_cart', JSON.stringify(newCart));
  };

  const addToCart = (product: Product, quantity = 1, selectedVariant?: any) => {
    const variantId = selectedVariant?.id || selectedVariant?.title_en || null;
    const existingIndex = cart.findIndex(item => 
      item.product_id === product.id && (variantId ? (item as any).selected_variant?.title_en === selectedVariant?.title_en : true)
    );
    
    let price = product.sale_price ? Number(product.sale_price) : Number(product.regular_price);
    if (selectedVariant) {
      price = selectedVariant.sale_price ? Number(selectedVariant.sale_price) : Number(selectedVariant.regular_price);
    }

    let updatedCart: CartItem[];
    if (existingIndex > -1) {
      updatedCart = [...cart];
      updatedCart[existingIndex].quantity += quantity;
    } else {
      const newItem: CartItem = {
        id: `cart-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        product_id: product.id,
        product: selectedVariant ? {
          ...product,
          name_en: `${product.name_en} (${selectedVariant.title_en})`,
          name_ur: `${product.name_ur} (${selectedVariant.title_ur})`
        } : product,
        quantity,
        selected_price: price,
        ...(selectedVariant ? { selected_variant: selectedVariant } : {})
      } as any;
      updatedCart = [...cart, newItem];
    }
    saveCart(updatedCart);
    setIsOpen(true); // Auto-open cart drawer on item add
  };

  const removeFromCart = (productId: string) => {
    const updated = cart.filter(item => item.product_id !== productId);
    saveCart(updated);
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    const updated = cart.map(item =>
      item.product_id === productId ? { ...item, quantity } : item
    );
    saveCart(updated);
  };

  const clearCart = () => {
    saveCart([]);
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.selected_price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
        isOpen,
        setIsOpen
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
