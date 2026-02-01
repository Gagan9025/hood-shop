import React, { createContext, useContext, useReducer, useEffect } from 'react';

// Define types
export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  stock: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

interface ShopState {
  products: Product[];
  cart: CartItem[];
}

interface InitializeProductsAction {
  type: 'INITIALIZE_PRODUCTS';
  payload: Product[];
}

interface InitializeCartAction {
  type: 'INITIALIZE_CART';
  payload: CartItem[];
}

interface AddProductAction {
  type: 'ADD_PRODUCT';
  payload: Omit<Product, 'id'>;
}

interface DeleteProductAction {
  type: 'DELETE_PRODUCT';
  payload: string;
}

interface AddToCartAction {
  type: 'ADD_TO_CART';
  payload: {
    product: Product;
    quantity: number;
  };
}

interface RemoveFromCartAction {
  type: 'REMOVE_FROM_CART';
  payload: string; // product id
}

interface UpdateCartQuantityAction {
  type: 'UPDATE_CART_QUANTITY';
  payload: {
    productId: string;
    quantity: number;
  };
}

interface ClearCartAction {
  type: 'CLEAR_CART';
}

type ShopAction = InitializeProductsAction | InitializeCartAction | AddProductAction | DeleteProductAction | AddToCartAction | RemoveFromCartAction | UpdateCartQuantityAction | ClearCartAction;

// Define initial dummy products
const initialProducts: Product[] = [
  {
    id: '1',
    name: 'Classic Leather Sofa',
    price: 899.99,
    description: 'Comfortable leather sofa with wooden frame',
    image: '/placeholder-sofa.jpg',
    category: 'Sofa',
    stock: 5
  },
  {
    id: '2',
    name: 'Queen Size Bed',
    price: 649.99,
    description: 'Elegant queen size bed with upholstered headboard',
    image: '/placeholder-bed.jpg',
    category: 'Bed',
    stock: 3
  },
  {
    id: '3',
    name: 'Dining Table Set',
    price: 549.99,
    description: '6-seater dining table with matching chairs',
    image: '/placeholder-dining.jpg',
    category: 'Dining',
    stock: 2
  },
  {
    id: '4',
    name: 'Office Desk',
    price: 299.99,
    description: 'Modern office desk with drawers',
    image: '/placeholder-desk.jpg',
    category: 'Desk',
    stock: 7
  },
  {
    id: '5',
    name: 'Coffee Table',
    price: 149.99,
    description: 'Glass top coffee table with wooden legs',
    image: '/placeholder-coffee.jpg',
    category: 'Table',
    stock: 10
  },
  {
    id: '6',
    name: 'Wardrobe',
    price: 499.99,
    description: 'Spacious wardrobe with mirrors',
    image: '/placeholder-wardrobe.jpg',
    category: 'Storage',
    stock: 4
  }
];

// Define the initial state
const initialState: ShopState = {
  products: [],
  cart: []
};

