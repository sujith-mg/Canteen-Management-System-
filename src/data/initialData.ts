// src/data/initialData.ts
// Comprehensive sample data for Campus Canteen Management System

import {
  FoodItem,
  Ingredient,
  Order,
  User,
  CanteenSettings,
  InventoryTransaction
} from '../types';

export const INITIAL_USERS: User[] = [
  {
    id: 'usr-student-01',
    name: 'Rohan Sharma',
    email: 'rohan.sharma@campus.edu.in',
    role: 'student',
    rollNo: '22CS084',
    department: 'Computer Science & Engineering',
    phone: '+91 98765 43210',
    walletBalance: 450,
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'usr-student-02',
    name: 'Priya Patel',
    email: 'priya.patel@campus.edu.in',
    role: 'student',
    rollNo: '23EC019',
    department: 'Electronics & Communication',
    phone: '+91 98111 22334',
    walletBalance: 320,
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'usr-admin-01',
    name: 'Suresh Kumar (Canteen Manager)',
    email: 'admin@canteen.campus.edu.in',
    role: 'admin',
    department: 'Campus Hospitality Services',
    phone: '+91 94567 89012',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'usr-kitchen-01',
    name: 'Chef Rameshwar & Kitchen Crew',
    email: 'kitchen@canteen.campus.edu.in',
    role: 'kitchen',
    department: 'Canteen Kitchen Section A',
    phone: '+91 91234 56789',
    avatarUrl: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=150&q=80'
  }
];

export const INITIAL_INGREDIENTS: Ingredient[] = [
  {
    id: 'ing-01',
    name: 'Basmati Rice',
    category: 'Grains',
    availableQuantity: 42,
    unit: 'kg',
    minStockLevel: 15,
    unitCost: 85,
    supplierName: 'Shree Balaji Agro Mills',
    supplierContact: '+91 98220 11223',
    lastRestockedDate: '2026-11-15'
  },
  {
    id: 'ing-02',
    name: 'Dosa & Idli Batter',
    category: 'Grains',
    availableQuantity: 28,
    unit: 'kg',
    minStockLevel: 10,
    unitCost: 60,
    supplierName: 'South Indian Fresh Batter Co.',
    supplierContact: '+91 98330 44556',
    lastRestockedDate: '2026-11-18'
  },
  {
    id: 'ing-03',
    name: 'Fresh Cow Milk',
    category: 'Dairy',
    availableQuantity: 18, // LOW STOCK (min 20)
    unit: 'liters',
    minStockLevel: 25,
    unitCost: 62,
    supplierName: 'Amul Dairy Distributor',
    supplierContact: '+91 98440 77889',
    lastRestockedDate: '2026-11-18'
  },
  {
    id: 'ing-04',
    name: 'Fresh Malai Paneer',
    category: 'Dairy',
    availableQuantity: 14,
    unit: 'kg',
    minStockLevel: 8,
    unitCost: 360,
    supplierName: 'Amul Dairy Distributor',
    supplierContact: '+91 98440 77889',
    lastRestockedDate: '2026-11-17'
  },
  {
    id: 'ing-05',
    name: 'Farm Fresh Potatoes',
    category: 'Vegetables',
    availableQuantity: 65,
    unit: 'kg',
    minStockLevel: 20,
    unitCost: 28,
    supplierName: 'Kisan Mandi Traders',
    supplierContact: '+91 98550 33445',
    lastRestockedDate: '2026-11-16'
  },
  {
    id: 'ing-06',
    name: 'Red Onions',
    category: 'Vegetables',
    availableQuantity: 38,
    unit: 'kg',
    minStockLevel: 15,
    unitCost: 35,
    supplierName: 'Kisan Mandi Traders',
    supplierContact: '+91 98550 33445',
    lastRestockedDate: '2026-11-16'
  },
  {
    id: 'ing-07',
    name: 'Fresh Tomatoes',
    category: 'Vegetables',
    availableQuantity: 22,
    unit: 'kg',
    minStockLevel: 10,
    unitCost: 40,
    supplierName: 'Kisan Mandi Traders',
    supplierContact: '+91 98550 33445',
    lastRestockedDate: '2026-11-17'
  },
  {
    id: 'ing-08',
    name: 'Refined Sunflower Oil',
    category: 'Groceries',
    availableQuantity: 35,
    unit: 'liters',
    minStockLevel: 15,
    unitCost: 130,
    supplierName: 'Fortune Oil Distributors',
    supplierContact: '+91 98660 55667',
    lastRestockedDate: '2026-11-12'
  },
  {
    id: 'ing-09',
    name: 'Assam CTC Tea Leaves',
    category: 'Beverages',
    availableQuantity: 3.5, // LOW STOCK (min 5kg)
    unit: 'kg',
    minStockLevel: 5,
    unitCost: 340,
    supplierName: 'Wagh Bakri Wholesale',
    supplierContact: '+91 98770 66778',
    lastRestockedDate: '2026-11-10'
  },
  {
    id: 'ing-10',
    name: 'Arabica Coffee Powder',
    category: 'Beverages',
    availableQuantity: 6.2,
    unit: 'kg',
    minStockLevel: 3,
    unitCost: 650,
    supplierName: 'Bru & Nescafe Distributors',
    supplierContact: '+91 98880 77889',
    lastRestockedDate: '2026-11-14'
  },
  {
    id: 'ing-11',
    name: 'Refined Wheat Flour (Maida)',
    category: 'Grains',
    availableQuantity: 45,
    unit: 'kg',
    minStockLevel: 20,
    unitCost: 42,
    supplierName: 'Shree Balaji Agro Mills',
    supplierContact: '+91 98220 11223',
    lastRestockedDate: '2026-11-15'
  },
  {
    id: 'ing-12',
    name: 'Cheddar & Mozzarella Cheese',
    category: 'Dairy',
    availableQuantity: 4.8, // LOW STOCK (min 6kg)
    unit: 'kg',
    minStockLevel: 6,
    unitCost: 480,
    supplierName: 'Amul Dairy Distributor',
    supplierContact: '+91 98440 77889',
    lastRestockedDate: '2026-11-15'
  },
  {
    id: 'ing-13',
    name: 'Burger & Sandwich Buns/Breads',
    category: 'Bakery',
    availableQuantity: 40,
    unit: 'packets',
    minStockLevel: 15,
    unitCost: 35,
    supplierName: 'Modern Bread & Buns',
    supplierContact: '+91 98990 88990',
    lastRestockedDate: '2026-11-18'
  },
  {
    id: 'ing-14',
    name: 'Refined Sugar',
    category: 'Groceries',
    availableQuantity: 30,
    unit: 'kg',
    minStockLevel: 12,
    unitCost: 44,
    supplierName: 'Shree Balaji Agro Mills',
    supplierContact: '+91 98220 11223',
    lastRestockedDate: '2026-11-15'
  },
  {
    id: 'ing-15',
    name: 'Salted Table Butter',
    category: 'Dairy',
    availableQuantity: 12,
    unit: 'kg',
    minStockLevel: 5,
    unitCost: 520,
    supplierName: 'Amul Dairy Distributor',
    supplierContact: '+91 98440 77889',
    lastRestockedDate: '2026-11-16'
  }
];

