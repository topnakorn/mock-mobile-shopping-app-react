import { Product } from "@/config/products";

export interface CartItem extends Product {
  quantity: number;
}

export interface ShoppingList {
  id: string;
  name: string;
  items: Product[];
  createdAt: Date;
  updatedAt: Date;
}

// Enhanced in-memory store for cart and lists
class CartStore {
  private cart: CartItem[] = [];
  private lists: ShoppingList[] = [];
  private listeners: (() => void)[] = [];

  subscribe(listener: () => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notify() {
    this.listeners.forEach(listener => listener());
  }

  addToCart(product: Product) {
    const existingItem = this.cart.find(item => item.id === product.id);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.cart.push({ ...product, quantity: 1 });
    }
    this.notify();
  }

  getCart() {
    return [...this.cart];
  }

  getCartCount() {
    return this.cart.reduce((total, item) => total + item.quantity, 0);
  }

  updateQuantity(productId: string, quantity: number) {
    const item = this.cart.find(item => item.id === productId);
    if (item) {
      item.quantity = Math.max(0, quantity);
      if (item.quantity === 0) {
        this.removeFromCart(productId);
      }
      this.notify();
    }
  }

  removeFromCart(productId: string) {
    this.cart = this.cart.filter(item => item.id !== productId);
    this.notify();
  }

  clearCart() {
    this.cart = [];
    this.notify();
  }

  getCartTotal() {
    return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  // List management
  createList(name: string) {
    const newList: ShoppingList = {
      id: Date.now().toString(),
      name,
      items: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.lists.push(newList);
    this.notify();
    return newList;
  }

  addToList(product: Product, listId?: string) {
    if (!listId && this.lists.length === 0) {
      const defaultList = this.createList("My Shopping List");
      listId = defaultList.id;
    }
    
    const targetList = listId 
      ? this.lists.find(list => list.id === listId)
      : this.lists[0];

    if (targetList) {
      const exists = targetList.items.some(item => item.id === product.id);
      if (!exists) {
        targetList.items.push(product);
        targetList.updatedAt = new Date();
        this.notify();
      }
    }
  }

  getLists() {
    return [...this.lists];
  }

  getList(listId: string) {
    return this.lists.find(list => list.id === listId);
  }

  deleteList(listId: string) {
    this.lists = this.lists.filter(list => list.id !== listId);
    this.notify();
  }

  saveCartToList(listId?: string) {
    this.cart.forEach(item => {
      this.addToList(item, listId);
    });
  }
}

export const cartStore = new CartStore();
