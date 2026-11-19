// src/components/admin/ReportsAnalytics.tsx
import React, { useState } from 'react';
import { FoodItem, Order, Ingredient, CanteenSettings } from '../../types';
import { AnalyticsService } from '../../services/analyticsService';
import {
  BarChart3,
  Download,
  Printer,
  Calendar,
  CreditCard,
  DollarSign,
  TrendingUp,
  FileSpreadsheet
} from 'lucide-react';

interface ReportsAnalyticsProps {
  orders: Order[];
  foodItems: FoodItem[];
  ingredients: Ingredient[];
  settings: CanteenSettings;
}

export const ReportsAnalytics: React.FC<ReportsAnalyticsProps> = ({
  orders,
  foodItems,
  ingredients,
  settings
}) => {
  const [timeRange, setTimeRange] = useState<'today' | '7days' | 'month' | 'all'>('7days');

  const metrics = AnalyticsService.getDashboardMetrics(orders, foodItems, ingredients);

  const handleExportCSV = () => {
    const headers = ['Order Number', 'Token', 'Date', 'Student Name', 'Roll No', 'Items Count', 'Payment Mode', 'Status', 'Grand Total (INR)'];
    const rows = orders.map(o => [
      o.orderNumber,
      o.tokenNumber,
      new Date(o.createdAt).toISOString().split('T')[0],
      `"${o.studentName}"`,
      o.studentRollNo,
      o.totalQuantity,
      o.paymentMethod.toUpperCase(),
      o.status,
      o.grandTotal
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `canteen_sales_report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-amber-600" />
            <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
              Business Reports & Sales Audit
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Comprehensive college campus canteen sales, category performance, and audit ledgers.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={handlePrint}
            className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <Printer className="w-4 h-4" />
            <span>Print Report</span>
          </button>
        </div>
      </div>

      {/* Summary KPI Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-500 uppercase">Gross Revenue (Total)</span>
          <p className="text-2xl font-black font-mono text-emerald-700 mt-1">
            ₹{orders.filter(o => o.status !== 'Cancelled').reduce((s, o) => s + o.grandTotal, 0).toLocaleString('en-IN')}
          </p>
          <span className="text-[10px] text-slate-400">All recorded orders</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-500 uppercase">Total Orders Served</span>
          <p className="text-2xl font-black font-mono text-slate-900 mt-1">
            {orders.filter(o => o.status === 'Completed').length} / {orders.length}
          </p>
          <span className="text-[10px] text-slate-400">Completed vs Placed</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[11px] font-semibold text-purple-700 uppercase">UPI Digital Collections</span>
          <p className="text-2xl font-black font-mono text-purple-900 mt-1">
            ₹{metrics.paymentBreakdown.upiRevenue.toFixed(0)}
          </p>
          <span className="text-[10px] text-purple-600 font-medium">
            {metrics.paymentBreakdown.upiCount} successful scans
          </span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[11px] font-semibold text-amber-700 uppercase">Counter Cash Collected</span>
          <p className="text-2xl font-black font-mono text-amber-900 mt-1">
            ₹{metrics.paymentBreakdown.cashRevenue.toFixed(0)}
          </p>
          <span className="text-[10px] text-amber-700 font-medium">
            {metrics.paymentBreakdown.cashCount} counter transactions
          </span>
        </div>
      </div>

      {/* Category Performance Breakdown */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <h2 className="text-sm font-bold text-slate-900">Food Category Performance Breakdown</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px]">
                <th className="py-2.5 px-3">Category</th>
                <th className="py-2.5 px-3 text-center">Items Sold</th>
                <th className="py-2.5 px-3 text-right">Revenue (₹)</th>
                <th className="py-2.5 px-3 text-right">Share of Revenue</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {metrics.salesByCategory.map((cat, idx) => (
                <tr key={idx} className="hover:bg-slate-50/70">
                  <td className="py-2.5 px-3 font-bold text-slate-900">{cat.category}</td>
                  <td className="py-2.5 px-3 text-center font-mono">{cat.itemsSold}</td>
                  <td className="py-2.5 px-3 text-right font-mono font-bold text-slate-900">₹{cat.revenue}</td>
                  <td className="py-2.5 px-3 text-right font-mono text-slate-600">{cat.percentage}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
