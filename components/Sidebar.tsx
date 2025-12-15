import React from 'react';
import { Phone, BookOpen, Heart, ShieldAlert, Wind, Zap, PenTool, MessageCircle, Flower } from 'lucide-react';
import { EMERGENCY_CONTACTS, WELLNESS_TIPS, MODE_LABELS } from '../constants';
import { AppView, AIMode } from '../types';

interface SidebarProps {
  currentView: AppView;
  currentMode: AIMode;
  onChangeView: (view: AppView) => void;
  onChangeMode: (mode: AIMode) => void;
  isMobileOpen: boolean;
  closeMobile: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  currentView, 
  currentMode,
  onChangeView, 
  onChangeMode,
  isMobileOpen, 
  closeMobile 
}) => {
  return (
    <div className={`
      fixed inset-y-0 left-0 z-30 w-72 bg-pink-50 border-r border-pink-200 shadow-xl transform transition-transform duration-300 ease-in-out
      md:relative md:translate-x-0 flex flex-col
      ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
    `}>
      <div className="p-6 border-b border-pink-200 flex items-center gap-3">
        <div className="w-9 h-9 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 shadow-sm">
          <Flower size={24} fill="currentColor" className="text-emerald-500" />
        </div>
        <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">SOS Mood</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Modes Section */}
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2 mb-3">Chế độ trò chuyện</p>
          <div className="space-y-2">
            {(Object.keys(MODE_LABELS) as AIMode[]).map((mode) => {
              const info = MODE_LABELS[mode];
              const isSelected = currentMode === mode && currentView === AppView.CHAT;
              
              let Icon = Heart;
              let iconColorClass = "text-rose-500";
              let bgColorClass = "bg-rose-100";
              
              if (mode === AIMode.MOTIVATION) {
                Icon = Zap;
                iconColorClass = "text-amber-500";
                bgColorClass = "bg-amber-100";
              }
              if (mode === AIMode.EXAM) {
                Icon = PenTool;
                iconColorClass = "text-sky-500";
                bgColorClass = "bg-sky-100";
              }

              return (
                <button
                  key={mode}
                  onClick={() => { onChangeView(AppView.CHAT); onChangeMode(mode); closeMobile(); }}
                  className={`w-full text-left px-3 py-3 rounded-xl border transition-all duration-200 group ${
                    isSelected
                      ? 'bg-white border-pink-200 shadow-sm' 
                      : 'bg-transparent border-transparent hover:bg-white/60'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-1">
                    <div className={`p-2 rounded-lg transition-colors ${isSelected ? 'bg-pink-50 shadow-sm' : bgColorClass} ${iconColorClass}`}>
                      <Icon size={18} strokeWidth={2.5} />
                    </div>
                    <span className={`font-bold ${isSelected ? 'text-emerald-800' : 'text-slate-700'}`}>
                      {info.label}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 pl-[46px] leading-tight">
                    {info.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tools Section */}
        <div className="space-y-1">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2 mb-3">Công cụ hỗ trợ</p>
          <button 
            onClick={() => { onChangeView(AppView.BREATHING); closeMobile(); }}
            className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all border ${currentView === AppView.BREATHING ? 'bg-white border-pink-200 text-teal-700 font-bold shadow-sm' : 'border-transparent text-slate-600 hover:bg-white/60'}`}
          >
             <div className={`p-1.5 rounded-lg ${currentView === AppView.BREATHING ? 'bg-teal-50 text-teal-500' : 'bg-teal-100 text-teal-600'}`}>
               <Wind size={18} strokeWidth={2.5} />
             </div>
            Hít thở thư giãn
          </button>
          <button 
            onClick={() => { onChangeView(AppView.RESOURCES); closeMobile(); }}
            className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all border ${currentView === AppView.RESOURCES ? 'bg-white border-pink-200 text-violet-700 font-bold shadow-sm' : 'border-transparent text-slate-600 hover:bg-white/60'}`}
          >
            <div className={`p-1.5 rounded-lg ${currentView === AppView.RESOURCES ? 'bg-violet-50 text-violet-500' : 'bg-violet-100 text-violet-600'}`}>
              <BookOpen size={18} strokeWidth={2.5} />
            </div>
            Mẹo & Tài liệu
          </button>
        </div>

        {/* Emergency Contacts */}
        <div className="bg-white rounded-2xl p-4 border border-red-100 mt-4 shadow-sm">
          <div className="flex items-center gap-2 mb-3 text-red-700 font-bold">
            <ShieldAlert size={20} className="fill-red-100" />
            <span>Hỗ trợ khẩn cấp</span>
          </div>
          <div className="space-y-3">
            {EMERGENCY_CONTACTS.map((contact, idx) => (
              <div key={idx} className="text-sm bg-red-50 p-2 rounded-lg border border-red-100">
                <p className="font-semibold text-slate-800">{contact.name}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Phone size={14} className="text-red-500" />
                  <a href={`tel:${contact.number.replace(/\s/g, '')}`} className="text-red-600 font-bold hover:underline">
                    {contact.number}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;