import { createContext, useContext, useReducer } from "react";

/**
 * CartContext
 *
 * THE PROBLEM THIS SOLVES:
 * The cart needs to be readable and updatable from components that aren't
 * directly related to each other — a ProductCard deep in the Shop page adds
 * an item, but the Navbar (way up in the tree) needs to show the item
 * count, and the Cart page (a totally different route) needs to show the
 * full list. Passing cart state down as props through every layer in
 * between ("prop drilling") would be painful and fragile.
 *
 * Context solves this by letting any component "subscribe" directly to
 * shared state, no matter how deep it is in the tree, as long as it's
 * wrapped by the Provider (see CartProvider below, used once in main.jsx).
 *
 * WHY useReducer INSTEAD OF useState HERE:
 * The cart doesn't just hold one value — it has several related actions
 * that change it in specific, well-defined ways (add, remove, change
 * quantity, clear). useReducer centralizes all of that update LOGIC in one
 * function (cartReducer, below), instead of scattering "setCart(...)" calls
 * with inline logic across every component that touches the cart. If a bug
 * ever shows up in "how does adding an item work", there's exactly one
 * place to look: the "ADD_ITEM" case below.
 */

const CartContext = createContext(null);

const initialState = {
  items: [], // [{ ...book, quantity }]
};

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const existing = state.items.find((item) => item.id === action.book.id);
      if (existing) {
        // Already in cart — bump quantity instead of adding a duplicate row.
        return {
          items: state.items.map((item) =>
            item.id === action.book.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      return { items: [...state.items, { ...action.book, quantity: 1 }] };
    }

    case "REMOVE_ITEM":
      return { items: state.items.filter((item) => item.id !== action.id) };

    case "SET_QUANTITY": {
      if (action.quantity < 1) {
        // Treat "0 or less" as removal — matches how most real carts behave.
        return { items: state.items.filter((item) => item.id !== action.id) };
      }
      return {
        items: state.items.map((item) =>
          item.id === action.id ? { ...item, quantity: action.quantity } : item
        ),
      };
    }

    case "CLEAR_CART":
      return { items: [] };

    default:
      // Fail loudly during development if an unknown action sneaks in —
      // much easier to debug than a cart that silently does nothing.
      throw new Error(`Unknown cart action: ${action.type}`);
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // These are convenience functions so components don't need to know the
  // shape of `action` objects — they just call addItem(book), for example.
  const addItem = (book) => dispatch({ type: "ADD_ITEM", book });
  const removeItem = (id) => dispatch({ type: "REMOVE_ITEM", id });
  const setQuantity = (id, quantity) => dispatch({ type: "SET_QUANTITY", id, quantity });
  const clearCart = () => dispatch({ type: "CLEAR_CART" });

  const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const value = {
    items: state.items,
    addItem,
    removeItem,
    setQuantity,
    clearCart,
    itemCount,
    subtotal,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

/**
 * useCart
 * A small custom hook so components do `const { items, addItem } = useCart()`
 * instead of importing useContext + CartContext everywhere. Also throws a
 * clear error if someone uses it outside the provider, instead of a
 * confusing "cannot read property of null" crash somewhere else.
 */
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside a <CartProvider>");
  }
  return context;
}
