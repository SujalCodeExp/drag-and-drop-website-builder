import React from 'react';

export default function PropertiesPanel({ selectedElement, updateElement, mode }) {
  if (mode !== 'edit' || !selectedElement) {
    return (
      <aside className="w-[250px] bg-white border-l border-gray-200 shrink-0 h-full overflow-y-auto p-4 hidden md:block">
        <div className="text-sm text-gray-500 text-center mt-10">
          Select an element to edit its properties
        </div>
      </aside>
    );
  }

  const { id, type, props = {} } = selectedElement;

  const handleChange = (key, value) => {
    updateElement(id, {
      props: { ...props, [key]: value },
    });
  };

  const renderHeaderProperties = () => {
    return (
      <div className="flex flex-col gap-4">
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">Font Color</label>
          <select 
            value={props.fontColor || 'text-gray-900'} 
            onChange={(e) => handleChange('fontColor', e.target.value)}
            className="w-full text-sm border border-gray-300 rounded p-1.5 focus:outline-none focus:border-blue-500"
          >
            <option value="text-gray-900">Dark Gray</option>
            <option value="text-blue-600">Blue</option>
            <option value="text-red-600">Red</option>
            <option value="text-green-600">Green</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">Font Size</label>
          <select 
            value={props.fontSize || 'text-xl'} 
            onChange={(e) => handleChange('fontSize', e.target.value)}
            className="w-full text-sm border border-gray-300 rounded p-1.5 focus:outline-none focus:border-blue-500"
          >
            <option value="text-sm">Small</option>
            <option value="text-base">Medium</option>
            <option value="text-lg">Large</option>
            <option value="text-xl">Extra Large</option>
            <option value="text-2xl">2XL</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">Logo Shape</label>
          <select 
            value={props.logoShape || 'rounded-lg'} 
            onChange={(e) => handleChange('logoShape', e.target.value)}
            className="w-full text-sm border border-gray-300 rounded p-1.5 focus:outline-none focus:border-blue-500"
          >
            <option value="rounded-none">Square</option>
            <option value="rounded-lg">Rounded</option>
            <option value="rounded-full">Circle</option>
            <option value="none">None (Hide)</option>
          </select>
        </div>
      </div>
    );
  };

  const renderFooterProperties = () => {
    const contactLinks = props.contactLinks || [
      { id: '1', text: 'hello@brandname.com', url: 'mailto:hello@brandname.com' },
      { id: '2', text: '+1 234 567 890', url: 'tel:+1234567890' }
    ];

    const updateLink = (linkId, field, val) => {
      handleChange('contactLinks', contactLinks.map(link => 
        link.id === linkId ? { ...link, [field]: val } : link
      ));
    };

    const addLink = () => {
      handleChange('contactLinks', [...contactLinks, { id: Date.now().toString(), text: 'New Link', url: '#' }]);
    };

    const removeLink = (linkId) => {
      handleChange('contactLinks', contactLinks.filter(l => l.id !== linkId));
    };

    return (
      <div className="flex flex-col gap-4">
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-2">Contact Links</label>
          {contactLinks.map((link, index) => (
            <div key={link.id} className="mb-3 p-2 border border-gray-200 rounded relative group">
              <button 
                onClick={() => removeLink(link.id)}
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-[10px] opacity-0 group-hover:opacity-100"
              >
                ×
              </button>
              <input 
                type="text" 
                value={link.text} 
                onChange={(e) => updateLink(link.id, 'text', e.target.value)}
                placeholder="Display Text"
                className="w-full text-xs border border-gray-300 rounded p-1 mb-1 focus:outline-none focus:border-blue-500"
              />
              <input 
                type="text" 
                value={link.url} 
                onChange={(e) => updateLink(link.id, 'url', e.target.value)}
                placeholder="URL (e.g. mailto:)"
                className="w-full text-xs border border-gray-300 rounded p-1 focus:outline-none focus:border-blue-500"
              />
            </div>
          ))}
          <button 
            onClick={addLink}
            className="w-full py-1.5 bg-gray-100 hover:bg-gray-200 text-xs font-medium rounded text-gray-700"
          >
            + Add Link
          </button>
        </div>
      </div>
    );
  };

  return (
    <aside className="w-[250px] bg-white border-l border-gray-200 shrink-0 h-full overflow-y-auto p-4">
      <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">
        {type.charAt(0).toUpperCase() + type.slice(1)} Properties
      </h2>
      {type === 'header' && renderHeaderProperties()}
      {type === 'footer' && renderFooterProperties()}
      {type !== 'header' && type !== 'footer' && (
        <div className="text-sm text-gray-500">No editable properties for this component yet.</div>
      )}
    </aside>
  );
}
