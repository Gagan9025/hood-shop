import React, { createContext, useContext, useReducer, useEffect } from 'react';

interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  stock: number;
}

interface CartItem {
  product: Product;
  quantity: number;
}

interface ProductState {
  products: Product[];
  cart: CartItem[];
  isAdminView: boolean;
}

type ProductAction =
  | { type: 'ADD_PRODUCT'; product: Omit<Product, 'id'> }
  | { type: 'UPDATE_PRODUCT'; id: string; updates: Partial<Product> }
  | { type: 'DELETE_PRODUCT'; id: string }
  | { type: 'ADD_TO_CART'; product: Product; quantity: number }
  | { type: 'REMOVE_FROM_CART'; productId: string }
  | { type: 'UPDATE_CART_QUANTITY'; productId: string; quantity: number }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_ADMIN_VIEW'; isAdmin: boolean };

const getInitialData = (): ProductState => {
  // Check if we're in the browser (not server-side)
  if (typeof window === 'undefined') {
    return {
      products: [],
      cart: [],
      isAdminView: false,
    };
  }
  
  // Load products from localStorage
  let products: Product[] = [];
  const savedProducts = localStorage.getItem('products');
  if (savedProducts) {
    try {
      products = JSON.parse(savedProducts);
    } catch (e) {
      console.error('Failed to parse saved products:', e);
      products = [];
    }
  }
  
  // Load cart from localStorage
  let cart: CartItem[] = [];
  const savedCart = localStorage.getItem('cart');
  if (savedCart) {
    try {
      cart = JSON.parse(savedCart);
    } catch (e) {
      console.error('Failed to parse saved cart:', e);
      cart = [];
    }
  }
  
  return {
    products,
    cart,
    isAdminView: false,
  };
};

const initialState: ProductState = getInitialData();

const ProductContext = createContext<{
  state: ProductState;
  dispatch: React.Dispatch<ProductAction>;
}>({
  state: initialState,
  dispatch: () => null,
});

const productReducer = (state: ProductState, action: ProductAction): ProductState => {
  switch (action.type) {
    case 'ADD_PRODUCT': {
      const newProduct: Product = {
        ...action.product,
        id: Date.now().toString(),
      };
      const updatedProducts = [...state.products, newProduct];
      localStorage.setItem('products', JSON.stringify(updatedProducts));
      return {
        ...state,
        products: updatedProducts,
      };
    }

    case 'UPDATE_PRODUCT': {
      const updatedProducts = state.products.map(product =>
        product.id === action.id ? { ...product, ...action.updates } : product
      );
      localStorage.setItem('products', JSON.stringify(updatedProducts));
      return {
        ...state,
        products: updatedProducts,
      };
    }

    case 'DELETE_PRODUCT': {
      const updatedProducts = state.products.filter(product => product.id !== action.id);
      localStorage.setItem('products', JSON.stringify(updatedProducts));
      
      // Also remove from cart if present
      const updatedCart = state.cart.filter(item => item.product.id !== action.id);
      localStorage.setItem('cart', JSON.stringify(updatedCart));
      
      return {
        ...state,
        products: updatedProducts,
        cart: updatedCart,
      };
    }

    case 'ADD_TO_CART': {
      const existingItemIndex = state.cart.findIndex(
        item => item.product.id === action.product.id
      );

      let updatedCart: CartItem[];
      if (existingItemIndex >= 0) {
        updatedCart = [...state.cart];
        updatedCart[existingItemIndex] = {
          ...updatedCart[existingItemIndex],
          quantity: updatedCart[existingItemIndex].quantity + action.quantity,
        };
      } else {
        updatedCart = [
          ...state.cart,
          { product: action.product, quantity: action.quantity },
        ];
      }

      localStorage.setItem('cart', JSON.stringify(updatedCart));
      return {
        ...state,
        cart: updatedCart,
      };
    }

    case 'REMOVE_FROM_CART': {
      const updatedCart = state.cart.filter(
        item => item.product.id !== action.productId
      );
      localStorage.setItem('cart', JSON.stringify(updatedCart));
      return {
        ...state,
        cart: updatedCart,
      };
    }

    case 'UPDATE_CART_QUANTITY': {
      const updatedCart = state.cart.map(item => {
        if (item.product.id === action.productId) {
          return { ...item, quantity: action.quantity > 0 ? action.quantity : 1 };
        }
        return item;
      }).filter(item => item.quantity > 0); // Remove items with quantity 0
      
      localStorage.setItem('cart', JSON.stringify(updatedCart));
      return {
        ...state,
        cart: updatedCart,
      };
    }

    case 'CLEAR_CART': {
      localStorage.removeItem('cart');
      return {
        ...state,
        cart: [],
      };
    }

    case 'SET_ADMIN_VIEW': {
      return {
        ...state,
        isAdminView: action.isAdmin,
      };
    }

    default:
      return state;
  }
};

export const ProductProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(productReducer, initialState);



  return (
    <ProductContext.Provider value={{ state, dispatch }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProductContext = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProductContext must be used within a ProductProvider');
  }
  return context;
};