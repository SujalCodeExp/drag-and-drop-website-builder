import React from 'react';
import { LayoutTemplate } from 'lucide-react';

export default function Navbar({ mode, setMode }) {
  return (
    <nav className="h-16 bg-gray-900 text-white flex items-center justify-between px-6 border-b border-gray-800 shrink-0">
      <div className="flex items-center gap-2">
        <LayoutTemplate className="w-6 h-6 text-blue-500" />
        <span className="font-bold text-xl tracking-tight">BuilderX</span>
      </div>
      
      <div className="flex items-center bg-gray-800 rounded-lg p-1">
        <button
          onClick={() => setMode('edit')}
          className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
            mode === 'edit' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
          }`}
        >
          Edit
        </button>
        <button
          onClick={() => setMode('preview')}
          className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
            mode === 'preview' ? 'bg-gray-700 text-white' : 'text-gray-400 hover:text-white'
          }`}
        >
          Preview
        </button>
      </div>
    </nav>
  );
}
