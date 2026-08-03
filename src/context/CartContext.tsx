'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, ProductVariant } from '@/types/database';

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number, selectedVariant?: ProductVariant | any) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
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

  const addToCart = (product: Product, quantity = 1, selectedVariant?: ProductVariant | any) => {
    const sizeTag = selectedVariant ? (selectedVariant.size || selectedVariant.title_en || '') : '';
    const variantPrice = selectedVariant
      ? Number(selectedVariant.sale_price || selectedVariant.price || selectedVariant.regular_price)
      : Number(product.sale_price || product.regular_price);

    // Find matching item by BOTH product_id and selected size
    const existingIndex = cart.findIndex(item => 
      item.product_id === product.id && (item.selected_size || '') === sizeTag
    );

    let updatedCart: CartItem[];
    if (existingIndex > -1) {
      updatedCart = [...cart];
      updatedCart[existingIndex].quantity += quantity;
      updatedCart[existingIndex].selected_price = variantPrice;
    } else {
      const displayNameEn = sizeTag ? `${product.name_en} (${sizeTag})` : product.name_en;
      const displayNameUr = sizeTag ? `${product.name_ur || product.name_en} (${sizeTag})` : (product.name_ur || product.name_en);

      const newItem: CartItem = {
        id: `cart-${product.id}-${sizeTag ? sizeTag.replace(/[^a-z0-9]/gi, '') : 'std'}-${Date.now()}`,
        product_id: product.id,
        selected_size: sizeTag,
        product: {
          ...product,
          name_en: displayNameEn,
          name_ur: displayNameUr,
          regular_price: selectedVariant ? Number(selectedVariant.price || selectedVariant.regular_price || variantPrice) : Number(product.regular_price),
          sale_price: variantPrice
        },
        variant: selectedVariant,
        quantity,
        selected_price: variantPrice
      };
      updatedCart = [...cart, newItem];
    }

    saveCart(updatedCart);
    setIsOpen(true); // Auto-open cart drawer on item add
  };

  const removeFromCart = (cartItemId: string) => {
    const updated = cart.filter(item => item.id !== cartItemId && item.product_id !== cartItemId);
    saveCart(updated);
  };

  const updateQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    const updated = cart.map(item =>
      (item.id === cartItemId || item.product_id === cartItemId) ? { ...item, quantity } : item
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
