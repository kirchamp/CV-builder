import React from 'react';
import type { CustomSection, CustomSectionItem } from '../../types/resume';
import { Layers, Plus, Trash2 } from 'lucide-react';

interface CustomSectionEditorProps {
  customSections: CustomSection[];
  onChange: (sections: CustomSection[]) => void;
}

export const CustomSectionEditor: React.FC<CustomSectionEditorProps> = ({
  customSections,
  onChange,
}) => {
  const addSection = () => {
    const newSection: CustomSection = {
      id: `cust-${Date.now()}`,
      title: 'Additional Section',
      items: [
        {
          id: `item-${Date.now()}`,
          title: '',
          subtitle: '',
          date: '',
          description: '',
        },
      ],
    };
    onChange([...customSections, newSection]);
  };

  const updateSectionTitle = (index: number, title: string) => {
    const next = [...customSections];
    next[index] = { ...next[index], title };
    onChange(next);
  };

  const removeSection = (id: string) => {
    onChange(customSections.filter((s) => s.id !== id));
  };

  const addItem = (sectionIndex: number) => {
    const sec = customSections[sectionIndex];
    const newItem: CustomSectionItem = {
      id: `item-${Date.now()}`,
      title: '',
      subtitle: '',
      date: '',
      description: '',
    };
    const next = [...customSections];
    next[sectionIndex] = {
      ...sec,
      items: [...sec.items, newItem],
    };
    onChange(next);
  };

  const updateItem = (
    sectionIndex: number,
    itemIndex: number,
    field: keyof CustomSectionItem,
    val: string
  ) => {
    const sec = customSections[sectionIndex];
    const newItems = [...sec.items];
    newItems[itemIndex] = { ...newItems[itemIndex], [field]: val };
    const next = [...customSections];
    next[sectionIndex] = { ...sec, items: newItems };
    onChange(next);
  };

  const removeItem = (sectionIndex: number, itemId: string) => {
    const sec = customSections[sectionIndex];
    const next = [...customSections];
    next[sectionIndex] = {
      ...sec,
      items: sec.items.filter((item) => item.id !== itemId),
    };
    onChange(next);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between pb-2 border-b border-slate-700/60">
        <h3 className="text-sm font-semibold text-white flex items-center gap-2">
          <Layers size={16} className="text-blue-400" />
          Custom Sections ({customSections.length})
        </h3>
        <button
          type="button"
          onClick={addSection}
          className="flex items-center gap-1 text-xs bg-blue-600 hover:bg-blue-500 text-white font-medium px-2.5 py-1 rounded-md transition"
        >
          <Plus size={14} /> Add Section
        </button>
      </div>

      {customSections.length === 0 ? (
        <div className="text-center py-6 border border-dashed border-slate-700 rounded-lg text-slate-400 text-xs">
          Need extra sections like "Publications", "Awards", "Volunteering", or "Languages"? Click "Add Section".
        </div>
      ) : (
        <div className="space-y-4">
          {customSections.map((sec, sIdx) => (
            <div
              key={sec.id}
              className="bg-slate-800/60 border border-slate-700/80 rounded-lg p-3.5 space-y-3"
            >
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={sec.title}
                  onChange={(e) => updateSectionTitle(sIdx, e.target.value)}
                  placeholder="Section Title (e.g. Publications, Volunteer Work)"
                  className="flex-1 bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs font-bold text-white focus:outline-none focus:border-blue-500"
                />
                <button
                  type="button"
                  onClick={() => addItem(sIdx)}
                  className="text-xs bg-slate-700 hover:bg-slate-600 text-white px-2 py-1.5 rounded flex items-center gap-1"
                >
                  <Plus size={12} /> Add Item
                </button>
                <button
                  type="button"
                  onClick={() => removeSection(sec.id)}
                  className="text-slate-400 hover:text-red-400 p-1 rounded"
                  title="Delete entire section"
                >
                  <Trash2 size={14} />
                </button>
              </div>

              {/* Items in custom section */}
              <div className="space-y-2 pt-2 border-t border-slate-700/40">
                {sec.items.map((item, iIdx) => (
                  <div
                    key={item.id}
                    className="bg-slate-900/80 border border-slate-800 rounded p-2.5 space-y-2"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-[11px] text-slate-400 font-medium">Item #{iIdx + 1}</span>
                      <button
                        type="button"
                        onClick={() => removeItem(sIdx, item.id)}
                        className="text-slate-500 hover:text-red-400 p-0.5"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={item.title}
                        onChange={(e) => updateItem(sIdx, iIdx, 'title', e.target.value)}
                        placeholder="Item Title (e.g. Keynote at Tech Conf)"
                        className="bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                      />
                      <input
                        type="text"
                        value={item.subtitle || ''}
                        onChange={(e) => updateItem(sIdx, iIdx, 'subtitle', e.target.value)}
                        placeholder="Subtitle / Role / Organization"
                        className="bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                      />
                      <input
                        type="text"
                        value={item.date || ''}
                        onChange={(e) => updateItem(sIdx, iIdx, 'date', e.target.value)}
                        placeholder="Date (e.g. 2023-09)"
                        className="bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                      />
                      <input
                        type="text"
                        value={item.description || ''}
                        onChange={(e) => updateItem(sIdx, iIdx, 'description', e.target.value)}
                        placeholder="Brief description or context"
                        className="bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
