// src/App.tsx
// CAMPUS CANTEEN – Smart Canteen Management System

import React, { useState, useEffect, useCallback } from 'react';
import {
  User,
  UserRole,
  FoodItem,
  Ingredient,
  Order,
  OrderStatus,
  CartItem,
  CanteenSettings
} from './types';
import { StorageService } from './services/storageService';
import { Header } from './components/layout/Header';
import { Sidebar, NavItem } from './components/layout/Sidebar';

// Student Views
import { StudentMenuView } from './components/student/StudentMenuView';
import { StudentCartModal } from './components/student/StudentCartModal';
import { StudentCheckoutModal } from './components/student/StudentCheckoutModal';
import { LiveOrderTracker } from './components/student/LiveOrderTracker';
import { OrderHistoryView } from './components/student/OrderHistoryView';

// Admin Views
import { AdminDashboard } from './components/admin/AdminDashboard';
import { MenuManagement } from './components/admin/MenuManagement';
import { OrderManagement } from './components/admin/OrderManagement';
import { InventoryManagement } from './components/admin/InventoryManagement';
import { RecipeManagement } from './components/admin/RecipeManagement';
import { ReportsAnalytics } from './components/admin/ReportsAnalytics';
import { CanteenSettingsView } from './components/admin/CanteenSettingsView';

// Kitchen Views
import { KitchenDisplaySystem } from './components/kitchen/KitchenDisplaySystem';

// Auth Modal
import { AuthModal } from './components/auth/AuthModal';

