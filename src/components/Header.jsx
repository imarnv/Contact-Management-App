import React from 'react';
import { Users } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-slate-900 to-slate-800 border-b border-slate-700 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-indigo-500 rounded-lg shadow-lg">
            <Users className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Contact Management System
          </h1>
        </div>
      </div>
    </header>
  );
};

export default Header;
