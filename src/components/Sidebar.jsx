import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { LayoutTemplate, Square, LayoutGrid, Type, MousePointerClick } from 'lucide-react';

const ITEMS = [
  { id: 'header', label: 'Header', icon: LayoutTemplate },
  { id: 'section', label: 'Section', icon: Square },
  { id: 'footer', label: 'Footer', icon: LayoutGrid },
  { id: 'text', label: 'Text', icon: Type },
  { id: 'button', label: 'Button', icon: MousePointerClick },
];

function DraggableItem({ id, label, icon: Icon }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `sidebar-${id}`,
    data: {
      type: id,
      isSidebarItem: true,
    },
  });

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={`flex flex-col items-center justify-center p-4 rounded-xl border border-gray-800 bg-gray-900 cursor-grab hover:bg-gray-800 hover:border-gray-700 transition-all ${
        isDragging ? 'opacity-50 border-blue-500' : ''
      }`}
    >
      <Icon className="w-8 h-8 mb-2 text-gray-400" />
      <span className="text-sm font-medium text-gray-300">{label}</span>
    </div>
  );
}

export default function Sidebar({ mode }) {
  if (mode === 'preview') return null;

  return (
    <aside className="w-[250px] bg-[#0f172a] border-r border-gray-800 shrink-0 h-full overflow-y-auto p-4 flex flex-col gap-6">
      <div>
        <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">Components</h2>
        <div className="grid grid-cols-2 gap-3">
          {ITEMS.map((item) => (
            <DraggableItem key={item.id} {...item} />
          ))}
        </div>
      </div>
    </aside>
  );
}
