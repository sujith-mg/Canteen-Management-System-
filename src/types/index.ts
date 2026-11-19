// src/types/index.ts
// Comprehensive Data Types for Campus Canteen Management System

export type UserRole = 'student' | 'admin' | 'kitchen';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  rollNo?: string;        // College Roll No for students (e.g. CS2024-042)
  department?: string;    // e.g. Computer Science & Engg
  phone?: string;
  walletBalance?: number; // In ₹
  avatarUrl?: string;
}

export type FoodCategory =
  | 'Breakfast'
  | 'Lunch'
  | 'Snacks'
  | 'Beverages'
  | 'Fast Food'
  | 'Bakery'
  | 'Desserts';

export interface RecipeIngredient {
  ingredientId: string;
  ingredientName: string;
  quantityRequired: number; // e.g. 150 (grams) or 100 (ml)
  unit: string;
}

export interface FoodItem {
  id: string;
  foodId: string;           // Formatted ID e.g. "FD-101"
  name: string;
  category: FoodCategory;
  description: string;
  imageUrl: string;
  price: number;            // Price in Indian Rupees (₹)
  availableQuantity: number;// Current sellable portions
  isAvailable: boolean;     // Available / Out of stock toggle
  isVeg: boolean;           // Veg or Non-Veg indicator
  isChefSpecial?: boolean;  // Featured/Today's Special
  prepTimeMinutes: number;  // Average preparation time in minutes
  calories?: number;
  recipe?: RecipeIngredient[]; // Ingredients required to make 1 portion
}

export interface Ingredient {
  id: string;
  name: string;
  category: string;         // e.g. 'Dairy', 'Grains', 'Vegetables', 'Spices', 'Beverages'
  availableQuantity: number;// Current physical stock
  unit: 'kg' | 'grams' | 'liters' | 'ml' | 'pcs' | 'packets';
  minStockLevel: number;    // Warning threshold for low-stock alert
  unitCost: number;         // Cost price in ₹
  supplierName: string;
  supplierContact?: string;
  lastRestockedDate: string;
}

export interface InventoryTransaction {
  id: string;
  ingredientId: string;
  ingredientName: string;
  type: 'stock_in' | 'stock_out_order' | 'stock_out_wastage' | 'adjustment';
  quantity: number;
  unit: string;
  referenceId?: string;     // e.g. Order ID if deducted by order, or PO #
  date: string;
  notes?: string;
  performedBy?: string;
}

export type OrderStatus =
  | 'Pending'    // Student placed order; awaiting admin acceptance
  | 'Accepted'   // Admin accepted order; sent to kitchen queue
  | 'Preparing'  // Kitchen staff started cooking/assembling
  | 'Ready'      // Food is ready on the counter; token called for pickup
  | 'Completed'  // Student collected food; ingredients deducted
  | 'Cancelled'; // Cancelled by student (if Pending) or rejected by admin

export type PaymentMethod = 'cash' | 'upi';
export type PaymentStatus = 'paid' | 'pending' | 'failed' | 'refunded';

export interface CartItem {
  foodItem: FoodItem;
  quantity: number;
  unitPrice: number;
  itemSubtotal: number;
}

export interface OrderItem {
  foodItemId: string;
  foodName: string;
  category: FoodCategory;
  imageUrl: string;
  price: number;
  quantity: number;
  subtotal: number;
  isVeg: boolean;
}

export interface Order {
  id: string;
  orderNumber: string;       // e.g. "ORD-2026-1042"
  tokenNumber: string;       // e.g. "T-42" for audio/screen calling
  studentId: string;
  studentName: string;
  studentRollNo: string;
  studentPhone?: string;
  items: OrderItem[];
  totalQuantity: number;
  itemSubtotal: number;
  taxAmount: number;         // 5% Canteen GST or Maintenance
  discountAmount: number;    // Any promo code applied
  grandTotal: number;        // Total in ₹
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  transactionRef?: string;   // UPI reference (e.g. UPI-TXN-89472)
  specialInstructions?: string;
  createdAt: string;         // ISO timestamp
  updatedAt: string;
  acceptedAt?: string;
  preparingAt?: string;
  readyAt?: string;
  completedAt?: string;
  cancelledAt?: string;
  cancelReason?: string;
}

export interface PaymentRecord {
  id: string;
  orderId: string;
  orderNumber: string;
  amount: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  transactionRef: string;
  studentName: string;
  timestamp: string;
}

export interface CanteenSettings {
  canteenName: string;
  campusName: string;
  location: string;
  contactNumber: string;
  email: string;
  openingTime: string;
  closingTime: string;
  taxRatePercent: number;    // default e.g. 5%
  upiId: string;             // e.g. "canteen@campuspay"
  upiMerchantName: string;
  allowCashOnCounter: boolean;
  allowUpiPayments: boolean;
  minOrderAmount: number;
  announcementBanner?: string;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  actor: string;
  role: UserRole;
  action: string;
  details: string;
}
