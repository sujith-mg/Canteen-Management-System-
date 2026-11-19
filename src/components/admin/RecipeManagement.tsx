// src/components/admin/RecipeManagement.tsx
import React, { useState } from 'react';
import { FoodItem, Ingredient, RecipeIngredient } from '../../types';
import {
  UtensilsCrossed,
  Plus,
  Trash2,
  Check,
  Sparkles,
  Info,
  DollarSign,
  Layers,
  ChefHat
} from 'lucide-react';

interface RecipeManagementProps {
  foodItems: FoodItem[];
  ingredients: Ingredient[];
  onUpdateFoodItem: (item: FoodItem) => void;
}

export const RecipeManagement: React.FC<RecipeManagementProps> = ({
  foodItems,
  ingredients,
  onUpdateFoodItem
}) => {
  const [selectedFoodId, setSelectedFoodId] = useState<string>(foodItems[0]?.id || '');
  const [selectedIngredientId, setSelectedIngredientId] = useState<string>(ingredients[0]?.id || '');
  const [ingredientQty, setIngredientQty] = useState<string>('0.1');

  const selectedFood = foodItems.find(f => f.id === selectedFoodId) || foodItems[0];
  const currentRecipe = selectedFood?.recipe || [];

  // Calculate raw ingredient cost per serving
  const totalRawCost = currentRecipe.reduce((sum, item) => {
    const ing = ingredients.find(i => i.id === item.ingredientId);
    if (!ing) return sum;
    return sum + (ing.unitCost * item.quantityRequired);
  }, 0);

  const profitMargin = selectedFood ? selectedFood.price - totalRawCost : 0;
  const marginPercent = selectedFood && selectedFood.price > 0 ? ((profitMargin / selectedFood.price) * 100).toFixed(0) : '0';

  const handleAddIngredientToRecipe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFood) return;

    const ing = ingredients.find(i => i.id === selectedIngredientId);
    if (!ing) return;

    const qty = parseFloat(ingredientQty) || 0.1;
    const existingIndex = currentRecipe.findIndex(r => r.ingredientId === ing.id);

    let updatedRecipe: RecipeIngredient[];
    if (existingIndex >= 0) {
      updatedRecipe = [...currentRecipe];
      updatedRecipe[existingIndex].quantityRequired = qty;
    } else {
      updatedRecipe = [
        ...currentRecipe,
        {
          ingredientId: ing.id,
          ingredientName: ing.name,
          quantityRequired: qty,
          unit: ing.unit
        }
      ];
    }

    onUpdateFoodItem({
      ...selectedFood,
      recipe: updatedRecipe
    });
  };

  const handleRemoveIngredient = (ingredientId: string) => {
    if (!selectedFood) return;
    const updatedRecipe = currentRecipe.filter(r => r.ingredientId !== ingredientId);
    onUpdateFoodItem({
      ...selectedFood,
      recipe: updatedRecipe
    });
  };

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <ChefHat className="w-5 h-5 text-amber-600" />
            <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
              Recipe & Ingredient Mapping Engine
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Link menu food items to inventory ingredients for automated stock depletion upon order completion.
          </p>
        </div>

        <div className="flex items-center gap-2 p-2.5 bg-amber-50 rounded-xl border border-amber-200 text-amber-900 text-xs">
          <Info className="w-4 h-4 text-amber-600 shrink-0" />
          <span>Auto-deducts raw ingredients when kitchen completes handover.</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Select Food Item */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <h2 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            Select Menu Item ({foodItems.length})
          </h2>
          <div className="space-y-1.5 max-h-[600px] overflow-y-auto pr-1">
            {foodItems.map(food => {
              const isSelected = selectedFood?.id === food.id;
              const recipeCount = food.recipe?.length || 0;

              return (
                <button
                  key={food.id}
                  onClick={() => setSelectedFoodId(food.id)}
                  className={`w-full p-2.5 rounded-xl border text-left flex items-center justify-between gap-3 transition-all ${
                    isSelected
                      ? 'bg-amber-50/70 border-amber-400 ring-2 ring-amber-400/30'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <img
                      src={food.imageUrl}
                      alt={food.name}
                      className="w-9 h-9 rounded-lg object-cover bg-slate-100 shrink-0"
                    />
                    <div className="truncate">
                      <p className="font-bold text-xs text-slate-900 truncate">{food.name}</p>
                      <p className="text-[10px] text-slate-500 font-mono">
                        ₹{food.price} • {food.category}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold font-mono shrink-0 ${
                      recipeCount > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-400'
                    }`}
                  >
                    {recipeCount} ingr.
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Recipe Details & Ingredients (2 columns) */}
        {selectedFood && (
          <div className="lg:col-span-2 space-y-5">
            {/* Food Header Card with Margin Analytics */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={selectedFood.imageUrl}
                  alt={selectedFood.name}
                  className="w-14 h-14 rounded-xl object-cover bg-slate-100 border border-slate-200 shrink-0"
                />
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">{selectedFood.name}</h2>
                  <p className="text-xs text-slate-500">
                    Category: {selectedFood.category} • Code: {selectedFood.foodId}
                  </p>
                </div>
              </div>

              {/* Profit Margin Pills */}
              <div className="flex items-center gap-3 text-xs">
                <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-right">
                  <span className="text-[10px] text-slate-500 block">Retail Price</span>
                  <span className="font-mono font-bold text-slate-900 text-sm">₹{selectedFood.price}</span>
                </div>
                <div className="p-2.5 bg-amber-50 rounded-xl border border-amber-200 text-right">
                  <span className="text-[10px] text-amber-700 block">Raw Cost</span>
                  <span className="font-mono font-bold text-amber-900 text-sm">₹{totalRawCost.toFixed(1)}</span>
                </div>
                <div className="p-2.5 bg-emerald-50 rounded-xl border border-emerald-200 text-right">
                  <span className="text-[10px] text-emerald-700 block">Gross Margin</span>
                  <span className="font-mono font-bold text-emerald-900 text-sm">{marginPercent}%</span>
                </div>
              </div>
            </div>

            {/* Configured Recipe Table */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-sm text-slate-900">Current Recipe Formulation</h3>
                  <p className="text-xs text-slate-500">Raw materials consumed per 1 serving portion</p>
                </div>
                <span className="text-xs text-slate-600 font-semibold">
                  {currentRecipe.length} ingredient{currentRecipe.length === 1 ? '' : 's'} linked
                </span>
              </div>

              {currentRecipe.length === 0 ? (
                <div className="p-8 border-2 border-dashed border-slate-200 rounded-xl text-center text-xs text-slate-400">
                  No ingredients configured for this item yet. Add ingredients below!
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {currentRecipe.map((rec, idx) => {
                    const ing = ingredients.find(i => i.id === rec.ingredientId);
                    const costForQty = ing ? ing.unitCost * rec.quantityRequired : 0;

                    return (
                      <div key={idx} className="py-2.5 flex items-center justify-between text-xs">
                        <div>
                          <p className="font-bold text-slate-800">{rec.ingredientName}</p>
                          <p className="text-[10px] text-slate-500">
                            Available in store: {ing?.availableQuantity ?? 0} {rec.unit}
                          </p>
                        </div>

                        <div className="flex items-center gap-4">
                          <span className="font-mono font-bold text-slate-900">
                            {rec.quantityRequired} {rec.unit}
                          </span>
                          <span className="font-mono text-slate-500 w-16 text-right">
                            ₹{costForQty.toFixed(2)}
                          </span>
                          <button
                            onClick={() => handleRemoveIngredient(rec.ingredientId)}
                            className="p-1 rounded-md text-red-500 hover:text-red-700 hover:bg-red-50"
                            title="Remove ingredient"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Add Ingredient to Recipe Form */}
              <form onSubmit={handleAddIngredientToRecipe} className="pt-4 border-t border-slate-100 space-y-3">
                <span className="text-xs font-bold text-slate-800 block">Link an Ingredient to Recipe:</span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <select
                      value={selectedIngredientId}
                      onChange={e => setSelectedIngredientId(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >
                      {ingredients.map(ing => (
                        <option key={ing.id} value={ing.id}>
                          {ing.name} ({ing.availableQuantity} {ing.unit} in stock @ ₹{ing.unitCost}/{ing.unit})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="number"
                      required
                      step="0.01"
                      min="0.001"
                      value={ingredientQty}
                      onChange={e => setIngredientQty(e.target.value)}
                      placeholder="Qty required"
                      className="w-full px-3 py-2 text-xs font-mono font-bold bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold shrink-0 shadow-xs transition-colors"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
