'use client';

import React from 'react';
import { Home, Search, Compass, MessageCircle, Heart, PlusSquare, User, Sun, Moon } from 'lucide-react';
import { useUI } from '../../context/UIContext';

const Instagram = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function Navigation() {
  const { theme, toggleTheme } = useUI();

  const navItems = [
    { icon: Home, label: 'Home', active: true },
    { icon: Search, label: 'Search' },
    { icon: Compass, label: 'Explore' },
    { icon: MessageCircle, label: 'Messages', badge: 3 },
    { icon: Heart, label: 'Notifications' },
    { icon: PlusSquare, label: 'Create' },
    { icon: User, label: 'Profile' },
  ];

  return (
    <>
      {/* Mobile Top Header */}
      <header className="fixed top-0 inset-x-0 h-[53px] bg-white dark:bg-black border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between px-4 z-40 md:hidden select-none">
        <span className="text-xl font-bold font-serif italic text-zinc-900 dark:text-white">
          Instagram
        </span>
        <div className="flex items-center gap-1">
          {/* Theme Switcher */}
          <button
            onClick={toggleTheme}
            className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-full transition-colors text-zinc-800 dark:text-zinc-200"
            aria-label="Toggle light or dark theme"
          >
            {theme === 'dark' ? <Sun className="w-5.5 h-5.5" /> : <Moon className="w-5.5 h-5.5" />}
          </button>
          <button className="relative p-2 text-zinc-800 dark:text-zinc-200" aria-label="Inbox">
            <MessageCircle className="w-6 h-6" />
            <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 rounded-full text-[9px] font-bold text-white flex items-center justify-center">
              3
            </span>
          </button>
        </div>
      </header>

      {/* Desktop Sidebar Layout */}
      <nav className="fixed left-0 top-0 bottom-0 w-[72px] lg:w-[244px] border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black p-3 lg:p-6 flex flex-col justify-between z-40 hidden md:flex select-none">
        <div className="space-y-8">
          {/* Instagram Logo */}
          <div className="flex items-center gap-3 py-2 px-3">
            <Instagram className="w-7 h-7 shrink-0 text-zinc-900 dark:text-white" />
            <span className="text-xl font-bold font-serif italic text-zinc-900 dark:text-white hidden lg:block">
              Instagram
            </span>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-1.5">
            {navItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={idx}
                  className={`flex items-center gap-4 py-3 px-3 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-900 active:scale-98 transition-all text-left group w-full ${
                    item.active
                      ? 'text-zinc-900 dark:text-white font-bold'
                      : 'text-zinc-700 dark:text-zinc-300 font-normal'
                  }`}
                  aria-label={item.label}
                >
                  <div className="relative shrink-0">
                    <Icon className="w-6.5 h-6.5 group-hover:scale-105 transition-transform" />
                    {item.badge && (
                      <span className="absolute -top-1.5 -right-1.5 w-4.5 h-4.5 bg-red-500 rounded-full text-[9px] font-bold text-white flex items-center justify-center">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <span className="text-sm hidden lg:block truncate">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Lower footer actions: theme switcher */}
        <div>
          <button
            onClick={toggleTheme}
            className="flex items-center gap-4 py-3 px-3 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-900 active:scale-98 transition-all text-left text-zinc-700 dark:text-zinc-300 w-full"
            aria-label="Toggle color theme"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-6.5 h-6.5 shrink-0 text-yellow-400" />
                <span className="text-sm hidden lg:block">Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="w-6.5 h-6.5 shrink-0 text-slate-800" />
                <span className="text-sm hidden lg:block">Dark Mode</span>
              </>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 inset-x-0 h-[53px] border-t border-zinc-200 dark:border-zinc-800 bg-white/85 dark:bg-black/85 backdrop-blur-md flex items-center justify-around z-40 md:hidden select-none">
        {navItems
          .filter((item) => ['Home', 'Explore', 'Create', 'Profile'].includes(item.label))
          .map((item, idx) => {
            const Icon = item.icon;
            return (
              <button
                key={idx}
                className={`p-3 active:scale-90 transition-all ${
                  item.active ? 'text-zinc-900 dark:text-white' : 'text-zinc-500 dark:text-zinc-400'
                }`}
                aria-label={item.label}
              >
                <Icon className="w-6.5 h-6.5" />
              </button>
            );
          })}
      </nav>
    </>
  );
}
