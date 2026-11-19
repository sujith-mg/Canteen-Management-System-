// src/components/admin/AdminDashboard.tsx
import React, { useState } from 'react';
import { FoodItem, Order, Ingredient, CanteenSettings } from '../../types';
import { AnalyticsService, DashboardMetrics } from '../../services/analyticsService';
import {
  TrendingUp,
  ShoppingBag,
  DollarSign,
  Clock,
  CheckCircle,
  AlertTriangle,
  ArrowUpRight,
  Package,
  Layers,
  BarChart3,
  Flame,
  Plus
} from 'lucide-react';

interface AdminDashboardProps {
  foodItems: FoodItem[];
  orders: Order[];
  ingredients: Ingredient[];
  settings: CanteenSettings;
  onNavigate: (tab: any) => void;
  onOpenAddFoodModal: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  foodItems,
  orders,
  ingredients,
  settings,
  onNavigate,
  onOpenAddFoodModal
}) => {
  const [chartView, setChartView] = useState<'daily' | 'weekly' | 'monthly'>('daily');

  const metrics: DashboardMetrics = AnalyticsService.getDashboardMetrics(
    orders,
    foodItems,
    ingredients
  );

  // Determine active chart data
  const currentChartData =
    chartView === 'daily'
      ? metrics.dailySales.map(d => ({ label: d.label, val: d.revenue, count: d.orderCount }))
      : chartView === 'weekly'
      ? metrics.weeklySales.map(w => ({ label: w.weekLabel, val: w.revenue, count: w.orderCount }))
      : metrics.monthlySales.map(m => ({ label: m.monthLabel, val: m.revenue, count: m.orderCount }));

  const maxVal = Math.max(...currentChartData.map(c => c.val), 5000);

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
            Canteen Operations Dashboard 📊
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            {settings.canteenName} • Real-time sales velocity, kitchen orders queue, and ingredient inventory metrics.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => onNavigate('orders')}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5"
          >
            <Clock className="w-4 h-4 text-amber-600" />
            <span>View Live Orders ({metrics.pendingOrders + metrics.acceptedOrders + metrics.preparingOrders})</span>
          </button>
          <button
            onClick={onOpenAddFoodModal}
            className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Add Menu Item</span>
          </button>
        </div>
      </div>

      {/* Low-stock Warning Alert (If any) */}
      {metrics.lowStockIngredientsCount > 0 && (
        <div className="p-4 bg-amber-50 rounded-2xl border border-amber-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-amber-950">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-200/80 rounded-xl text-amber-900">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xs font-bold">
                Low-Stock Warning: {metrics.lowStockIngredientsCount} ingredients have reached minimum threshold!
              </h2>
              <p className="text-[11px] text-amber-800 mt-0.5">
                Items: {metrics.lowStockIngredients.map(i => `${i.name} (${i.availableQuantity} ${i.unit})`).join(', ')}.
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('inventory')}
            className="px-3.5 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold shrink-0 shadow-xs transition-colors self-start sm:self-auto"
          >
            Restock Inventory
          </button>
        </div>
      )}

      {/* KPI 6-Metric Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {/* Metric 1: Revenue Today */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Revenue Today</span>
          <div className="my-2">
            <span className="text-2xl font-black font-mono text-emerald-700">
              ₹{metrics.totalRevenueToday.toFixed(0)}
            </span>
          </div>
          <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-0.5">
            <ArrowUpRight className="w-3 h-3" />
            <span>Live Sales</span>
          </span>
        </div>

        {/* Metric 2: Orders Today */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Orders Today</span>
          <div className="my-2">
            <span className="text-2xl font-black font-mono text-slate-900">
              {metrics.totalOrdersToday}
            </span>
          </div>
          <span className="text-[10px] text-slate-500">Student Tokens Placed</span>
        </div>

        {/* Metric 3: Pending Orders */}
        <div
          onClick={() => onNavigate('orders')}
          className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between cursor-pointer hover:border-amber-300 transition-all"
        >
          <span className="text-[11px] font-semibold text-amber-700 uppercase tracking-wider">Pending Orders</span>
          <div className="my-2">
            <span className="text-2xl font-black font-mono text-amber-600">
              {metrics.pendingOrders}
            </span>
          </div>
          <span className="text-[10px] text-amber-700 font-medium">Needs Admin Approval →</span>
        </div>

        {/* Metric 4: Completed Orders */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Completed</span>
          <div className="my-2">
            <span className="text-2xl font-black font-mono text-slate-900">
              {metrics.completedOrders}
            </span>
          </div>
          <span className="text-[10px] text-slate-500">Delivered & Closed</span>
        </div>

        {/* Metric 5: Active Food Items */}
        <div
          onClick={() => onNavigate('menu')}
          className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between cursor-pointer hover:border-slate-300 transition-all"
        >
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Active Menu</span>
          <div className="my-2">
            <span className="text-2xl font-black font-mono text-slate-900">
              {metrics.activeFoodItems} / {metrics.totalFoodItems}
            </span>
          </div>
          <span className="text-[10px] text-slate-500">Available Portions</span>
        </div>

        {/* Metric 6: Low Stock Ingredients */}
        <div
          onClick={() => onNavigate('inventory')}
          className={`p-4 rounded-2xl border shadow-xs flex flex-col justify-between cursor-pointer transition-all ${
            metrics.lowStockIngredientsCount > 0
              ? 'bg-red-50/50 border-red-200 hover:border-red-300'
              : 'bg-white border-slate-200'
          }`}
        >
          <span className="text-[11px] font-semibold text-red-600 uppercase tracking-wider">Low Stock</span>
          <div className="my-2">
            <span className="text-2xl font-black font-mono text-red-600">
              {metrics.lowStockIngredientsCount}
            </span>
          </div>
          <span className="text-[10px] text-red-600 font-medium">Raw Ingredients →</span>
        </div>
      </div>

      {/* Charts & Analytics Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Sales Trend Chart (2 columns) */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-bold text-slate-900">Revenue & Sales Trends</h2>
              <p className="text-xs text-slate-500">Deterministic revenue data calculated from recorded orders</p>
            </div>

            {/* Timeframe selector */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-semibold">
              <button
                onClick={() => setChartView('daily')}
                className={`px-3 py-1 rounded-lg transition-colors ${
                  chartView === 'daily' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Last 7 Days
              </button>
              <button
                onClick={() => setChartView('weekly')}
                className={`px-3 py-1 rounded-lg transition-colors ${
                  chartView === 'weekly' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Weekly
              </button>
              <button
                onClick={() => setChartView('monthly')}
                className={`px-3 py-1 rounded-lg transition-colors ${
                  chartView === 'monthly' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Monthly
              </button>
            </div>
          </div>

          {/* Bar Chart Representation */}
          <div className="h-64 flex items-end gap-3 pt-6 pb-2 px-2 border-b border-slate-100">
            {currentChartData.map((bar, idx) => {
              const heightPct = Math.max(12, Math.round((bar.val / maxVal) * 100));
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                  {/* Tooltip value */}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-white text-[10px] font-mono px-2 py-0.5 rounded-md pointer-events-none whitespace-nowrap mb-1">
                    ₹{bar.val} ({bar.count} orders)
                  </div>
                  {/* The bar */}
                  <div
                    style={{ height: `${heightPct}%` }}
                    className="w-full max-w-[48px] bg-gradient-to-t from-amber-600 to-amber-400 rounded-t-lg group-hover:brightness-110 transition-all shadow-xs"
                  />
                  {/* Label */}
                  <span className="text-[10px] font-semibold text-slate-500 truncate w-full text-center">
                    {bar.label}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
            <span>Aggregated Sales (₹)</span>
            <span className="font-mono font-bold text-slate-800">
              Total Recorded Revenue: ₹{currentChartData.reduce((s, b) => s + b.val, 0).toLocaleString('en-IN')}
            </span>
          </div>
        </div>

        {/* Sales by Category & Payment Mode (1 column) */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5 flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-bold text-slate-900">Sales by Category</h2>
            <p className="text-xs text-slate-500 mt-0.5">Category distribution & popularity</p>

            <div className="space-y-3 mt-4">
              {metrics.salesByCategory.slice(0, 5).map((cat, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-800">{cat.category}</span>
                    <span className="font-mono text-slate-600">₹{cat.revenue} ({cat.itemsSold} sold)</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div
                      style={{ width: `${Math.min(100, cat.percentage * 2.5)}%` }}
                      className="h-full bg-amber-600 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Mode Ratio */}
          <div className="pt-4 border-t border-slate-100">
            <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">Payment Collection Mode</h2>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-purple-50 rounded-xl border border-purple-200">
                <span className="text-purple-700 font-bold block">UPI QR Payments</span>
                <span className="text-sm font-black font-mono text-purple-900">
                  ₹{metrics.paymentBreakdown.upiRevenue.toFixed(0)}
                </span>
                <span className="text-[10px] text-purple-600 block mt-0.5">
                  {metrics.paymentBreakdown.upiCount} transactions
                </span>
              </div>
              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200">
                <span className="text-emerald-700 font-bold block">Counter Cash</span>
                <span className="text-sm font-black font-mono text-emerald-900">
                  ₹{metrics.paymentBreakdown.cashRevenue.toFixed(0)}
                </span>
                <span className="text-[10px] text-emerald-600 block mt-0.5">
                  {metrics.paymentBreakdown.cashCount} transactions
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Best-Selling Food Items & Recent Activity */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-amber-600" />
              <h2 className="text-sm font-bold text-slate-900">Campus Best-Sellers (Top Selling Food Items)</h2>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">Top-performing breakfast, snacks, and meal portions by volume</p>
          </div>
          <button
            onClick={() => onNavigate('menu')}
            className="text-xs font-bold text-amber-700 hover:text-amber-800"
          >
            Manage Food Catalog →
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase text-[10px] tracking-wider">
                <th className="py-2.5 px-3">Item</th>
                <th className="py-2.5 px-3">Category</th>
                <th className="py-2.5 px-3 text-center">Units Sold</th>
                <th className="py-2.5 px-3 text-right">Total Revenue</th>
                <th className="py-2.5 px-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {metrics.bestSellingItems.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-2.5 px-3 font-semibold text-slate-900 flex items-center gap-2.5">
                    <img
                      src={item.imageUrl}
                      alt={item.foodName}
                      className="w-9 h-9 rounded-lg object-cover bg-slate-100"
                    />
                    <span>{item.foodName}</span>
                  </td>
                  <td className="py-2.5 px-3 text-slate-600">{item.category}</td>
                  <td className="py-2.5 px-3 text-center font-mono font-bold text-slate-800">
                    {item.quantitySold}
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono font-bold text-emerald-700">
                    ₹{item.totalRevenue}
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                      High Demand
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
