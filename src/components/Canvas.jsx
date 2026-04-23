import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { Rnd } from 'react-rnd';
import { X } from 'lucide-react';

import Header from './Header';
import Section from './Section';
import Footer from './Footer';
import Text from './Text';
import Button from './Button';

const COMPONENT_MAP = {
  header: Header,
  section: Section,
  footer: Footer,
  text: Text,
  button: Button,
};

export default function Canvas({ elements, mode, updateElement, removeElement, selectedElementId, onSelectElement }) {
  const { setNodeRef, isOver } = useDroppable({
    id: 'canvas',
  });

  const isEditMode = mode === 'edit';

  return (
    <main 
      ref={setNodeRef}
      onClick={() => onSelectElement && onSelectElement(null)}
      className={`flex-1 relative overflow-auto bg-white min-h-full ${
        isOver ? 'bg-blue-50/50' : ''
      }`}
    >
      {elements.map((el) => {
        const Component = COMPONENT_MAP[el.type];
        if (!Component) return null;

        const isSelected = selectedElementId === el.id;

        return (
          <Rnd
            key={el.id}
            bounds="parent"
            position={{ x: el.x, y: el.y }}
            size={{ width: el.width, height: el.height }}
            onDragStart={(e) => {
              if (isEditMode && onSelectElement) onSelectElement(el.id);
            }}
            onDragStop={(e, d) => {
              if (!isEditMode) return;
              updateElement(el.id, { x: d.x, y: d.y });
            }}
            onResizeStop={(e, direction, ref, delta, position) => {
              if (!isEditMode) return;
              updateElement(el.id, {
                width: ref.style.width,
                height: ref.style.height,
                ...position,
              });
            }}
            disableDragging={!isEditMode}
            enableResizing={isEditMode}
            className={`absolute group ${
              isEditMode ? 'hover:ring-2 hover:ring-blue-400 dashed-border cursor-pointer' : ''
            } ${isSelected && isEditMode ? 'ring-2 ring-blue-500' : ''}`}
            style={{ zIndex: isSelected ? 20 : 10 }}
            onClick={(e) => {
              e.stopPropagation();
              if (isEditMode && onSelectElement) onSelectElement(el.id);
            }}
          >
            {isEditMode && (
              <button
                onMouseDown={(e) => {
                  e.stopPropagation();
                  removeElement(el.id);
                }}
                className="absolute -top-3 -right-3 bg-red-500 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-auto shadow-md hover:bg-red-600 cursor-pointer"
                title="Remove component"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            {/* Overlay to prevent interactions in edit mode if needed, 
                or pointer-events-none on children in edit mode to avoid selecting text while dragging */}
            <div className={`w-full h-full ${isEditMode ? 'pointer-events-none' : ''}`}>
              <Component elementProps={el.props || {}} />
            </div>
          </Rnd>
        );
      })}

      {elements.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center text-gray-400">
            <div className="w-16 h-16 mx-auto mb-4 border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center">
              <span className="text-2xl">+</span>
            </div>
            <p className="font-medium">Drag components here</p>
          </div>
        </div>
      )}
    </main>
  );
}