// Define reducer
const shopReducer = (state: ShopState, action: ShopAction): ShopState => {
  switch (action.type) {
    case 'INITIALIZE_PRODUCTS':
      return {
        ...state,
        products: action.payload
      };
    case 'INITIALIZE_CART':
      return {
        ...state,
        cart: action.payload
      };
    case 'ADD_PRODUCT':
      const newProduct = {
        ...action.payload,
        id: Date.now().toString()
      };
      const updatedProducts = [...state.products, newProduct];
      localStorage.setItem('products', JSON.stringify(updatedProducts));
      return {
        ...state,
        products: updatedProducts
      };
    case 'DELETE_PRODUCT':
      const filteredProducts = state.products.filter(product => product.id !== action.payload);
      // Also remove from cart if present
      const updatedCartAfterDeletion = state.cart.filter(item => item.product.id !== action.payload);
      localStorage.setItem('cart', JSON.stringify(updatedCartAfterDeletion));
      localStorage.setItem('products', JSON.stringify(filteredProducts));
      return {
        ...state,
        products: filteredProducts,
        cart: updatedCartAfterDeletion
      };
    case 'ADD_TO_CART':
      const existingItemIndex = state.cart.findIndex(
        item => item.product.id === action.payload.product.id
      );

      let newCart: CartItem[];
      if (existingItemIndex >= 0) {
        newCart = [...state.cart];
        newCart[existingItemIndex] = {
          ...newCart[existingItemIndex],
          quantity: newCart[existingItemIndex].quantity + action.payload.quantity,
        };
      } else {
        newCart = [
          ...state.cart,
          { product: action.payload.product, quantity: action.payload.quantity },
        ];
      }
      localStorage.setItem('cart', JSON.stringify(newCart));
      return {
        ...state,
        cart: newCart,
      };
    case 'REMOVE_FROM_CART':
      const cartAfterRemoval = state.cart.filter(
        item => item.product.id !== action.payload
      );
      localStorage.setItem('cart', JSON.stringify(cartAfterRemoval));
      return {
        ...state,
        cart: cartAfterRemoval,
      };
    case 'UPDATE_CART_QUANTITY':
      const updatedQuantities = state.cart.map(item => {
        if (item.product.id === action.payload.productId) {
          return { ...item, quantity: action.payload.quantity > 0 ? action.payload.quantity : 1 };
        }
        return item;
      }).filter(item => item.quantity > 0); // Remove items with quantity 0
      localStorage.setItem('cart', JSON.stringify(updatedQuantities));
      return {
        ...state,
        cart: updatedQuantities,
      };
    case 'CLEAR_CART':
      localStorage.removeItem('cart');
      return {
        ...state,
        cart: [],
      };
    default:
      return state;
  }
};

// Create context
const ShopContext = createContext<{ products: Product[]; cart: CartItem[]; addProduct: (newProduct: Omit<Product, 'id'>) => void; deleteProduct: (id: string) => void; addToCart: (product: Product, quantity: number) => void; removeFromCart: (productId: string) => void; updateCartQuantity: (productId: string, quantity: number) => void; clearCart: () => void }>({ products: [], cart: [], addProduct: () => {}, deleteProduct: () => {}, addToCart: () => {}, removeFromCart: () => {}, updateCartQuantity: () => {}, clearCart: () => {} });

// Create provider component
export const ShopContextProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(shopReducer, initialState);

  // Load products and cart from localStorage on initial render
  useEffect(() => {
    const savedProducts = localStorage.getItem('products');
    if (savedProducts) {
      try {
        dispatch({ type: 'INITIALIZE_PRODUCTS', payload: JSON.parse(savedProducts) });
      } catch (error) {
        console.error('Failed to parse products from localStorage:', error);
        // Initialize with dummy data if parsing fails
        dispatch({ type: 'INITIALIZE_PRODUCTS', payload: initialProducts });
      }
    } else {
      // Initialize with dummy data if no products in localStorage
      dispatch({ type: 'INITIALIZE_PRODUCTS', payload: initialProducts });
    }
    
    // Load cart from localStorage
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        dispatch({ type: 'INITIALIZE_CART', payload: JSON.parse(savedCart) });
      } catch (error) {
        console.error('Failed to parse cart from localStorage:', error);
        // Initialize with cart if parsing fails
        dispatch({ type: 'INITIALIZE_CART', payload: [] });
      }
    } else {
      // Initialize with empty cart if no cart in localStorage
      dispatch({ type: 'INITIALIZE_CART', payload: [] });
    }
  }, []);

  // Exported functions
  const addProduct = (newProduct: Omit<Product, 'id'>) => {
    dispatch({ type: 'ADD_PRODUCT', payload: newProduct });
  };

  const deleteProduct = (id: string) => {
    dispatch({ type: 'DELETE_PRODUCT', payload: id });
  };
  
  const addToCart = (product: Product, quantity: number) => {
    dispatch({ type: 'ADD_TO_CART', payload: { product, quantity } });
  };
  
  const removeFromCart = (productId: string) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
  };
  
  const updateCartQuantity = (productId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_CART_QUANTITY', payload: { productId, quantity } });
  };
  
  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  return (
    <ShopContext.Provider value={{
      products: state.products,
      cart: state.cart,
      addProduct,
      deleteProduct,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart
    }}>
      {children}
    </ShopContext.Provider>
  );
};

// Custom hook to use the context
export const useShopContext = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShopContext must be used within a ShopContextProvider');
  }
  return context;
};