export const INITIAL_FOOD_ITEMS: FoodItem[] = [
  // --- BREAKFAST ---
  {
    id: 'fd-01',
    foodId: 'FD-101',
    name: 'Crispy Masala Dosa',
    category: 'Breakfast',
    description: 'Golden-crisp crepe stuffed with spiced potato masala, served with coconut chutney & piping hot sambar.',
    imageUrl: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80',
    price: 60,
    availableQuantity: 45,
    isAvailable: true,
    isVeg: true,
    isChefSpecial: true,
    prepTimeMinutes: 8,
    calories: 320,
    recipe: [
      { ingredientId: 'ing-02', ingredientName: 'Dosa & Idli Batter', quantityRequired: 0.15, unit: 'kg' },
      { ingredientId: 'ing-05', ingredientName: 'Farm Fresh Potatoes', quantityRequired: 0.08, unit: 'kg' },
      { ingredientId: 'ing-08', ingredientName: 'Refined Sunflower Oil', quantityRequired: 0.02, unit: 'liters' }
    ]
  },
  {
    id: 'fd-02',
    foodId: 'FD-102',
    name: 'Steamed Idli Vada Combo',
    category: 'Breakfast',
    description: '2 fluffy steamed rice cakes + 1 crunchy medu vada served with freshly grated coconut chutney and drumstick sambar.',
    imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80',
    price: 50,
    availableQuantity: 35,
    isAvailable: true,
    isVeg: true,
    prepTimeMinutes: 5,
    calories: 280,
    recipe: [
      { ingredientId: 'ing-02', ingredientName: 'Dosa & Idli Batter', quantityRequired: 0.18, unit: 'kg' },
      { ingredientId: 'ing-08', ingredientName: 'Refined Sunflower Oil', quantityRequired: 0.02, unit: 'liters' }
    ]
  },
  {
    id: 'fd-03',
    foodId: 'FD-103',
    name: 'Delhi Style Chole Bhature',
    category: 'Breakfast',
    description: 'Two fluffy golden bhaturas paired with authentic Punjabi spiced chickpeas, pickled onions, and green chili.',
    imageUrl: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80',
    price: 80,
    availableQuantity: 28,
    isAvailable: true,
    isVeg: true,
    isChefSpecial: true,
    prepTimeMinutes: 10,
    calories: 550,
    recipe: [
      { ingredientId: 'ing-11', ingredientName: 'Refined Wheat Flour (Maida)', quantityRequired: 0.15, unit: 'kg' },
      { ingredientId: 'ing-06', ingredientName: 'Red Onions', quantityRequired: 0.05, unit: 'kg' },
      { ingredientId: 'ing-07', ingredientName: 'Fresh Tomatoes', quantityRequired: 0.06, unit: 'kg' },
      { ingredientId: 'ing-08', ingredientName: 'Refined Sunflower Oil', quantityRequired: 0.04, unit: 'liters' }
    ]
  },
  {
    id: 'fd-04',
    foodId: 'FD-104',
    name: 'Indori Kanda Poha',
    category: 'Breakfast',
    description: 'Flattened rice tempered with mustard seeds, turmeric, crunchy roasted peanuts, coriander, and fresh lemon.',
    imageUrl: 'https://images.unsplash.com/photo-1630409346824-4f0e7b080087?auto=format&fit=crop&w=600&q=80',
    price: 35,
    availableQuantity: 40,
    isAvailable: true,
    isVeg: true,
    prepTimeMinutes: 4,
    calories: 210,
    recipe: [
      { ingredientId: 'ing-06', ingredientName: 'Red Onions', quantityRequired: 0.04, unit: 'kg' },
      { ingredientId: 'ing-08', ingredientName: 'Refined Sunflower Oil', quantityRequired: 0.015, unit: 'liters' }
    ]
  },
  {
    id: 'fd-05',
    foodId: 'FD-105',
    name: 'Amritsari Aloo Paratha with Curd',
    category: 'Breakfast',
    description: 'Whole wheat flatbread stuffed with spiced crushed potatoes, served with fresh curd and spicy green mint chutney.',
    imageUrl: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80',
    price: 55,
    availableQuantity: 30,
    isAvailable: true,
    isVeg: true,
    prepTimeMinutes: 8,
    calories: 340,
    recipe: [
      { ingredientId: 'ing-05', ingredientName: 'Farm Fresh Potatoes', quantityRequired: 0.1, unit: 'kg' },
      { ingredientId: 'ing-11', ingredientName: 'Refined Wheat Flour (Maida)', quantityRequired: 0.1, unit: 'kg' },
      { ingredientId: 'ing-15', ingredientName: 'Salted Table Butter', quantityRequired: 0.015, unit: 'kg' }
    ]
  },

  // --- LUNCH ---
  {
    id: 'fd-06',
    foodId: 'FD-201',
    name: 'Special Campus Deluxe Thali',
    category: 'Lunch',
    description: 'Complete wholesome meal: Paneer curry, Dal Tadka, Seasonal Sabzi, Steamed Rice, 2 Butter Rotis, Curd, Salad & Sweet.',
    imageUrl: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=600&q=80',
    price: 110,
    availableQuantity: 50,
    isAvailable: true,
    isVeg: true,
    isChefSpecial: true,
    prepTimeMinutes: 5,
    calories: 680,
    recipe: [
      { ingredientId: 'ing-01', ingredientName: 'Basmati Rice', quantityRequired: 0.12, unit: 'kg' },
      { ingredientId: 'ing-04', ingredientName: 'Fresh Malai Paneer', quantityRequired: 0.05, unit: 'kg' },
      { ingredientId: 'ing-06', ingredientName: 'Red Onions', quantityRequired: 0.05, unit: 'kg' },
      { ingredientId: 'ing-07', ingredientName: 'Fresh Tomatoes', quantityRequired: 0.06, unit: 'kg' }
    ]
  },
  {
    id: 'fd-07',
    foodId: 'FD-202',
    name: 'Hyderabadi Veg Dum Biryani',
    category: 'Lunch',
    description: 'Fragrant long-grain basmati rice cooked on dum with marinated vegetables, mint, caramelized onions, served with cooling raita.',
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
    price: 95,
    availableQuantity: 40,
    isAvailable: true,
    isVeg: true,
    prepTimeMinutes: 6,
    calories: 520,
    recipe: [
      { ingredientId: 'ing-01', ingredientName: 'Basmati Rice', quantityRequired: 0.15, unit: 'kg' },
      { ingredientId: 'ing-04', ingredientName: 'Fresh Malai Paneer', quantityRequired: 0.04, unit: 'kg' },
      { ingredientId: 'ing-06', ingredientName: 'Red Onions', quantityRequired: 0.05, unit: 'kg' }
    ]
  },
  {
    id: 'fd-08',
    foodId: 'FD-203',
    name: 'Paneer Butter Masala with 2 Naan',
    category: 'Lunch',
    description: 'Cottage cheese cubes simmered in a rich, buttery tomato gravy spiced with aromatic garam masala, served with 2 warm butter naans.',
    imageUrl: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80',
    price: 120,
    availableQuantity: 32,
    isAvailable: true,
    isVeg: true,
    prepTimeMinutes: 10,
    calories: 610,
    recipe: [
      { ingredientId: 'ing-04', ingredientName: 'Fresh Malai Paneer', quantityRequired: 0.12, unit: 'kg' },
      { ingredientId: 'ing-07', ingredientName: 'Fresh Tomatoes', quantityRequired: 0.1, unit: 'kg' },
      { ingredientId: 'ing-15', ingredientName: 'Salted Table Butter', quantityRequired: 0.03, unit: 'kg' },
      { ingredientId: 'ing-11', ingredientName: 'Refined Wheat Flour (Maida)', quantityRequired: 0.12, unit: 'kg' }
    ]
  },
  {
    id: 'fd-09',
    foodId: 'FD-204',
    name: 'Homestyle Rajma Chawal Bowl',
    category: 'Lunch',
    description: 'Tender red kidney beans slow-simmered in rich tomato gravy over steaming basmati rice with crunchy onion rings.',
    imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
    price: 70,
    availableQuantity: 35,
    isAvailable: true,
    isVeg: true,
    prepTimeMinutes: 4,
    calories: 440,
    recipe: [
      { ingredientId: 'ing-01', ingredientName: 'Basmati Rice', quantityRequired: 0.15, unit: 'kg' },
      { ingredientId: 'ing-06', ingredientName: 'Red Onions', quantityRequired: 0.04, unit: 'kg' },
      { ingredientId: 'ing-07', ingredientName: 'Fresh Tomatoes', quantityRequired: 0.06, unit: 'kg' }
    ]
  },

  // --- SNACKS ---
  {
    id: 'fd-10',
    foodId: 'FD-301',
    name: 'Hot Punjabi Samosa (Plate of 2)',
    category: 'Snacks',
    description: 'Crisp pastry triangles stuffed with spiced potato and green peas mash, served with sweet tamarind & mint-coriander chutneys.',
    imageUrl: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80',
    price: 30,
    availableQuantity: 60,
    isAvailable: true,
    isVeg: true,
    isChefSpecial: true,
    prepTimeMinutes: 3,
    calories: 260,
    recipe: [
      { ingredientId: 'ing-11', ingredientName: 'Refined Wheat Flour (Maida)', quantityRequired: 0.08, unit: 'kg' },
      { ingredientId: 'ing-05', ingredientName: 'Farm Fresh Potatoes', quantityRequired: 0.1, unit: 'kg' },
      { ingredientId: 'ing-08', ingredientName: 'Refined Sunflower Oil', quantityRequired: 0.03, unit: 'liters' }
    ]
  },
  {
    id: 'fd-11',
    foodId: 'FD-302',
    name: 'Butter Pav Bhaji (2 Pavs)',
    category: 'Snacks',
    description: 'Mashed spiced mixed vegetables cooked in dollops of butter, served with two golden toasted pav buns, lemon wedge & chopped onions.',
    imageUrl: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=600&q=80',
    price: 65,
    availableQuantity: 38,
    isAvailable: true,
    isVeg: true,
    prepTimeMinutes: 7,
    calories: 420,
    recipe: [
      { ingredientId: 'ing-05', ingredientName: 'Farm Fresh Potatoes', quantityRequired: 0.1, unit: 'kg' },
      { ingredientId: 'ing-07', ingredientName: 'Fresh Tomatoes', quantityRequired: 0.08, unit: 'kg' },
      { ingredientId: 'ing-15', ingredientName: 'Salted Table Butter', quantityRequired: 0.025, unit: 'kg' },
      { ingredientId: 'ing-13', ingredientName: 'Burger & Sandwich Buns/Breads', quantityRequired: 1, unit: 'packets' }
    ]
  },
  {
    id: 'fd-12',
    foodId: 'FD-303',
    name: 'Crispy Veg Spring Rolls (4 pcs)',
    category: 'Snacks',
    description: 'Crispy wonton wrappers loaded with stir-fried cabbage, carrots, bell peppers, served with spicy schezwan dipping sauce.',
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
    price: 55,
    availableQuantity: 25,
    isAvailable: true,
    isVeg: true,
    prepTimeMinutes: 6,
    calories: 290,
    recipe: [
      { ingredientId: 'ing-11', ingredientName: 'Refined Wheat Flour (Maida)', quantityRequired: 0.06, unit: 'kg' },
      { ingredientId: 'ing-08', ingredientName: 'Refined Sunflower Oil', quantityRequired: 0.03, unit: 'liters' }
    ]
  },
  {
    id: 'fd-13',
    foodId: 'FD-304',
    name: 'Crunchy French Fries (Salted)',
    category: 'Snacks',
    description: 'Golden, crispy potato fries tossed in sea salt, served with tangy tomato ketchup and creamy mayo.',
    imageUrl: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=600&q=80',
    price: 45,
    availableQuantity: 40,
    isAvailable: true,
    isVeg: true,
    prepTimeMinutes: 5,
    calories: 310,
    recipe: [
      { ingredientId: 'ing-05', ingredientName: 'Farm Fresh Potatoes', quantityRequired: 0.15, unit: 'kg' },
      { ingredientId: 'ing-08', ingredientName: 'Refined Sunflower Oil', quantityRequired: 0.03, unit: 'liters' }
    ]
  },

  // --- BEVERAGES ---
  {
    id: 'fd-14',
    foodId: 'FD-401',
    name: 'Special Cutting Masala Chai',
    category: 'Beverages',
    description: 'Strong Assam CTC tea brewed with fresh ginger, crushed green cardamom, cloves, cinnamon, and whole cow milk.',
    imageUrl: 'https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?auto=format&fit=crop&w=600&q=80',
    price: 15,
    availableQuantity: 80,
    isAvailable: true,
    isVeg: true,
    isChefSpecial: true,
    prepTimeMinutes: 3,
    calories: 85,
    recipe: [
      { ingredientId: 'ing-03', ingredientName: 'Fresh Cow Milk', quantityRequired: 0.1, unit: 'liters' },
      { ingredientId: 'ing-09', ingredientName: 'Assam CTC Tea Leaves', quantityRequired: 0.01, unit: 'kg' },
      { ingredientId: 'ing-14', ingredientName: 'Refined Sugar', quantityRequired: 0.012, unit: 'kg' }
    ]
  },
  {
    id: 'fd-15',
    foodId: 'FD-402',
    name: 'South Indian Filter Coffee',
    category: 'Beverages',
    description: 'Traditional decoction brewed from dark roasted chicory coffee beans, frothed with hot rich milk in a dabarah.',
    imageUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
    price: 25,
    availableQuantity: 50,
    isAvailable: true,
    isVeg: true,
    prepTimeMinutes: 4,
    calories: 110,
    recipe: [
      { ingredientId: 'ing-03', ingredientName: 'Fresh Cow Milk', quantityRequired: 0.12, unit: 'liters' },
      { ingredientId: 'ing-10', ingredientName: 'Arabica Coffee Powder', quantityRequired: 0.015, unit: 'kg' },
      { ingredientId: 'ing-14', ingredientName: 'Refined Sugar', quantityRequired: 0.012, unit: 'kg' }
    ]
  },
  {
    id: 'fd-16',
    foodId: 'FD-403',
    name: 'Thick Cold Coffee with Vanilla Ice Cream',
    category: 'Beverages',
    description: 'Creamy blended chilled espresso milkshake crowned with a scoop of Madagascar vanilla ice cream and chocolate syrup.',
    imageUrl: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80',
    price: 60,
    availableQuantity: 35,
    isAvailable: true,
    isVeg: true,
    isChefSpecial: true,
    prepTimeMinutes: 5,
    calories: 290,
    recipe: [
      { ingredientId: 'ing-03', ingredientName: 'Fresh Cow Milk', quantityRequired: 0.2, unit: 'liters' },
      { ingredientId: 'ing-10', ingredientName: 'Arabica Coffee Powder', quantityRequired: 0.015, unit: 'kg' },
      { ingredientId: 'ing-14', ingredientName: 'Refined Sugar', quantityRequired: 0.02, unit: 'kg' }
    ]
  },
  {
    id: 'fd-17',
    foodId: 'FD-404',
    name: 'Sweet Alphonso Mango Lassi',
    category: 'Beverages',
    description: 'Chilled thick yogurt smoothie blended with ripe Alphonso mango pulp, garnished with slivered almonds and pistachios.',
    imageUrl: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80',
    price: 45,
    availableQuantity: 30,
    isAvailable: true,
    isVeg: true,
    prepTimeMinutes: 4,
    calories: 220,
    recipe: [
      { ingredientId: 'ing-03', ingredientName: 'Fresh Cow Milk', quantityRequired: 0.15, unit: 'liters' },
      { ingredientId: 'ing-14', ingredientName: 'Refined Sugar', quantityRequired: 0.015, unit: 'kg' }
    ]
  },
  {
    id: 'fd-18',
    foodId: 'FD-405',
    name: 'Fresh Nimbu Masala Soda',
    category: 'Beverages',
    description: 'Zesty freshly squeezed lime juice fizzed with carbonated soda water, black salt, and roasted cumin masala.',
    imageUrl: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80',
    price: 30,
    availableQuantity: 40,
    isAvailable: true,
    isVeg: true,
    prepTimeMinutes: 3,
    calories: 60,
    recipe: [
      { ingredientId: 'ing-14', ingredientName: 'Refined Sugar', quantityRequired: 0.01, unit: 'kg' }
    ]
  },

  // --- FAST FOOD ---
  {
    id: 'fd-19',
    foodId: 'FD-501',
    name: 'Crispy Veg Cheese Burger',
    category: 'Fast Food',
    description: 'Spiced herb potato-pea patty layered with melted cheddar cheese slice, fresh lettuce, tomatoes & secret burger sauce in a sesame bun.',
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
    price: 70,
    availableQuantity: 30,
    isAvailable: true,
    isVeg: true,
    isChefSpecial: true,
    prepTimeMinutes: 8,
    calories: 410,
    recipe: [
      { ingredientId: 'ing-13', ingredientName: 'Burger & Sandwich Buns/Breads', quantityRequired: 1, unit: 'packets' },
      { ingredientId: 'ing-12', ingredientName: 'Cheddar & Mozzarella Cheese', quantityRequired: 0.025, unit: 'kg' },
      { ingredientId: 'ing-05', ingredientName: 'Farm Fresh Potatoes', quantityRequired: 0.06, unit: 'kg' }
    ]
  },
  {
    id: 'fd-20',
    foodId: 'FD-502',
    name: 'Grilled Paneer Tikka Wrap',
    category: 'Fast Food',
    description: 'Tandoori-marinated paneer chunks grilled to perfection, rolled in a flaky tortilla with mint mayo, capsicum, and crunchy onions.',
    imageUrl: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80',
    price: 85,
    availableQuantity: 25,
    isAvailable: true,
    isVeg: true,
    prepTimeMinutes: 9,
    calories: 390,
    recipe: [
      { ingredientId: 'ing-04', ingredientName: 'Fresh Malai Paneer', quantityRequired: 0.08, unit: 'kg' },
      { ingredientId: 'ing-11', ingredientName: 'Refined Wheat Flour (Maida)', quantityRequired: 0.08, unit: 'kg' },
      { ingredientId: 'ing-06', ingredientName: 'Red Onions', quantityRequired: 0.03, unit: 'kg' }
    ]
  },
  {
    id: 'fd-21',
    foodId: 'FD-503',
    name: 'Bombay Grilled Veg Cheese Sandwich',
    category: 'Fast Food',
    description: 'Triple-decker bread stuffed with sliced potatoes, cucumber, tomatoes, beetroots, cheese, spicy mint chutney, grilled with butter.',
    imageUrl: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80',
    price: 60,
    availableQuantity: 35,
    isAvailable: true,
    isVeg: true,
    prepTimeMinutes: 6,
    calories: 350,
    recipe: [
      { ingredientId: 'ing-13', ingredientName: 'Burger & Sandwich Buns/Breads', quantityRequired: 1, unit: 'packets' },
      { ingredientId: 'ing-12', ingredientName: 'Cheddar & Mozzarella Cheese', quantityRequired: 0.02, unit: 'kg' },
      { ingredientId: 'ing-15', ingredientName: 'Salted Table Butter', quantityRequired: 0.015, unit: 'kg' }
    ]
  },
  {
    id: 'fd-22',
    foodId: 'FD-504',
    name: 'College Special Double Cheese Maggi',
    category: 'Fast Food',
    description: 'Nostalgic 2-minute instant noodles cooked with chopped onions, tomatoes, green chillies, topped with double grated cheese.',
    imageUrl: 'https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&w=600&q=80',
    price: 50,
    availableQuantity: 45,
    isAvailable: true,
    isVeg: true,
    prepTimeMinutes: 5,
    calories: 320,
    recipe: [
      { ingredientId: 'ing-12', ingredientName: 'Cheddar & Mozzarella Cheese', quantityRequired: 0.03, unit: 'kg' },
      { ingredientId: 'ing-06', ingredientName: 'Red Onions', quantityRequired: 0.02, unit: 'kg' },
      { ingredientId: 'ing-07', ingredientName: 'Fresh Tomatoes', quantityRequired: 0.02, unit: 'kg' }
    ]
  },

  // --- BAKERY ---
  {
    id: 'fd-23',
    foodId: 'FD-601',
    name: 'Bakery Fresh Veg Puff',
    category: 'Bakery',
    description: 'Golden flaky layered pastry crust packed with spicy diced potatoes, green peas, carrots, and Indian spices.',
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
    price: 25,
    availableQuantity: 40,
    isAvailable: true,
    isVeg: true,
    prepTimeMinutes: 2,
    calories: 220,
    recipe: [
      { ingredientId: 'ing-11', ingredientName: 'Refined Wheat Flour (Maida)', quantityRequired: 0.05, unit: 'kg' },
      { ingredientId: 'ing-05', ingredientName: 'Farm Fresh Potatoes', quantityRequired: 0.04, unit: 'kg' }
    ]
  },
  {
    id: 'fd-24',
    foodId: 'FD-602',
    name: 'Spicy Paneer Tikka Puff',
    category: 'Bakery',
    description: 'Crisp laminated puff pastry envelope loaded with marinated spicy paneer tikka cubes and capsicum.',
    imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80',
    price: 35,
    availableQuantity: 30,
    isAvailable: true,
    isVeg: true,
    prepTimeMinutes: 2,
    calories: 270,
    recipe: [
      { ingredientId: 'ing-11', ingredientName: 'Refined Wheat Flour (Maida)', quantityRequired: 0.05, unit: 'kg' },
      { ingredientId: 'ing-04', ingredientName: 'Fresh Malai Paneer', quantityRequired: 0.03, unit: 'kg' }
    ]
  },
  {
    id: 'fd-25',
    foodId: 'FD-603',
    name: 'Chocolate Walnut Brownie',
    category: 'Bakery',
    description: 'Decadent fudge brownie loaded with dark Belgian cocoa chunks and roasted California walnut bits.',
    imageUrl: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
    price: 50,
    availableQuantity: 20,
    isAvailable: true,
    isVeg: true,
    prepTimeMinutes: 2,
    calories: 310,
    recipe: [
      { ingredientId: 'ing-11', ingredientName: 'Refined Wheat Flour (Maida)', quantityRequired: 0.04, unit: 'kg' },
      { ingredientId: 'ing-14', ingredientName: 'Refined Sugar', quantityRequired: 0.03, unit: 'kg' },
      { ingredientId: 'ing-15', ingredientName: 'Salted Table Butter', quantityRequired: 0.02, unit: 'kg' }
    ]
  },

  // --- DESSERTS ---
  {
    id: 'fd-26',
    foodId: 'FD-701',
    name: 'Hot Gulab Jamun (Plate of 2)',
    category: 'Desserts',
    description: 'Soft melt-in-the-mouth milk solid dumplings fried to deep mahogany, steeped in warm saffron-cardamom sugar syrup.',
    imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80',
    price: 40,
    availableQuantity: 35,
    isAvailable: true,
    isVeg: true,
    prepTimeMinutes: 2,
    calories: 280,
    recipe: [
      { ingredientId: 'ing-03', ingredientName: 'Fresh Cow Milk', quantityRequired: 0.08, unit: 'liters' },
      { ingredientId: 'ing-14', ingredientName: 'Refined Sugar', quantityRequired: 0.05, unit: 'kg' }
    ]
  },
  {
    id: 'fd-27',
    foodId: 'FD-702',
    name: 'Warm Choco Lava Cake',
    category: 'Desserts',
    description: 'Single-serving moist chocolate sponge cake oozing with molten dark chocolate center, dusted with icing sugar.',
    imageUrl: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
    price: 65,
    availableQuantity: 18,
    isAvailable: true,
    isVeg: true,
    prepTimeMinutes: 4,
    calories: 340,
    recipe: [
      { ingredientId: 'ing-11', ingredientName: 'Refined Wheat Flour (Maida)', quantityRequired: 0.05, unit: 'kg' },
      { ingredientId: 'ing-14', ingredientName: 'Refined Sugar', quantityRequired: 0.03, unit: 'kg' },
      { ingredientId: 'ing-15', ingredientName: 'Salted Table Butter', quantityRequired: 0.02, unit: 'kg' }
    ]
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-101',
    orderNumber: 'ORD-2026-1041',
    tokenNumber: 'T-101',
    studentId: 'usr-student-01',
    studentName: 'Rohan Sharma',
    studentRollNo: '22CS084',
    studentPhone: '+91 98765 43210',
    items: [
      {
        foodItemId: 'fd-01',
        foodName: 'Crispy Masala Dosa',
        category: 'Breakfast',
        imageUrl: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80',
        price: 60,
        quantity: 1,
        subtotal: 60,
        isVeg: true
      },
      {
        foodItemId: 'fd-14',
        foodName: 'Special Cutting Masala Chai',
        category: 'Beverages',
        imageUrl: 'https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?auto=format&fit=crop&w=600&q=80',
        price: 15,
        quantity: 2,
        subtotal: 30,
        isVeg: true
      }
    ],
    totalQuantity: 3,
    itemSubtotal: 90,
    taxAmount: 4.5,
    discountAmount: 0,
    grandTotal: 94.5,
    status: 'Ready',
    paymentMethod: 'upi',
    paymentStatus: 'paid',
    transactionRef: 'UPI-TXN-8923419',
    specialInstructions: 'Please make chai extra hot and less sweet',
    createdAt: new Date(Date.now() - 18 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 3 * 60 * 1000).toISOString(),
    acceptedAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    preparingAt: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
    readyAt: new Date(Date.now() - 3 * 60 * 1000).toISOString()
  },
  {
    id: 'ord-102',
    orderNumber: 'ORD-2026-1042',
    tokenNumber: 'T-102',
    studentId: 'usr-student-02',
    studentName: 'Priya Patel',
    studentRollNo: '23EC019',
    studentPhone: '+91 98111 22334',
    items: [
      {
        foodItemId: 'fd-19',
        foodName: 'Crispy Veg Cheese Burger',
        category: 'Fast Food',
        imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
        price: 70,
        quantity: 1,
        subtotal: 70,
        isVeg: true
      },
      {
        foodItemId: 'fd-16',
        foodName: 'Thick Cold Coffee with Vanilla Ice Cream',
        category: 'Beverages',
        imageUrl: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80',
        price: 60,
        quantity: 1,
        subtotal: 60,
        isVeg: true
      }
    ],
    totalQuantity: 2,
    itemSubtotal: 130,
    taxAmount: 6.5,
    discountAmount: 10,
    grandTotal: 126.5,
    status: 'Preparing',
    paymentMethod: 'cash',
    paymentStatus: 'paid',
    specialInstructions: 'Extra cheese on burger if possible',
    createdAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    acceptedAt: new Date(Date.now() - 8 * 60 * 1000).toISOString(),
    preparingAt: new Date(Date.now() - 5 * 60 * 1000).toISOString()
  },
  {
    id: 'ord-103',
    orderNumber: 'ORD-2026-1043',
    tokenNumber: 'T-103',
    studentId: 'usr-student-01',
    studentName: 'Rohan Sharma',
    studentRollNo: '22CS084',
    studentPhone: '+91 98765 43210',
    items: [
      {
        foodItemId: 'fd-06',
        foodName: 'Special Campus Deluxe Thali',
        category: 'Lunch',
        imageUrl: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=600&q=80',
        price: 110,
        quantity: 1,
        subtotal: 110,
        isVeg: true
      }
    ],
    totalQuantity: 1,
    itemSubtotal: 110,
    taxAmount: 5.5,
    discountAmount: 0,
    grandTotal: 115.5,
    status: 'Pending',
    paymentMethod: 'upi',
    paymentStatus: 'paid',
    transactionRef: 'UPI-TXN-9102482',
    createdAt: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 60 * 1000).toISOString()
  },
  {
    id: 'ord-104',
    orderNumber: 'ORD-2026-1039',
    tokenNumber: 'T-098',
    studentId: 'usr-student-02',
    studentName: 'Priya Patel',
    studentRollNo: '23EC019',
    studentPhone: '+91 98111 22334',
    items: [
      {
        foodItemId: 'fd-10',
        foodName: 'Hot Punjabi Samosa (Plate of 2)',
        category: 'Snacks',
        imageUrl: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80',
        price: 30,
        quantity: 2,
        subtotal: 60,
        isVeg: true
      },
      {
        foodItemId: 'fd-14',
        foodName: 'Special Cutting Masala Chai',
        category: 'Beverages',
        imageUrl: 'https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?auto=format&fit=crop&w=600&q=80',
        price: 15,
        quantity: 2,
        subtotal: 30,
        isVeg: true
      }
    ],
    totalQuantity: 4,
    itemSubtotal: 90,
    taxAmount: 4.5,
    discountAmount: 0,
    grandTotal: 94.5,
    status: 'Completed',
    paymentMethod: 'cash',
    paymentStatus: 'paid',
    createdAt: new Date(Date.now() - 55 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 35 * 60 * 1000).toISOString(),
    acceptedAt: new Date(Date.now() - 50 * 60 * 1000).toISOString(),
    preparingAt: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    readyAt: new Date(Date.now() - 40 * 60 * 1000).toISOString(),
    completedAt: new Date(Date.now() - 35 * 60 * 1000).toISOString()
  },
  {
    id: 'ord-105',
    orderNumber: 'ORD-2026-1035',
    tokenNumber: 'T-092',
    studentId: 'usr-student-01',
    studentName: 'Rohan Sharma',
    studentRollNo: '22CS084',
    items: [
      {
        foodItemId: 'fd-08',
        foodName: 'Paneer Butter Masala with 2 Naan',
        category: 'Lunch',
        imageUrl: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80',
        price: 120,
        quantity: 2,
        subtotal: 240,
        isVeg: true
      },
      {
        foodItemId: 'fd-26',
        foodName: 'Hot Gulab Jamun (Plate of 2)',
        category: 'Desserts',
        imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80',
        price: 40,
        quantity: 1,
        subtotal: 40,
        isVeg: true
      }
    ],
    totalQuantity: 3,
    itemSubtotal: 280,
    taxAmount: 14,
    discountAmount: 20,
    grandTotal: 274,
    status: 'Completed',
    paymentMethod: 'upi',
    paymentStatus: 'paid',
    transactionRef: 'UPI-TXN-7731902',
    createdAt: new Date(Date.now() - 110 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 85 * 60 * 1000).toISOString(),
    completedAt: new Date(Date.now() - 85 * 60 * 1000).toISOString()
  }
];

