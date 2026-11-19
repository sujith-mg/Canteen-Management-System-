// src/services/storageService.ts
// LocalStorage Persistence & Business Logic Engine for Campus Canteen

import {
  FoodItem,
  Ingredient,
  Order,
  OrderStatus,
  User,
  UserRole,
  CanteenSettings,
  InventoryTransaction,
  ActivityLog,
  CartItem
} from '../types';

import {
  INITIAL_USERS,
  INITIAL_FOOD_ITEMS,
  INITIAL_INGREDIENTS,
  INITIAL_ORDERS,
  INITIAL_INVENTORY_TRANSACTIONS,
  INITIAL_SETTINGS
} from '../data/initialData';

const KEYS = {
  USERS: 'campus_canteen_users_v1',
  CURRENT_USER: 'campus_canteen_current_user_v1',
  FOOD_ITEMS: 'campus_canteen_food_items_v1',
  INGREDIENTS: 'campus_canteen_ingredients_v1',
  ORDERS: 'campus_canteen_orders_v1',
  TRANSACTIONS: 'campus_canteen_inventory_tx_v1',
  SETTINGS: 'campus_canteen_settings_v1',
  CART: 'campus_canteen_cart_v1',
  ACTIVITY_LOGS: 'campus_canteen_activity_logs_v1'
};

function safeGet<T>(key: string, fallback: T): T {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return fallback;
    const data = localStorage.getItem(key);
    if (!data) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    return JSON.parse(data) as T;
  } catch (err) {
    console.error(`Error reading ${key} from storage:`, err);
    return fallback;
  }
}

function safeSet<T>(key: string, value: T): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error(`Error writing ${key} to storage:`, err);
  }
}

export class StorageService {
  // ================= USERS & AUTH =================

  static getUsers(): User[] {
    return safeGet<User[]>(KEYS.USERS, INITIAL_USERS);
  }

  static saveUsers(users: User[]): void {
    safeSet(KEYS.USERS, users);
  }

  static getCurrentUser(): User {
    const defaultUser = INITIAL_USERS[0]; // Rohan Sharma (student)
    return safeGet<User>(KEYS.CURRENT_USER, defaultUser);
  }

  static setCurrentUser(user: User): void {
    safeSet(KEYS.CURRENT_USER, user);
  }

  static switchRole(role: UserRole): User {
    const users = this.getUsers();
    let target = users.find(u => u.role === role);
    if (!target) {
      target = INITIAL_USERS.find(u => u.role === role) || INITIAL_USERS[0];
    }
    this.setCurrentUser(target);
    this.logActivity(target.name, role, 'Switched active role to ' + role);
    return target;
  }

