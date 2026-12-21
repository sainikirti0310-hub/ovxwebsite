import { createContext, useContext, useEffect, useState } from "react";

const ShopContext = createContext(null);

export function ShopProvider({ children }) {
  const [bag, setBag] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("ovx-bag")) || [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("ovx-wishlist")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("ovx-bag", JSON.stringify(bag));
  }, [bag]);

  useEffect(() => {
    localStorage.setItem("ovx-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  function addToBag(product, quantity = 1) {
    if (!product || typeof product === "string") {
      product = {
        id: `custom-${String(product || "product").toLowerCase().replace(/\s+/g, "-")}`,
        name: product || "OVX Product",
        price: 0,
        category: "other",
        image: ""
      };
    }

    const amount = Math.max(1, Number(quantity) || 1);

    setBag(current => {
      const existing = current.find(item => item.id === product.id);

      if (existing) {
        return current.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + amount }
            : item
        );
      }

      return [...current, { ...product, quantity: amount }];
    });
  }

  function removeFromBag(id) {
    setBag(current => current.filter(item => item.id !== id));
  }

  function changeQuantity(id, amount) {
    setBag(current =>
      current
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  }

  function toggleWishlist(product) {
    setWishlist(current => {
      const exists = current.some(item => item.id === product.id);
      return exists
        ? current.filter(item => item.id !== product.id)
        : [...current, product];
    });
  }

  function isWishlisted(id) {
    return wishlist.some(item => item.id === id);
  }

  const bagCount = bag.reduce((total, item) => total + item.quantity, 0);
  const subtotal = bag.reduce((total, item) => total + item.price * item.quantity, 0);

  const lipstickQuantity = bag
    .filter(item => item.category === "lipstick")
    .reduce((total, item) => total + item.quantity, 0);

  const discount = lipstickQuantity >= 4
    ? Math.round(
        bag
          .filter(item => item.category === "lipstick")
          .reduce((total, item) => total + item.price * item.quantity, 0) * 0.15
      )
    : 0;

  const total = subtotal - discount;

  return (
    <ShopContext.Provider value={{
      bag, wishlist, bagCount, subtotal, discount, total,
      addToBag, removeFromBag, changeQuantity, toggleWishlist, isWishlisted
    }}>
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const context = useContext(ShopContext);
  if (!context) throw new Error("useShop must be used inside ShopProvider");
  return context;
}
