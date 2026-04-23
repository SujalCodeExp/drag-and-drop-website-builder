import React from 'react';

export default function Header({ elementProps = {} }) {
  const {
    fontColor = 'text-gray-900',
    fontSize = 'text-xl',
    logoShape = 'rounded-lg',
  } = elementProps;

  return (
    <header className="w-full h-full bg-white border-b border-gray-100 flex items-center justify-between px-8 shadow-sm">
      <div className="flex items-center gap-2">
        {logoShape !== 'none' && (
          <div className={`w-8 h-8 bg-blue-600 ${logoShape}`}></div>
        )}
        <span className={`font-bold ${fontSize} ${fontColor}`}>BrandName</span>
      </div>
      <nav className="flex gap-6">
        <a href="#" className="text-sm font-medium text-blue-600">Home</a>
        <a href="#" className="text-sm font-medium text-gray-500 hover:text-gray-900">About</a>
        <a href="#" className="text-sm font-medium text-gray-500 hover:text-gray-900">Services</a>
        <a href="#" className="text-sm font-medium text-gray-500 hover:text-gray-900">Contact</a>
      </nav>
      <div>
        <button className="bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
          Login
        </button>
      </div>
    </header>
  );
}
