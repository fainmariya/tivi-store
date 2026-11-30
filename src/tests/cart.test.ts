import { describe, it, expect, beforeEach } from 'vitest';
import { CartService } from '../services/cart';
import type { Product } from '../types/product';

describe('CartService', () => {
  let cart: CartService;

  const productA: Product = {
    id: 1,
    name: 'Smart TV 55"',
    price: 500,
    category: 'tv',
    image: 'tv.png',
    description: '4K Smart TV',
  };

  const productB: Product = {
    id: 2,
    name: 'Soundbar',
    price: 150.5,
    category: 'audio',
    image: 'soundbar.png',
    description: 'Dolby Audio',
  };

  beforeEach(() => {
    localStorage.clear();
    cart = new CartService();
  });

  // 1. Test total price calculation
  it('should correctly calculate total price for a single product', () => {
    cart.addItem(productA);
    cart.increaseQuantity(productA.id);

    expect(cart.getTotalPrice()).toBe(1000);
  });

  // 2. Test multiple products with different quantities
  it('should calculate total price for multiple products with different quantities', () => {
    cart.addItem(productA);
    cart.addItem(productB);
    cart.increaseQuantity(productB.id);

    expect(cart.getTotalCount()).toBe(3);
    expect(cart.getTotalPrice()).toBe(801);
  });

  // 3. Test an empty cart
  it('should return 0 total price and true for isEmpty on an empty cart', () => {
    expect(cart.isEmpty()).toBe(true);
    expect(cart.getTotalCount()).toBe(0);
    expect(cart.getTotalPrice()).toBe(0);
  });

  // 4. Test quantity changes
  it('should update item quantity and recalculate total price on increase and decrease', () => {
    cart.addItem(productA);
    cart.increaseQuantity(productA.id);
    cart.increaseQuantity(productA.id);

    expect(cart.getItemQuantity(productA.id)).toBe(3);
    expect(cart.getTotalPrice()).toBe(1500);

    cart.decreaseQuantity(productA.id);
    expect(cart.getItemQuantity(productA.id)).toBe(2);
    expect(cart.getTotalPrice()).toBe(1000);

    cart.decreaseQuantity(productA.id);
    cart.decreaseQuantity(productA.id);
    expect(cart.getItemQuantity(productA.id)).toBe(1);
    expect(cart.getTotalPrice()).toBe(500);
  });

  // 5. Test adding the same product multiple times
  it('should increment quantity instead of adding duplicate entries for the same product', () => {
    cart.addItem(productA);
    cart.addItem(productA);
    cart.addItem(productA);

    expect(cart.getItems()).toHaveLength(1);
    expect(cart.getItemQuantity(productA.id)).toBe(3);
    expect(cart.getTotalPrice()).toBe(1500);
  });
  
});
