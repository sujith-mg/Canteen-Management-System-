// src/components/admin/InventoryManagement.tsx
import React, { useState } from 'react';
import { Ingredient, InventoryTransaction } from '../../types';
import {
  Package,
  Plus,
  AlertTriangle,
  ArrowDownLeft,
  ArrowUpRight,
  Search,
  CheckCircle,
  Clock,
  History,
  X,
  Edit2,
  Trash2
} from 'lucide-react';

interface InventoryManagementProps {
  ingredients: Ingredient[];
  transactions: InventoryTransaction[];
  onAddIngredient: (data: Omit<Ingredient, 'id'>) => void;
  onUpdateIngredient: (ingredient: Ingredient) => void;
  onDeleteIngredient: (id: string) => void;
  onRecordStockIn: (ingredientId: string, quantity: number, notes?: string, supplier?: string) => void;
  onRecordStockOut: (ingredientId: string, quantity: number, reason: 'wastage' | 'adjustment', notes?: string) => void;
}

export const InventoryManagement: React.FC<InventoryManagementProps> = ({
  ingredients,
  transactions,
  onAddIngredient,
  onUpdateIngredient,
  onDeleteIngredient,
  onRecordStockIn,
  onRecordStockOut
}) => {
  const [activeTab, setActiveTab] = useState<'ingredients' | 'audit'>('ingredients');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterLowStockOnly, setFilterLowStockOnly] = useState(false);

  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isStockInModalOpen, setIsStockInModalOpen] = useState(false);
  const [isStockOutModalOpen, setIsStockOutModalOpen] = useState(false);
  const [selectedIngredient, setSelectedIngredient] = useState<Ingredient | null>(null);

  // Form State for Add Ingredient
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState('Groceries');
  const [formQty, setFormQty] = useState('10');
  const [formUnit, setFormUnit] = useState<Ingredient['unit']>('kg');
  const [formMinStock, setFormMinStock] = useState('5');
  const [formCost, setFormCost] = useState('50');
  const [formSupplier, setFormSupplier] = useState('Local Mandi Supplier');

  // Form State for Stock In / Out
  const [txQuantity, setTxQuantity] = useState('');
  const [txNotes, setTxNotes] = useState('');
  const [txSupplier, setTxSupplier] = useState('');
  const [txReason, setTxReason] = useState<'wastage' | 'adjustment'>('wastage');

  const lowStockCount = ingredients.filter(i => i.availableQuantity <= i.minStockLevel).length;

  const filteredIngredients = ingredients.filter(i => {
    if (filterLowStockOnly && i.availableQuantity > i.minStockLevel) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        i.name.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q) ||
        i.supplierName.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleOpenStockIn = (ing: Ingredient) => {
    setSelectedIngredient(ing);
    setTxQuantity('10');
    setTxNotes('Regular replenishment');
    setTxSupplier(ing.supplierName);
    setIsStockInModalOpen(true);
  };

  const handleOpenStockOut = (ing: Ingredient) => {
    setSelectedIngredient(ing);
    setTxQuantity('1');
    setTxNotes('Kitchen prep wastage / spoilage');
    setTxReason('wastage');
    setIsStockOutModalOpen(true);
  };

  const handleSaveAdd = (e: React.FormEvent) => {
    e.preventDefault();
    onAddIngredient({
      name: formName,
      category: formCategory,
      availableQuantity: parseFloat(formQty) || 0,
      unit: formUnit,
      minStockLevel: parseFloat(formMinStock) || 0,
      unitCost: parseFloat(formCost) || 0,
      supplierName: formSupplier,
      lastRestockedDate: new Date().toISOString().split('T')[0]
    });
    setIsAddModalOpen(false);
  };

  const handleSaveStockIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedIngredient) {
      onRecordStockIn(
        selectedIngredient.id,
        parseFloat(txQuantity) || 0,
        txNotes,
        txSupplier
      );
      setIsStockInModalOpen(false);
    }
  };

  const handleSaveStockOut = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedIngredient) {
      onRecordStockOut(
        selectedIngredient.id,
        parseFloat(txQuantity) || 0,
        txReason,
        txNotes
      );
      setIsStockOutModalOpen(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
            Canteen Ingredients & Stock Inventory 📦
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Track raw food materials, record stock replenishments, log wastage, and monitor automatic recipe deductions.
          </p>
        </div>

        <button
          onClick={() => {
            setFormName('');
            setFormQty('20');
            setFormMinStock('5');
            setFormCost('50');
            setFormSupplier('Kisan Mandi Traders');
            setIsAddModalOpen(true);
          }}
          className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-xs transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Ingredient</span>
        </button>
      </div>

      {/* Low-stock Notification Alert */}
      {lowStockCount > 0 && (
        <div className="p-4 bg-amber-50 rounded-2xl border border-amber-300 flex items-center justify-between text-amber-950">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
            <div>
              <p className="text-xs font-bold">
                {lowStockCount} raw materials are running below safe minimum stock levels!
              </p>
              <p className="text-[11px] text-amber-800">
                Please reorder from campus suppliers to avoid kitchen food preparation delays.
              </p>
            </div>
          </div>
          <button
            onClick={() => setFilterLowStockOnly(!filterLowStockOnly)}
            className="px-3 py-1.5 bg-amber-600 text-white rounded-xl text-xs font-bold shrink-0 hover:bg-amber-700 transition-colors"
          >
            {filterLowStockOnly ? 'Show All Items' : 'Filter Low Stock'}
          </button>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setActiveTab('ingredients')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors ${
            activeTab === 'ingredients'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>Active Stock Inventory ({ingredients.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('audit')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors ${
            activeTab === 'audit'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <History className="w-4 h-4" />
          <span>Inventory Transactions & Auto-Deductions ({transactions.length})</span>
        </button>
      </div>

      {activeTab === 'ingredients' ? (
        <div className="space-y-4">
          {/* Search Bar */}
          <div className="relative max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search ingredient by name or category..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-xs"
            />
          </div>

          {/* Ingredients Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px] tracking-wider">
                    <th className="py-3 px-4">Ingredient Name</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Available Qty</th>
                    <th className="py-3 px-4">Min. Threshold</th>
                    <th className="py-3 px-4">Cost / Unit</th>
                    <th className="py-3 px-4">Supplier</th>
                    <th className="py-3 px-4 text-center">Status</th>
                    <th className="py-3 px-4 text-right">Stock Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredIngredients.map(ing => {
                    const isLow = ing.availableQuantity <= ing.minStockLevel;
                    return (
                      <tr key={ing.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-3 px-4 font-bold text-slate-900">{ing.name}</td>
                        <td className="py-3 px-4 text-slate-600">{ing.category}</td>
                        <td className="py-3 px-4 font-mono font-bold text-slate-900 text-sm">
                          {ing.availableQuantity} {ing.unit}
                        </td>
                        <td className="py-3 px-4 font-mono text-slate-500">
                          {ing.minStockLevel} {ing.unit}
                        </td>
                        <td className="py-3 px-4 font-mono text-slate-700">₹{ing.unitCost}</td>
                        <td className="py-3 px-4 text-slate-600 truncate max-w-[140px]">
                          {ing.supplierName}
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                              isLow
                                ? 'bg-red-100 text-red-800 animate-pulse'
                                : 'bg-emerald-100 text-emerald-800'
                            }`}
                          >
                            {isLow ? '● Low Stock' : '● Sufficient'}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => handleOpenStockIn(ing)}
                              className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-lg font-bold text-[11px] border border-emerald-200 flex items-center gap-1 transition-colors"
                              title="Replenish Stock"
                            >
                              <ArrowDownLeft className="w-3 h-3" />
                              <span>Stock In</span>
                            </button>
                            <button
                              onClick={() => handleOpenStockOut(ing)}
                              className="px-2.5 py-1 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg font-bold text-[11px] border border-red-200 flex items-center gap-1 transition-colors"
                              title="Record Wastage"
                            >
                              <ArrowUpRight className="w-3 h-3" />
                              <span>Stock Out</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        /* Audit Transactions Log */
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px] tracking-wider">
                  <th className="py-3 px-4">Date & Time</th>
                  <th className="py-3 px-4">Ingredient</th>
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4">Quantity</th>
                  <th className="py-3 px-4">Ref / Order ID</th>
                  <th className="py-3 px-4">Performed By / Reason</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {transactions.map(tx => (
                  <tr key={tx.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-4 text-slate-500">
                      {new Date(tx.date).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </td>
                    <td className="py-3 px-4 font-bold text-slate-900">{tx.ingredientName}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                          tx.type === 'stock_in'
                            ? 'bg-emerald-100 text-emerald-800'
                            : tx.type === 'stock_out_order'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {tx.type === 'stock_in'
                          ? 'Stock In (Replenish)'
                          : tx.type === 'stock_out_order'
                          ? 'Auto Order Recipe Deduction'
                          : 'Wastage / Adjustment'}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-slate-900">
                      {tx.type === 'stock_in' ? '+' : '-'}{tx.quantity} {tx.unit}
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-600">{tx.referenceId || 'Manual'}</td>
                    <td className="py-3 px-4 text-slate-600">{tx.notes || tx.performedBy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Ingredient Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
          <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200">
            <div className="flex items-center justify-between px-6 py-4 bg-slate-900 text-white">
              <h3 className="font-bold text-sm">Add New Raw Ingredient</h3>
              <button onClick={() => setIsAddModalOpen(false)}>
                <X className="w-5 h-5 text-slate-400 hover:text-white" />
              </button>
            </div>
            <form onSubmit={handleSaveAdd} className="p-6 space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Ingredient Name *</label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={e => setFormName(e.target.value)}
                  placeholder="e.g. Basmati Rice, Butter, Tomatoes..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Category</label>
                  <input
                    type="text"
                    value={formCategory}
                    onChange={e => setFormCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Unit of Measure</label>
                  <select
                    value={formUnit}
                    onChange={e => setFormUnit(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <option value="kg">kg (Kilograms)</option>
                    <option value="grams">grams</option>
                    <option value="liters">liters</option>
                    <option value="ml">ml (Milliliters)</option>
                    <option value="pcs">pcs (Pieces)</option>
                    <option value="packets">packets</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Initial Quantity</label>
                  <input
                    type="number"
                    required
                    min="0"
                    step="0.1"
                    value={formQty}
                    onChange={e => setFormQty(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Min Threshold Alert</label>
                  <input
                    type="number"
                    required
                    min="0"
                    step="0.1"
                    value={formMinStock}
                    onChange={e => setFormMinStock(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Cost / Unit (₹)</label>
                  <input
                    type="number"
                    value={formCost}
                    onChange={e => setFormCost(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Supplier Name</label>
                  <input
                    type="text"
                    value={formSupplier}
                    onChange={e => setFormSupplier(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-xl font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl font-bold"
                >
                  Save Ingredient
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Stock In Modal */}
      {isStockInModalOpen && selectedIngredient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="relative w-full max-w-sm bg-white rounded-2xl shadow-2xl p-6 border border-slate-200 space-y-4 text-xs">
            <h3 className="font-bold text-sm text-slate-900">
              Stock In: {selectedIngredient.name}
            </h3>
            <p className="text-slate-500">
              Current Stock: {selectedIngredient.availableQuantity} {selectedIngredient.unit}
            </p>
            <form onSubmit={handleSaveStockIn} className="space-y-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Quantity to Add ({selectedIngredient.unit}) *
                </label>
                <input
                  type="number"
                  required
                  min="0.1"
                  step="0.1"
                  value={txQuantity}
                  onChange={e => setTxQuantity(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Supplier Note</label>
                <input
                  type="text"
                  value={txSupplier}
                  onChange={e => setTxSupplier(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Delivery / Invoice Notes</label>
                <input
                  type="text"
                  value={txNotes}
                  onChange={e => setTxNotes(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsStockInModalOpen(false)}
                  className="px-3 py-1.5 text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg"
                >
                  Confirm Stock In
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Stock Out Modal */}
      {isStockOutModalOpen && selectedIngredient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="relative w-full max-w-sm bg-white rounded-2xl shadow-2xl p-6 border border-slate-200 space-y-4 text-xs">
            <h3 className="font-bold text-sm text-slate-900">
              Record Stock Out: {selectedIngredient.name}
            </h3>
            <p className="text-slate-500">
              Current Available: {selectedIngredient.availableQuantity} {selectedIngredient.unit}
            </p>
            <form onSubmit={handleSaveStockOut} className="space-y-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Quantity to Deduct ({selectedIngredient.unit}) *
                </label>
                <input
                  type="number"
                  required
                  min="0.1"
                  max={selectedIngredient.availableQuantity}
                  step="0.1"
                  value={txQuantity}
                  onChange={e => setTxQuantity(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Reason</label>
                <select
                  value={txReason}
                  onChange={e => setTxReason(e.target.value as any)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                >
                  <option value="wastage">Kitchen Wastage / Spoilage</option>
                  <option value="adjustment">Inventory Reconciliation Adjustment</option>
                </select>
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Remarks</label>
                <input
                  type="text"
                  value={txNotes}
                  onChange={e => setTxNotes(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsStockOutModalOpen(false)}
                  className="px-3 py-1.5 text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg"
                >
                  Deduct Stock
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
