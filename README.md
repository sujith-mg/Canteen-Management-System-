# 🍽️ CAMPUS CANTEEN – Smart Canteen Management System

> Transformed from StockSense into a full-stack, enterprise-grade Campus Food Ordering, Kitchen Display, and Inventory Management Platform for college campuses.

---

## 🌟 Overview

**CAMPUS CANTEEN** is an integrated dining and canteen operations platform built specifically for university and college campuses. It unifies the entire food service cycle across three primary campus stakeholders:

1. **👨‍🎓 Students**: Browse Indian canteen menus (Breakfast, Lunch, Snacks, Beverages, Fast Food, Bakery, Desserts), filter by Pure Veg / Chef's Specials, add items to cart, checkout with Cash or UPI (with dynamic QR & transaction verification), and monitor their food preparation live through an interactive 5-step token tracking interface.
2. **🛡️ Canteen Administrators**: Real-time sales analytics dashboard, food menu catalog management (add, edit, toggle availability), live order acceptance and rejection, raw ingredient inventory management with threshold warnings, and automated recipe formulation with gross margin calculation.
3. **👨‍🍳 Kitchen Staff (KDS)**: Real-time Kitchen Display System with live Kanban stages (*To Prepare*, *Cooking Now*, *Ready for Pickup*), cooking elapsed timers, special student dietary instructions, and single-click handover that automatically deducts recipe ingredients from inventory.

---

## 🚀 Key Features

### 1. Multi-Role Campus Architecture
- **Student**:
  - Browse food with real high-resolution images, preparation times, and calorie estimates.
  - Indian Rupee (`₹`) pricing throughout.
  - Real-time stock status (*Available* / *Sold Out* / *Only X Left*).
  - Floating and slide-over Cart drawer with coupon codes (`STUDENT10` for 10% off).
  - **Live Order Tracker** with 5-step visual animated pipeline (`Pending` ➔ `Accepted` ➔ `Preparing` ➔ `Ready` ➔ `Completed`).
  - Order cancellation privilege while in `Pending` state.
  - Printable / downloadable **Digital Canteen Token & Receipt** with QR verification code.
  - Order history with 1-click reorder functionality.
- **Canteen Admin**:
  - Executive dashboard with today's revenue, order counts, pending approvals, and active menu items.
  - Interactive daily sales (last 7 days), weekly sales, and monthly revenue charts.
  - Best-selling food items leaderboard with volume and gross revenue.
  - Category performance breakdown and UPI vs Cash collection ratios.
  - Menu CRUD: Add/edit food items with image preview, price, category, veg/non-veg indicator, and prep time.
  - Live Order Center: Filter by status, accept or reject with reasons, and progress order stages.
  - Raw material inventory: Track stock levels, record stock-in replenishments, log wastage, and receive low-stock alerts.
  - Recipe Engine: Link food items to raw ingredients with automated stock depletion.
  - CSV report exports and printable sales audit statements.
- **Kitchen Staff (KDS)**:
  - Tablet-optimized Kitchen Display System Kanban board.
  - Real-time cooking timers showing elapsed minutes per ticket.
  - Prominent display of counter pickup tokens (e.g. `T-42`).
  - Automatic inventory deduction triggered upon completion.

### 2. Payment Management
- **Cash on Counter**: Pay with cash at the collection counter when your token is called.
- **UPI Digital Payments**:
  - Dynamic QR code generation matching the official canteen VPA (`canteen@campuspay`).
  - 1-click App Pay simulator (Google Pay, PhonePe, Paytm).
  - Transaction reference UTR recording and validation.

---

## 🛠️ Technology Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Lucide React Icons
- **Build Tool**: Vite 8 with Hot Module Replacement
- **State & Persistence**: Resilient LocalStorage persistence engine with automatic recipe deduction algorithms and initial seed data
- **Styling**: Modern, responsive layout with custom printable receipt CSS media queries

---

## 💻 Quick Start & Local Execution

### Prerequisites
- Node.js (v18 or higher recommended)
- npm (v9 or higher)

### Installation
```bash
# Clone or navigate to the project directory
cd ml_in

# Install all dependencies
npm install --legacy-peer-deps
```

### Running the Application Locally
```bash
# Launch the Vite development server
npm run dev
```

The application will be live at:
👉 **http://localhost:3000** (or http://localhost:5173 depending on port availability)

### Build for Production
```bash
npm run build
```

---

## 🔑 Demo Login Credentials

You can switch between any role instantly using the **Role Switcher** in the top navigation bar or the **"1-Click Switch"** button in the Authentication modal:

| Role | Demo Profile | Email | Roll No / Title |
|---|---|---|---|
| **Student** | Rohan Sharma | `rohan.sharma@campus.edu.in` | `22CS084` |
| **Student 2** | Priya Patel | `priya.patel@campus.edu.in` | `23EC019` |
| **Canteen Admin** | Suresh Kumar | `admin@canteen.campus.edu.in` | Canteen Manager |
| **Kitchen Staff** | Chef Rameshwar | `kitchen@canteen.campus.edu.in` | Head Chef & Crew |

*Default demo password for any profile: `campus123`*

---

## 🧪 Testing the Complete Workflow

1. **Student Ordering**:
   - As **Rohan Sharma (Student)**, browse the menu and add *Crispy Masala Dosa* and *Cutting Chai* to your cart.
   - Open cart, apply coupon code `STUDENT10`.
   - Click *Proceed to Payment*, select *UPI Payment* or *Cash*, and confirm.
   - You will automatically be redirected to the **Live Order Tracker** showing your token (e.g. `T-104`).
2. **Admin Acceptance**:
   - In the header, click **Admin** to switch to the Canteen Manager view.
   - Go to **Live Orders**, locate the new order with status `Pending`, and click **Accept**.
3. **Kitchen Preparation & Handover**:
   - Switch to **Kitchen** role in the header to view the **Kitchen Display System (KDS)**.
   - Click **Start Cooking** on the ticket (moves to `Preparing`).
   - Click **Mark as Ready for Pickup** (moves to `Ready` — student receives notification).
   - Click **Handover & Complete Order** (moves to `Completed` — automatically deducts raw batter, potatoes, milk, and tea leaves from ingredient inventory!).
4. **Audit & Analytics**:
   - Switch back to **Admin** role, check **Ingredients Inventory** to see the updated stock levels and transaction logs, and review the **Dashboard** charts reflecting the live revenue!

---

*Engineered with ❤️ for college campuses.*