export const INITIAL_INVENTORY_TRANSACTIONS: InventoryTransaction[] = [
  {
    id: 'tx-01',
    ingredientId: 'ing-01',
    ingredientName: 'Basmati Rice',
    type: 'stock_in',
    quantity: 50,
    unit: 'kg',
    referenceId: 'PO-2026-041',
    date: '2026-11-15T10:30:00Z',
    notes: 'Weekly bulk grains restock from Shree Balaji Agro',
    performedBy: 'Suresh Kumar'
  },
  {
    id: 'tx-02',
    ingredientId: 'ing-03',
    ingredientName: 'Fresh Cow Milk',
    type: 'stock_in',
    quantity: 30,
    unit: 'liters',
    referenceId: 'PO-2026-048',
    date: '2026-11-18T07:15:00Z',
    notes: 'Morning fresh dairy delivery',
    performedBy: 'Chef Rameshwar'
  },
  {
    id: 'tx-03',
    ingredientId: 'ing-04',
    ingredientName: 'Fresh Malai Paneer',
    type: 'stock_out_order',
    quantity: 0.24,
    unit: 'kg',
    referenceId: 'ORD-2026-1035',
    date: '2026-11-19T07:55:00Z',
    notes: 'Auto recipe deduction for completed order',
    performedBy: 'System Auto-Recipe'
  }
];

export const INITIAL_SETTINGS: CanteenSettings = {
  canteenName: 'CAMPUS CANTEEN',
  campusName: 'Indian Institute of Technology & Science',
  location: 'Student Activity Centre (SAC), Ground Floor, Central Campus',
  contactNumber: '+91 98765 00000',
  email: 'canteen@campus.edu.in',
  openingTime: '08:00 AM',
  closingTime: '10:00 PM',
  taxRatePercent: 5,
  upiId: 'canteen@campuspay',
  upiMerchantName: 'IIT Campus Canteen Food Services',
  allowCashOnCounter: true,
  allowUpiPayments: true,
  minOrderAmount: 10,
  announcementBanner: 'Welcome to Campus Canteen! Fresh, hygienic meals prepared hot & fresh. Use coupon STUDENT10 for 10% off!'
};