  static registerStudent(data: { name: string; email: string; rollNo: string; department: string; phone: string }): User {
    const users = this.getUsers();
    const newUser: User = {
      id: `usr-student-${Date.now()}`,
      name: data.name,
      email: data.email,
      role: 'student',
      rollNo: data.rollNo.toUpperCase(),
      department: data.department,
      phone: data.phone,
      walletBalance: 250,
      avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(data.name)}`
    };
    users.push(newUser);
    this.saveUsers(users);
    this.setCurrentUser(newUser);
    this.logActivity(newUser.name, 'student', `Registered student profile (${newUser.rollNo})`);
    return newUser;
  }

  // ================= FOOD MENU ITEMS =================

  static getFoodItems(): FoodItem[] {
    return safeGet<FoodItem[]>(KEYS.FOOD_ITEMS, INITIAL_FOOD_ITEMS);
  }

  static saveFoodItems(items: FoodItem[]): void {
    safeSet(KEYS.FOOD_ITEMS, items);
  }

  static addFoodItem(itemData: Omit<FoodItem, 'id' | 'foodId'>): FoodItem {
    const items = this.getFoodItems();
    const count = items.length + 1;
    const foodId = `FD-${String(count).padStart(3, '0')}`;
    const newItem: FoodItem = {
      ...itemData,
      id: `fd-${Date.now()}`,
      foodId
    };
    items.unshift(newItem);
    this.saveFoodItems(items);
    this.logActivity('Admin', 'admin', `Added menu item: ${newItem.name} (₹${newItem.price})`);
    return newItem;
  }

  static updateFoodItem(item: FoodItem): void {
    const items = this.getFoodItems();
    const idx = items.findIndex(i => i.id === item.id);
    if (idx >= 0) {
      items[idx] = item;
      this.saveFoodItems(items);
      this.logActivity('Admin', 'admin', `Updated menu item: ${item.name}`);
    }
  }

  static deleteFoodItem(id: string): void {
    const items = this.getFoodItems();
    const target = items.find(i => i.id === id);
    const filtered = items.filter(i => i.id !== id);
    this.saveFoodItems(filtered);
    if (target) {
      this.logActivity('Admin', 'admin', `Deleted menu item: ${target.name}`);
    }
  }

  static toggleItemAvailability(id: string): boolean {
    const items = this.getFoodItems();
    const item = items.find(i => i.id === id);
    if (item) {
      item.isAvailable = !item.isAvailable;
      this.saveFoodItems(items);
      this.logActivity('Admin', 'admin', `Set ${item.name} availability to ${item.isAvailable ? 'Available' : 'Unavailable'}`);
      return item.isAvailable;
    }
    return false;
  }

  // ================= INGREDIENTS & INVENTORY =================

  static getIngredients(): Ingredient[] {
    return safeGet<Ingredient[]>(KEYS.INGREDIENTS, INITIAL_INGREDIENTS);
  }

  static saveIngredients(ingredients: Ingredient[]): void {
    safeSet(KEYS.INGREDIENTS, ingredients);
  }

  static addIngredient(data: Omit<Ingredient, 'id'>): Ingredient {
    const ingredients = this.getIngredients();
    const newIngredient: Ingredient = {
      ...data,
      id: `ing-${Date.now()}`
    };
    ingredients.push(newIngredient);
    this.saveIngredients(ingredients);
    this.logTransaction({
      ingredientId: newIngredient.id,
      ingredientName: newIngredient.name,
      type: 'stock_in',
      quantity: newIngredient.availableQuantity,
      unit: newIngredient.unit,
      notes: 'Initial stock addition'
    });
    this.logActivity('Admin', 'admin', `Added ingredient: ${newIngredient.name}`);
    return newIngredient;
  }

  static updateIngredient(ingredient: Ingredient): void {
    const ingredients = this.getIngredients();
    const idx = ingredients.findIndex(i => i.id === ingredient.id);
    if (idx >= 0) {
      ingredients[idx] = ingredient;
      this.saveIngredients(ingredients);
      this.logActivity('Admin', 'admin', `Updated ingredient: ${ingredient.name}`);
    }
  }

  static deleteIngredient(id: string): void {
    const ingredients = this.getIngredients();
    const target = ingredients.find(i => i.id === id);
    const filtered = ingredients.filter(i => i.id !== id);
    this.saveIngredients(filtered);
    if (target) {
      this.logActivity('Admin', 'admin', `Removed ingredient: ${target.name}`);
    }
  }

  static recordStockIn(ingredientId: string, quantity: number, notes?: string, supplier?: string): void {
    const ingredients = this.getIngredients();
    const ing = ingredients.find(i => i.id === ingredientId);
    if (ing) {
      ing.availableQuantity += quantity;
      ing.lastRestockedDate = new Date().toISOString().split('T')[0];
      if (supplier) ing.supplierName = supplier;
      this.saveIngredients(ingredients);

      this.logTransaction({
        ingredientId: ing.id,
        ingredientName: ing.name,
        type: 'stock_in',
        quantity,
        unit: ing.unit,
        notes: notes || 'Stock-in replenishment'
      });
      this.logActivity('Admin', 'admin', `Restocked ${quantity} ${ing.unit} of ${ing.name}`);
    }
  }

  static recordStockOut(ingredientId: string, quantity: number, reason: 'wastage' | 'adjustment', notes?: string): void {
    const ingredients = this.getIngredients();
    const ing = ingredients.find(i => i.id === ingredientId);
    if (ing) {
      ing.availableQuantity = Math.max(0, ing.availableQuantity - quantity);
      this.saveIngredients(ingredients);

      this.logTransaction({
        ingredientId: ing.id,
        ingredientName: ing.name,
        type: reason === 'wastage' ? 'stock_out_wastage' : 'adjustment',
        quantity,
        unit: ing.unit,
        notes: notes || `Manual stock-out (${reason})`
      });
      this.logActivity('Admin', 'admin', `Deducted ${quantity} ${ing.unit} of ${ing.name} (${reason})`);
    }
  }

  static getLowStockIngredients(): Ingredient[] {
    const ingredients = this.getIngredients();
    return ingredients.filter(i => i.availableQuantity <= i.minStockLevel);
  }

  // ================= INVENTORY TRANSACTIONS =================

  static getInventoryTransactions(): InventoryTransaction[] {
    return safeGet<InventoryTransaction[]>(KEYS.TRANSACTIONS, INITIAL_INVENTORY_TRANSACTIONS);
  }

  static logTransaction(tx: Omit<InventoryTransaction, 'id' | 'date'>): void {
    const list = this.getInventoryTransactions();
    const newTx: InventoryTransaction = {
      ...tx,
      id: `tx-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      date: new Date().toISOString()
    };
    list.unshift(newTx);
    safeSet(KEYS.TRANSACTIONS, list);
  }

  // ================= ORDERS MANAGEMENT =================

  static getOrders(): Order[] {
    return safeGet<Order[]>(KEYS.ORDERS, INITIAL_ORDERS);
  }

  static saveOrders(orders: Order[]): void {
    safeSet(KEYS.ORDERS, orders);
  }

  static getOrderById(id: string): Order | undefined {
    return this.getOrders().find(o => o.id === id);
  }

  static createOrder(orderData: Omit<Order, 'id' | 'orderNumber' | 'tokenNumber' | 'status' | 'createdAt' | 'updatedAt'>): Order {
    const orders = this.getOrders();
    const now = new Date();
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderNumber = `ORD-${now.getFullYear()}-${randomSuffix}`;
    const tokenNumber = `T-${String((orders.length % 99) + 1).padStart(2, '0')}`;

    const newOrder: Order = {
      ...orderData,
      id: `ord-${Date.now()}`,
      orderNumber,
      tokenNumber,
      status: 'Pending',
      createdAt: now.toISOString(),
      updatedAt: now.toISOString()
    };

    // Deduct available portions from food items
    const foodItems = this.getFoodItems();
    orderData.items.forEach(orderItem => {
      const food = foodItems.find(f => f.id === orderItem.foodItemId);
      if (food) {
        food.availableQuantity = Math.max(0, food.availableQuantity - orderItem.quantity);
        if (food.availableQuantity === 0) {
          food.isAvailable = false;
        }
      }
    });
    this.saveFoodItems(foodItems);

    orders.unshift(newOrder);
    this.saveOrders(orders);

    this.logActivity(newOrder.studentName, 'student', `Placed order ${newOrder.orderNumber} (${newOrder.tokenNumber}) for ₹${newOrder.grandTotal}`);
    return newOrder;
  }

  /**
   * Updates order status with full workflow enforcement:
   * Pending -> Accepted -> Preparing -> Ready -> Completed (or Cancelled)
   *
   * Crucial feature: When an order moves to 'Completed', automatically
   * deduct recipe ingredients and record inventory audit transactions!
   */
  static updateOrderStatus(
    orderId: string,
    newStatus: OrderStatus,
    performedByRole: UserRole = 'admin',
    cancelReason?: string
  ): Order | null {
    const orders = this.getOrders();
    const order = orders.find(o => o.id === orderId);
    if (!order) return null;

    const prevStatus = order.status;
    const now = new Date().toISOString();

    order.status = newStatus;
    order.updatedAt = now;

    if (newStatus === 'Accepted') {
      order.acceptedAt = now;
    } else if (newStatus === 'Preparing') {
      order.preparingAt = now;
    } else if (newStatus === 'Ready') {
      order.readyAt = now;
    } else if (newStatus === 'Completed') {
      order.completedAt = now;
      // Trigger automatic recipe ingredient deduction!
      this.deductIngredientsForOrder(order);
    } else if (newStatus === 'Cancelled') {
      order.cancelledAt = now;
      order.cancelReason = cancelReason || 'Cancelled by ' + performedByRole;
      // Restore food item portion quantities
      const foodItems = this.getFoodItems();
      order.items.forEach(orderItem => {
        const food = foodItems.find(f => f.id === orderItem.foodItemId);
        if (food) {
          food.availableQuantity += orderItem.quantity;
          if (food.availableQuantity > 0) food.isAvailable = true;
        }
      });
      this.saveFoodItems(foodItems);
    }

    this.saveOrders(orders);
    this.logActivity(
      performedByRole === 'kitchen' ? 'Kitchen Staff' : 'Admin',
      performedByRole,
      `Updated order ${order.orderNumber} status: ${prevStatus} ➔ ${newStatus}`
    );

    return order;
  }

  /**
   * Automatically deducts raw ingredients from inventory when an order completes
   */
  private static deductIngredientsForOrder(order: Order): void {
    const foodItems = this.getFoodItems();
    const ingredients = this.getIngredients();
    let updatedAny = false;

    for (const item of order.items) {
      const food = foodItems.find(f => f.id === item.foodItemId);
      if (food && food.recipe && food.recipe.length > 0) {
        for (const recipeItem of food.recipe) {
          const ing = ingredients.find(i => i.id === recipeItem.ingredientId);
          if (ing) {
            const deductionAmount = Number((recipeItem.quantityRequired * item.quantity).toFixed(3));
            ing.availableQuantity = Math.max(0, Number((ing.availableQuantity - deductionAmount).toFixed(3)));
            updatedAny = true;

            this.logTransaction({
              ingredientId: ing.id,
              ingredientName: ing.name,
              type: 'stock_out_order',
              quantity: deductionAmount,
              unit: recipeItem.unit,
              referenceId: order.orderNumber,
              notes: `Order completed (${item.quantity}x ${food.name})`,
              performedBy: 'Auto Recipe Engine'
            });
          }
        }
      }
    }

    if (updatedAny) {
      this.saveIngredients(ingredients);
    }
  }

  // ================= CART MANAGEMENT =================

  static getCart(): CartItem[] {
    return safeGet<CartItem[]>(KEYS.CART, []);
  }

  static saveCart(cart: CartItem[]): void {
    safeSet(KEYS.CART, cart);
  }

  static clearCart(): void {
    safeSet(KEYS.CART, []);
  }

  // ================= SETTINGS =================

  static getSettings(): CanteenSettings {
    return safeGet<CanteenSettings>(KEYS.SETTINGS, INITIAL_SETTINGS);
  }

  static updateSettings(settings: CanteenSettings): void {
    safeSet(KEYS.SETTINGS, settings);
    this.logActivity('Admin', 'admin', 'Updated canteen configuration');
  }

  // ================= ACTIVITY LOG =================

  static getActivityLogs(): ActivityLog[] {
    return safeGet<ActivityLog[]>(KEYS.ACTIVITY_LOGS, [
      {
        id: 'act-1',
        timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
        actor: 'Admin',
        role: 'admin',
        action: 'System initialized',
        details: 'Campus Canteen management system online'
      }
    ]);
  }

  static logActivity(actor: string, role: UserRole, action: string, details?: string): void {
    const logs = this.getActivityLogs();
    const newLog: ActivityLog = {
      id: `act-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actor,
      role,
      action,
      details: details || action
    };
    logs.unshift(newLog);
    // Keep last 100 logs
    if (logs.length > 100) logs.length = 100;
    safeSet(KEYS.ACTIVITY_LOGS, logs);
  }

  // ================= DEMO RESET =================

  static resetToDemoData(): void {
    try {
      localStorage.removeItem(KEYS.USERS);
      localStorage.removeItem(KEYS.CURRENT_USER);
      localStorage.removeItem(KEYS.FOOD_ITEMS);
      localStorage.removeItem(KEYS.INGREDIENTS);
      localStorage.removeItem(KEYS.ORDERS);
      localStorage.removeItem(KEYS.TRANSACTIONS);
      localStorage.removeItem(KEYS.SETTINGS);
      localStorage.removeItem(KEYS.CART);
      localStorage.removeItem(KEYS.ACTIVITY_LOGS);
    } catch {}
  }
}
