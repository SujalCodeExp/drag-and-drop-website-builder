import React from 'react';

export default function Section() {
  return (
    <section className="w-full h-full bg-[#f8fafc] flex flex-col items-center justify-center p-8 text-center">
      <div className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-blue-600 uppercase bg-blue-100 rounded-full">
        Welcome
      </div>
      <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
        Build Websites <br className="hidden md:block" /> Visually
      </h1>
      <p className="text-lg text-gray-500 mb-8 max-w-2xl">
        Drag, drop, and customize components to create stunning websites — no code required.
      </p>
      <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl">
        Get Started
      </button>
    </section>
  );
}
