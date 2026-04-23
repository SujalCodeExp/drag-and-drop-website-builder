import React, { useState, useEffect } from 'react';
import { DndContext, useSensor, useSensors, PointerSensor } from '@dnd-kit/core';
import { v4 as uuidv4 } from 'uuid';

import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Canvas from './components/Canvas';
import PropertiesPanel from './components/PropertiesPanel';

const DEFAULT_SIZES = {
  header: { width: '100%', height: 80 },
  section: { width: '100%', height: 400 },
  footer: { width: '100%', height: 250 },
  text: { width: 300, height: 100 },
  button: { width: 150, height: 50 },
};

export default function App() {
  const [mode, setMode] = useState('edit');
  const [selectedElementId, setSelectedElementId] = useState(null);
  
  // Load initial state from local storage or default to empty array
  const [elements, setElements] = useState(() => {
    const saved = localStorage.getItem('builderX_elements');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse elements from local storage');
        return [];
      }
    }
    return [];
  });

  // Save to local storage whenever elements change
  useEffect(() => {
    localStorage.setItem('builderX_elements', JSON.stringify(elements));
  }, [elements]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8, // Require 8px movement before drag starts
      },
    })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;

    // Check if dragged from sidebar and dropped over canvas
    if (active.data.current?.isSidebarItem && over?.id === 'canvas') {
      const type = active.data.current.type;
      const defaultSize = DEFAULT_SIZES[type] || { width: 200, height: 100 };
      
      const newElement = {
        id: uuidv4(),
        type,
        x: 50, // Default drop X position
        y: elements.length * 20 + 50, // Stagger default Y position slightly
        width: defaultSize.width,
        height: defaultSize.height,
        props: {}, // Initialize empty props
      };

      setElements((prev) => [...prev, newElement]);
      setSelectedElementId(newElement.id);
    }
  };

  const updateElement = (id, updates) => {
    setElements((prev) =>
      prev.map((el) => (el.id === id ? { ...el, ...updates } : el))
    );
  };

  const removeElement = (id) => {
    setElements((prev) => prev.filter((el) => el.id !== id));
    if (selectedElementId === id) {
      setSelectedElementId(null);
    }
  };

  const selectedElement = elements.find(el => el.id === selectedElementId);

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-gray-100">
      <Navbar mode={mode} setMode={setMode} />
      
      <div className="flex flex-1 overflow-hidden">
        <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
          <Sidebar mode={mode} />
          <Canvas 
            elements={elements} 
            mode={mode} 
            updateElement={updateElement} 
            removeElement={removeElement}
            selectedElementId={selectedElementId}
            onSelectElement={setSelectedElementId}
          />
          <PropertiesPanel 
            mode={mode}
            selectedElement={selectedElement}
            updateElement={updateElement}
          />
        </DndContext>
      </div>
    </div>
  );
}
