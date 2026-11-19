// src/components/auth/AuthModal.tsx
import React, { useState } from 'react';
import { User, UserRole } from '../../types';
import {
  X,
  User as UserIcon,
  ShieldCheck,
  ChefHat,
  GraduationCap,
  Sparkles,
  ArrowRight,
  Lock,
  Mail
} from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectUser: (user: User) => void;
  onRegisterStudent: (data: { name: string; email: string; rollNo: string; department: string; phone: string }) => void;
  currentUser: User;
  allUsers: User[];
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onSelectUser,
  onRegisterStudent,
  currentUser,
  allUsers
}) => {
  const [tab, setTab] = useState<'demo' | 'register' | 'login'>('demo');

  // Registration Form State
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regRollNo, setRegRollNo] = useState('');
  const [regDept, setRegDept] = useState('Computer Science & Engg');
  const [regPhone, setRegPhone] = useState('+91 98765 00000');

  // Login Form State
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('campus123');

  if (!isOpen) return null;

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    onRegisterStudent({
      name: regName,
      email: regEmail,
      rollNo: regRollNo,
      department: regDept,
      phone: regPhone
    });
    onClose();
  };

  const handleCustomLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const existing = allUsers.find(u => u.email.toLowerCase() === loginEmail.toLowerCase());
    if (existing) {
      onSelectUser(existing);
      onClose();
    } else {
      alert('Demo user not found. Please click any of the 1-Click Demo Profiles!');
    }
  };

  const demoStudent = allUsers.find(u => u.role === 'student') || allUsers[0];
  const demoAdmin = allUsers.find(u => u.role === 'admin') || allUsers[2];
  const demoKitchen = allUsers.find(u => u.role === 'kitchen') || allUsers[3];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/65 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-900 text-white">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-amber-400" />
            <h3 className="font-bold text-sm tracking-wide">Campus Canteen Authentication</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-slate-200 text-xs font-bold">
          <button
            onClick={() => setTab('demo')}
            className={`flex-1 py-3 text-center transition-colors border-b-2 flex items-center justify-center gap-1.5 ${
              tab === 'demo'
                ? 'border-amber-600 text-amber-600 bg-amber-50/50'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>1-Click Switch</span>
          </button>
          <button
            onClick={() => setTab('register')}
            className={`flex-1 py-3 text-center transition-colors border-b-2 flex items-center justify-center gap-1.5 ${
              tab === 'register'
                ? 'border-amber-600 text-amber-600 bg-amber-50/50'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <UserIcon className="w-3.5 h-3.5" />
            <span>Student Register</span>
          </button>
          <button
            onClick={() => setTab('login')}
            className={`flex-1 py-3 text-center transition-colors border-b-2 flex items-center justify-center gap-1.5 ${
              tab === 'login'
                ? 'border-amber-600 text-amber-600 bg-amber-50/50'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Sign In</span>
          </button>
        </div>

        {/* Content based on Tab */}
        <div className="p-6">
          {tab === 'demo' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-500 leading-relaxed">
                Switch seamlessly between roles to evaluate the complete Campus Canteen ecosystem:
              </p>

              {/* 1. Student Demo Button */}
              {demoStudent && (
                <button
                  onClick={() => {
                    onSelectUser(demoStudent);
                    onClose();
                  }}
                  className={`w-full p-3.5 rounded-xl border-2 text-left flex items-center gap-3 transition-all ${
                    currentUser.role === 'student'
                      ? 'border-amber-600 bg-amber-50/70 shadow-xs'
                      : 'border-slate-200 hover:border-amber-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-bold text-xs text-slate-900">{demoStudent.name}</p>
                      <span className="text-[10px] font-bold uppercase bg-amber-100 text-amber-800 px-2 py-0.2 rounded-md">
                        Student Role
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5 font-mono">
                      Roll: {demoStudent.rollNo} • Cart & Live Tracker
                    </p>
                  </div>
                </button>
              )}

              {/* 2. Admin Demo Button */}
              {demoAdmin && (
                <button
                  onClick={() => {
                    onSelectUser(demoAdmin);
                    onClose();
                  }}
                  className={`w-full p-3.5 rounded-xl border-2 text-left flex items-center gap-3 transition-all ${
                    currentUser.role === 'admin'
                      ? 'border-purple-600 bg-purple-50/70 shadow-xs'
                      : 'border-slate-200 hover:border-purple-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-bold text-xs text-slate-900">{demoAdmin.name}</p>
                      <span className="text-[10px] font-bold uppercase bg-purple-100 text-purple-800 px-2 py-0.2 rounded-md">
                        Admin Role
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Menu, Inventory, Recipes & Analytics
                    </p>
                  </div>
                </button>
              )}

              {/* 3. Kitchen Staff Demo Button */}
              {demoKitchen && (
                <button
                  onClick={() => {
                    onSelectUser(demoKitchen);
                    onClose();
                  }}
                  className={`w-full p-3.5 rounded-xl border-2 text-left flex items-center gap-3 transition-all ${
                    currentUser.role === 'kitchen'
                      ? 'border-emerald-600 bg-emerald-50/70 shadow-xs'
                      : 'border-slate-200 hover:border-emerald-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
                    <ChefHat className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-bold text-xs text-slate-900">{demoKitchen.name}</p>
                      <span className="text-[10px] font-bold uppercase bg-emerald-100 text-emerald-800 px-2 py-0.2 rounded-md">
                        Kitchen Staff
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Live KDS Order Queue & Recipe Deductions
                    </p>
                  </div>
                </button>
              )}
            </div>
          )}

          {tab === 'register' && (
            <form onSubmit={handleRegister} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Student Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Vikramaditya Singh"
                  value={regName}
                  onChange={e => setRegName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">College Roll No *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 23CS105"
                    value={regRollNo}
                    onChange={e => setRegRollNo(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono uppercase focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Department</label>
                  <input
                    type="text"
                    placeholder="e.g. CSE / Mechanical"
                    value={regDept}
                    onChange={e => setRegDept(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Campus Email *</label>
                <input
                  type="email"
                  required
                  placeholder="student@campus.edu.in"
                  value={regEmail}
                  onChange={e => setRegEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Mobile Number (SMS)</label>
                <input
                  type="text"
                  placeholder="+91 98765 43210"
                  value={regPhone}
                  onChange={e => setRegPhone(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-xs transition-colors mt-2"
              >
                <span>Register & Start Ordering</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {tab === 'login' && (
            <form onSubmit={handleCustomLogin} className="space-y-3.5 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="Enter email (e.g. admin@canteen.campus.edu.in)"
                    value={loginEmail}
                    onChange={e => setLoginEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={loginPassword}
                    onChange={e => setLoginPassword(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="p-2.5 bg-slate-100 rounded-xl text-[11px] text-slate-600">
                <p>💡 Tip: Use the <strong>"1-Click Switch"</strong> tab to log in immediately as Student, Admin, or Kitchen Staff without typing!</p>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-xs transition-colors"
              >
                <span>Sign In to Canteen</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
