// src/components/admin/CanteenSettingsView.tsx
import React, { useState } from 'react';
import { CanteenSettings } from '../../types';
import {
  Settings,
  Save,
  RotateCcw,
  Building,
  Clock,
  Percent,
  QrCode,
  ShieldAlert,
  Check
} from 'lucide-react';

interface CanteenSettingsViewProps {
  settings: CanteenSettings;
  onUpdateSettings: (settings: CanteenSettings) => void;
  onResetDemoData: () => void;
}

export const CanteenSettingsView: React.FC<CanteenSettingsViewProps> = ({
  settings,
  onUpdateSettings,
  onResetDemoData
}) => {
  const [formData, setFormData] = useState<CanteenSettings>({ ...settings });
  const [isSaved, setIsSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings(formData);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  return (
    <div className="p-4 sm:p-6 max-w-4xl mx-auto space-y-6">
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-amber-600" />
            <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
              Canteen Configuration & Preferences
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage canteen operational parameters, UPI payment handles, and campus branding.
          </p>
        </div>

        {isSaved && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-100 text-emerald-800 rounded-xl text-xs font-bold animate-in fade-in">
            <Check className="w-4 h-4" />
            <span>Settings Saved!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Campus & Canteen Identity */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
            <Building className="w-4 h-4 text-amber-600" />
            <span>Campus & Canteen Identity</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Canteen Brand Name</label>
              <input
                type="text"
                required
                value={formData.canteenName}
                onChange={e => setFormData({ ...formData, canteenName: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">College / Institute Name</label>
              <input
                type="text"
                required
                value={formData.campusName}
                onChange={e => setFormData({ ...formData, campusName: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="font-bold text-slate-700 block mb-1">Premises Location / Hall</label>
              <input
                type="text"
                value={formData.location}
                onChange={e => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
          </div>
        </div>

        {/* Operating Hours & Taxes */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
            <Clock className="w-4 h-4 text-amber-600" />
            <span>Operating Timings & Tax Policies</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Opening Time</label>
              <input
                type="text"
                value={formData.openingTime}
                onChange={e => setFormData({ ...formData, openingTime: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Closing Time</label>
              <input
                type="text"
                value={formData.closingTime}
                onChange={e => setFormData({ ...formData, closingTime: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Canteen Tax Rate (%)</label>
              <input
                type="number"
                min="0"
                max="28"
                step="0.5"
                value={formData.taxRatePercent}
                onChange={e => setFormData({ ...formData, taxRatePercent: parseFloat(e.target.value) || 0 })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono"
              />
            </div>
          </div>
        </div>

        {/* UPI Gateway Settings */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
            <QrCode className="w-4 h-4 text-amber-600" />
            <span>UPI Payment Integration</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Official UPI VPA ID</label>
              <input
                type="text"
                required
                value={formData.upiId}
                onChange={e => setFormData({ ...formData, upiId: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Merchant Display Name</label>
              <input
                type="text"
                required
                value={formData.upiMerchantName}
                onChange={e => setFormData({ ...formData, upiMerchantName: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="font-bold text-slate-700 block mb-1">Student Announcement Banner Message</label>
              <textarea
                rows={2}
                value={formData.announcementBanner || ''}
                onChange={e => setFormData({ ...formData, announcementBanner: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Reset all canteen menu, orders, and ingredient stock to fresh initial demo data?')) {
                onResetDemoData();
              }
            }}
            className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Demo Data</span>
          </button>

          <button
            type="submit"
            className="px-6 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-xs transition-colors"
          >
            <Save className="w-4 h-4" />
            <span>Save Configuration</span>
          </button>
        </div>
      </form>
    </div>
  );
};
