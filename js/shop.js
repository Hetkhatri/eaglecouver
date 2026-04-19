// Shop store: cart + wishlist persisted in localStorage
(function () {
  const CART_KEY = "ma_cart",
    WISH_KEY = "ma_wish";
  const read = (k, d) => {
    try {
      return JSON.parse(localStorage.getItem(k)) ?? d;
    } catch {
      return d;
    }
  };
  const write = (k, v) => localStorage.setItem(k, JSON.stringify(v));

  const state = {
    cart: read(CART_KEY, []),
    wishlist: read(WISH_KEY, []),
    listeners: new Set(),
  };

  const notify = () => {
    write(CART_KEY, state.cart);
    write(WISH_KEY, state.wishlist);
    state.listeners.forEach((fn) => fn());
  };

  const Shop = {
    getCart: () => state.cart.slice(),
    getWishlist: () => state.wishlist.slice(),
    onChange(fn) {
      state.listeners.add(fn);
      return () => state.listeners.delete(fn);
    },
    addToCart(id, size, qty = 1) {
      const i = state.cart.findIndex((x) => x.id === id && x.size === size);
      if (i >= 0)
        state.cart[i] = { ...state.cart[i], qty: state.cart[i].qty + qty };
      else state.cart.push({ id, size, qty });
      notify();
    },
    updateQty(id, size, qty) {
      state.cart = state.cart.map((x) =>
        x.id === id && x.size === size ? { ...x, qty: Math.max(1, qty) } : x,
      );
      notify();
    },
    removeFromCart(id, size) {
      state.cart = state.cart.filter((x) => !(x.id === id && x.size === size));
      notify();
    },
    clearCart() {
      state.cart = [];
      notify();
    },
    toggleWishlist(id) {
      state.wishlist = state.wishlist.includes(id)
        ? state.wishlist.filter((x) => x !== id)
        : [...state.wishlist, id];
      notify();
    },
    cartCount() {
      return state.cart.reduce((s, x) => s + x.qty, 0);
    },
    itemsDetailed() {
      return state.cart
        .map((item) => {
          const product = window.PRODUCTS.find((p) => p.id === item.id);
          return product ? { item, product } : null;
        })
        .filter(Boolean);
    },
    subtotal() {
      return this.itemsDetailed().reduce(
        (s, { item, product }) => s + item.qty * product.price,
        0,
      );
    },
  };

  window.Shop = Shop;
  window.formatPrice = (n) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(n);
})();