export default function App() {
  // Core Application State
  const [currentUser, setCurrentUser] = useState<User>(StorageService.getCurrentUser());
  const [allUsers, setAllUsers] = useState<User[]>(StorageService.getUsers());
  const [foodItems, setFoodItems] = useState<FoodItem[]>(StorageService.getFoodItems());
  const [ingredients, setIngredients] = useState<Ingredient[]>(StorageService.getIngredients());
  const [orders, setOrders] = useState<Order[]>(StorageService.getOrders());
  const [transactions, setTransactions] = useState(StorageService.getInventoryTransactions());
  const [settings, setSettings] = useState<CanteenSettings>(StorageService.getSettings());
  const [cart, setCart] = useState<CartItem[]>(StorageService.getCart());

  // Navigation State
  const [currentTab, setCurrentTab] = useState<NavItem>(() => {
    const user = StorageService.getCurrentUser();
    if (user.role === 'admin') return 'admin_dashboard';
    if (user.role === 'kitchen') return 'kitchen_kds';
    return 'student_menu';
  });

  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  // Modals State
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);
  const [checkoutSpecialNote, setCheckoutSpecialNote] = useState<string>('');

  // Reload state from persistent storage
  const refreshAllData = useCallback(() => {
    setCurrentUser(StorageService.getCurrentUser());
    setAllUsers(StorageService.getUsers());
    setFoodItems(StorageService.getFoodItems());
    setIngredients(StorageService.getIngredients());
    setOrders(StorageService.getOrders());
    setTransactions(StorageService.getInventoryTransactions());
    setSettings(StorageService.getSettings());
    setCart(StorageService.getCart());
  }, []);

  // Multi-tab sync
  useEffect(() => {
    const handleStorageChange = () => refreshAllData();
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [refreshAllData]);

  // When active role changes, update tab automatically if needed
  const handleSwitchRole = (role: UserRole) => {
    const updatedUser = StorageService.switchRole(role);
    setCurrentUser(updatedUser);
    if (role === 'admin') {
      setCurrentTab('admin_dashboard');
    } else if (role === 'kitchen') {
      setCurrentTab('kitchen_kds');
    } else {
      setCurrentTab('student_menu');
    }
  };

  const handleSelectUser = (user: User) => {
    StorageService.setCurrentUser(user);
    setCurrentUser(user);
    if (user.role === 'admin') {
      setCurrentTab('admin_dashboard');
    } else if (user.role === 'kitchen') {
      setCurrentTab('kitchen_kds');
    } else {
      setCurrentTab('student_menu');
    }
  };

  const handleRegisterStudent = (data: { name: string; email: string; rollNo: string; department: string; phone: string }) => {
    const newUser = StorageService.registerStudent(data);
    setCurrentUser(newUser);
    setAllUsers(StorageService.getUsers());
    setCurrentTab('student_menu');
  };

  // ================= CART OPERATIONS =================
  const handleAddToCart = (food: FoodItem) => {
    const existingIndex = cart.findIndex(c => c.foodItem.id === food.id);
    let updatedCart: CartItem[];

    if (existingIndex >= 0) {
      updatedCart = [...cart];
      const newQty = updatedCart[existingIndex].quantity + 1;
      if (newQty <= food.availableQuantity) {
        updatedCart[existingIndex].quantity = newQty;
        updatedCart[existingIndex].itemSubtotal = newQty * food.price;
      }
    } else {
      updatedCart = [
        ...cart,
        {
          foodItem: food,
          quantity: 1,
          unitPrice: food.price,
          itemSubtotal: food.price
        }
      ];
    }

    setCart(updatedCart);
    StorageService.saveCart(updatedCart);
  };

  const handleUpdateCartQuantity = (foodId: string, delta: number) => {
    const updatedCart = cart
      .map(item => {
        if (item.foodItem.id === foodId) {
          const newQty = item.quantity + delta;
          if (newQty <= 0) return null;
          return {
            ...item,
            quantity: newQty,
            itemSubtotal: newQty * item.unitPrice
          };
        }
        return item;
      })
      .filter((item): item is CartItem => item !== null);

    setCart(updatedCart);
    StorageService.saveCart(updatedCart);
  };

  const handleRemoveFromCart = (foodId: string) => {
    const updatedCart = cart.filter(c => c.foodItem.id !== foodId);
    setCart(updatedCart);
    StorageService.saveCart(updatedCart);
  };

  const handleClearCart = () => {
    setCart([]);
    StorageService.clearCart();
  };

  const handleProceedToCheckout = (discount: number, note: string) => {
    setAppliedDiscount(discount);
    setCheckoutSpecialNote(note);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderPlaced = (newOrder: Order) => {
    const created = StorageService.createOrder(newOrder);
    setOrders(StorageService.getOrders());
    setFoodItems(StorageService.getFoodItems());
    handleClearCart();
    setIsCheckoutOpen(false);
    setCurrentTab('live_tracker');
  };

  // ================= ORDER STATUS WORKFLOW =================
  const handleUpdateOrderStatus = (orderId: string, newStatus: OrderStatus, reason?: string) => {
    StorageService.updateOrderStatus(orderId, newStatus, currentUser.role, reason);
    setOrders(StorageService.getOrders());
    setFoodItems(StorageService.getFoodItems());
    setIngredients(StorageService.getIngredients());
    setTransactions(StorageService.getInventoryTransactions());
  };

  const handleCancelOrder = (orderId: string) => {
    StorageService.updateOrderStatus(orderId, 'Cancelled', 'student', 'Cancelled by student');
    setOrders(StorageService.getOrders());
    setFoodItems(StorageService.getFoodItems());
  };

  // ================= FOOD MENU OPERATIONS =================
  const handleAddFoodItem = (itemData: Omit<FoodItem, 'id' | 'foodId'>) => {
    StorageService.addFoodItem(itemData);
    setFoodItems(StorageService.getFoodItems());
  };

  const handleUpdateFoodItem = (item: FoodItem) => {
    StorageService.updateFoodItem(item);
    setFoodItems(StorageService.getFoodItems());
  };

  const handleDeleteFoodItem = (id: string) => {
    StorageService.deleteFoodItem(id);
    setFoodItems(StorageService.getFoodItems());
  };

  const handleToggleItemAvailability = (id: string) => {
    StorageService.toggleItemAvailability(id);
    setFoodItems(StorageService.getFoodItems());
  };

  // ================= INGREDIENT & INVENTORY OPERATIONS =================
  const handleAddIngredient = (data: Omit<Ingredient, 'id'>) => {
    StorageService.addIngredient(data);
    setIngredients(StorageService.getIngredients());
    setTransactions(StorageService.getInventoryTransactions());
  };

  const handleUpdateIngredient = (ingredient: Ingredient) => {
    StorageService.updateIngredient(ingredient);
    setIngredients(StorageService.getIngredients());
  };

  const handleDeleteIngredient = (id: string) => {
    StorageService.deleteIngredient(id);
    setIngredients(StorageService.getIngredients());
  };

  const handleRecordStockIn = (ingredientId: string, quantity: number, notes?: string, supplier?: string) => {
    StorageService.recordStockIn(ingredientId, quantity, notes, supplier);
    setIngredients(StorageService.getIngredients());
    setTransactions(StorageService.getInventoryTransactions());
  };

  const handleRecordStockOut = (ingredientId: string, quantity: number, reason: 'wastage' | 'adjustment', notes?: string) => {
    StorageService.recordStockOut(ingredientId, quantity, reason, notes);
    setIngredients(StorageService.getIngredients());
    setTransactions(StorageService.getInventoryTransactions());
  };

  // ================= SETTINGS & RESET =================
  const handleUpdateSettings = (newSettings: CanteenSettings) => {
    StorageService.updateSettings(newSettings);
    setSettings(newSettings);
  };

  const handleResetDemoData = () => {
    StorageService.resetToDemoData();
    refreshAllData();
    setCurrentTab('student_menu');
  };

  // Derived counts for badges
  const pendingOrdersCount = orders.filter(o => o.status === 'Pending').length;
  const studentActiveOrders = orders.filter(
    o => o.studentId === currentUser.id && o.status !== 'Completed' && o.status !== 'Cancelled'
  );
  const lowStockCount = ingredients.filter(i => i.availableQuantity <= i.minStockLevel).length;
  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="flex h-screen w-full bg-slate-50 text-slate-900 font-sans overflow-hidden">
      {/* Sidebar Navigation */}
      <Sidebar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        currentUser={currentUser}
        settings={settings}
        pendingOrdersCount={pendingOrdersCount}
        activeOrdersCount={studentActiveOrders.length}
        lowStockCount={lowStockCount}
        isOpenMobile={isMobileNavOpen}
        onCloseMobile={() => setIsMobileNavOpen(false)}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {/* Top Header */}
        <Header
          currentUser={currentUser}
          settings={settings}
          activeOrdersCount={studentActiveOrders.length}
          lowStockCount={lowStockCount}
          cartCount={totalCartCount}
          onOpenMobileNav={() => setIsMobileNavOpen(true)}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenLiveTracker={() => setCurrentTab('live_tracker')}
          onOpenAuthModal={() => setIsAuthModalOpen(true)}
          onSwitchRole={handleSwitchRole}
        />

        {/* Dynamic Main Workspace View */}
        <main className="flex-1 overflow-y-auto bg-slate-50">
          {/* ================= STUDENT VIEWS ================= */}
          {currentTab === 'student_menu' && (
            <StudentMenuView
              foodItems={foodItems}
              cart={cart}
              onAddToCart={handleAddToCart}
              onUpdateCartQuantity={handleUpdateCartQuantity}
              onOpenCart={() => setIsCartOpen(true)}
              announcement={settings.announcementBanner}
            />
          )}

          {currentTab === 'live_tracker' && (
            <LiveOrderTracker
              orders={orders.filter(o => currentUser.role === 'admin' || o.studentId === currentUser.id)}
              onCancelOrder={handleCancelOrder}
              onRefreshOrders={refreshAllData}
              settings={settings}
              onNavigateToMenu={() => setCurrentTab('student_menu')}
            />
          )}

          {currentTab === 'order_history' && (
            <OrderHistoryView
              orders={orders.filter(o => currentUser.role === 'admin' || o.studentId === currentUser.id)}
              onReorder={order => {
                order.items.forEach(it => {
                  const food = foodItems.find(f => f.id === it.foodItemId);
                  if (food && food.isAvailable) {
                    handleAddToCart(food);
                  }
                });
                setIsCartOpen(true);
              }}
              onTrackOrder={orderId => {
                setCurrentTab('live_tracker');
              }}
              settings={settings}
            />
          )}

          {/* ================= ADMIN VIEWS ================= */}
          {currentTab === 'admin_dashboard' && (
            <AdminDashboard
              foodItems={foodItems}
              orders={orders}
              ingredients={ingredients}
              settings={settings}
              onNavigate={tabName => {
                if (tabName === 'orders') setCurrentTab('order_management');
                else if (tabName === 'menu') setCurrentTab('menu_management');
                else if (tabName === 'inventory') setCurrentTab('inventory_management');
                else setCurrentTab(tabName);
              }}
              onOpenAddFoodModal={() => setCurrentTab('menu_management')}
            />
          )}

          {currentTab === 'menu_management' && (
            <MenuManagement
              foodItems={foodItems}
              onAddFoodItem={handleAddFoodItem}
              onUpdateFoodItem={handleUpdateFoodItem}
              onDeleteFoodItem={handleDeleteFoodItem}
              onToggleAvailability={handleToggleItemAvailability}
            />
          )}

          {currentTab === 'order_management' && (
            <OrderManagement
              orders={orders}
              onUpdateOrderStatus={handleUpdateOrderStatus}
              onRefreshOrders={refreshAllData}
              settings={settings}
            />
          )}

          {currentTab === 'inventory_management' && (
            <InventoryManagement
              ingredients={ingredients}
              transactions={transactions}
              onAddIngredient={handleAddIngredient}
              onUpdateIngredient={handleUpdateIngredient}
              onDeleteIngredient={handleDeleteIngredient}
              onRecordStockIn={handleRecordStockIn}
              onRecordStockOut={handleRecordStockOut}
            />
          )}

          {currentTab === 'recipe_management' && (
            <RecipeManagement
              foodItems={foodItems}
              ingredients={ingredients}
              onUpdateFoodItem={handleUpdateFoodItem}
            />
          )}

          {currentTab === 'reports_analytics' && (
            <ReportsAnalytics
              orders={orders}
              foodItems={foodItems}
              ingredients={ingredients}
              settings={settings}
            />
          )}

          {currentTab === 'canteen_settings' && (
            <CanteenSettingsView
              settings={settings}
              onUpdateSettings={handleUpdateSettings}
              onResetDemoData={handleResetDemoData}
            />
          )}

          {/* ================= KITCHEN VIEW ================= */}
          {currentTab === 'kitchen_kds' && (
            <KitchenDisplaySystem
              orders={orders}
              onUpdateStatus={handleUpdateOrderStatus}
              onRefreshOrders={refreshAllData}
            />
          )}
        </main>
      </div>

      {/* Cart Drawer Modal */}
      <StudentCartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onProceedToCheckout={handleProceedToCheckout}
        settings={settings}
      />

      {/* Checkout Modal */}
      <StudentCheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        currentUser={currentUser}
        discountAmount={appliedDiscount}
        specialInstructions={checkoutSpecialNote}
        settings={settings}
        onOrderPlaced={handleOrderPlaced}
      />

      {/* Authentication / Role Switcher Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSelectUser={handleSelectUser}
        onRegisterStudent={handleRegisterStudent}
        currentUser={currentUser}
        allUsers={allUsers}
      />
    </div>
  );
}
