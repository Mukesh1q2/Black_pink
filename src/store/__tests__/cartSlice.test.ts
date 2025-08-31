import { configureStore } from '@reduxjs/toolkit';
import cartReducer, {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  toggleCart,
  loadCartFromStorage,
} from '../slices/cartSlice';
import { mockProduct, mockProducts } from '../../utils/testUtils';

describe('cartSlice', () => {
  let store: ReturnType<typeof configureStore>;

  beforeEach(() => {
    store = configureStore({
      reducer: {
        cart: cartReducer,
      },
    });
    localStorage.clear();
  });

  it('should handle initial state', () => {
    const state = store.getState().cart;
    expect(state.items).toEqual([]);
    expect(state.total).toBe(0);
    expect(state.itemCount).toBe(0);
    expect(state.isOpen).toBe(false);
  });

  it('should add item to cart', () => {
    const setItemSpy = jest.spyOn(Storage.prototype, 'setItem');
    
    store.dispatch(addToCart(mockProduct));
    
    const state = store.getState().cart;
    expect(state.items).toHaveLength(1);
    expect(state.items[0].product.id).toBe(mockProduct.id);
    expect(state.items[0].quantity).toBe(1);
    expect(state.total).toBe(mockProduct.price);
    expect(state.itemCount).toBe(1);
    expect(setItemSpy).toHaveBeenCalled();
  });

  it('should increase quantity when adding existing item', () => {
    store.dispatch(addToCart(mockProduct));
    store.dispatch(addToCart(mockProduct));
    
    const state = store.getState().cart;
    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(2);
    expect(state.total).toBe(mockProduct.price * 2);
    expect(state.itemCount).toBe(2);
  });

  it('should remove item from cart', () => {
    store.dispatch(addToCart(mockProduct));
    store.dispatch(removeFromCart(mockProduct.id));
    
    const state = store.getState().cart;
    expect(state.items).toHaveLength(0);
    expect(state.total).toBe(0);
    expect(state.itemCount).toBe(0);
  });

  it('should update item quantity', () => {
    store.dispatch(addToCart(mockProduct));
    store.dispatch(updateQuantity({ productId: mockProduct.id, quantity: 3 }));
    
    const state = store.getState().cart;
    expect(state.items[0].quantity).toBe(3);
    expect(state.total).toBe(mockProduct.price * 3);
    expect(state.itemCount).toBe(3);
  });

  it('should remove item when quantity is set to 0', () => {
    store.dispatch(addToCart(mockProduct));
    store.dispatch(updateQuantity({ productId: mockProduct.id, quantity: 0 }));
    
    const state = store.getState().cart;
    expect(state.items).toHaveLength(0);
  });

  it('should clear entire cart', () => {
    const removeItemSpy = jest.spyOn(Storage.prototype, 'removeItem');
    
    store.dispatch(addToCart(mockProduct));
    store.dispatch(addToCart(mockProducts[1]));
    store.dispatch(clearCart());
    
    const state = store.getState().cart;
    expect(state.items).toHaveLength(0);
    expect(state.total).toBe(0);
    expect(state.itemCount).toBe(0);
    expect(removeItemSpy).toHaveBeenCalledWith('thrift-store-cart');
  });

  it('should toggle cart open/closed', () => {
    store.dispatch(toggleCart());
    let state = store.getState().cart;
    expect(state.isOpen).toBe(true);

    store.dispatch(toggleCart());
    state = store.getState().cart;
    expect(state.isOpen).toBe(false);
  });

  it('should load cart from localStorage', () => {
    const mockCartData = {
      items: [
        {
          product: mockProduct,
          quantity: 2,
          addedAt: new Date().toISOString(),
        },
      ],
      total: mockProduct.price * 2,
      itemCount: 2,
    };

    const getItemSpy = jest.spyOn(Storage.prototype, 'getItem');
    getItemSpy.mockReturnValue(JSON.stringify(mockCartData));

    store.dispatch(loadCartFromStorage());
    
    const state = store.getState().cart;
    expect(state.items).toHaveLength(1);
    expect(state.items[0].product.id).toBe(mockProduct.id);
    expect(state.items[0].quantity).toBe(2);
    expect(state.total).toBe(mockProduct.price * 2);
    expect(state.itemCount).toBe(2);
  });

  it('should handle localStorage errors gracefully', () => {
    const getItemSpy = jest.spyOn(Storage.prototype, 'getItem');
    getItemSpy.mockImplementation(() => {
      throw new Error('localStorage error');
    });

    // Should not throw
    expect(() => {
      store.dispatch(loadCartFromStorage());
    }).not.toThrow();

    const state = store.getState().cart;
    expect(state.error).toBe('Failed to load cart data');
  });

  it('should calculate totals correctly with multiple items', () => {
    store.dispatch(addToCart(mockProducts[0])); // $89.99
    store.dispatch(addToCart(mockProducts[1])); // $25.99
    store.dispatch(addToCart(mockProducts[2])); // $65.00
    
    const state = store.getState().cart;
    expect(state.itemCount).toBe(3);
    expect(state.total).toBe(89.99 + 25.99 + 65.00);
  });
});