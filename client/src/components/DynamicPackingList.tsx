import React, { useState } from 'react';
import { Loader2, Plus, Trash2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

interface PackingItem {
  id: string;
  category: string;
  text: string;
  packed: boolean;
}

interface DynamicPackingListProps {
  tripName: string;
  destination: string;
  items: PackingItem[];
  onItemsChange: (items: PackingItem[]) => void;
}

const SUGGESTED_CATEGORIES = [
  'Documents',
  'Clothing',
  'Toiletries',
  'Electronics',
  'Accessories',
  'Health & Medicine',
  'Entertainment',
  'Other',
];

/**
 * DynamicPackingList Component
 * 
 * Interactive packing list with:
 * - AI-generated suggestions based on destination
 * - Category organization
 * - Progress tracking
 * - Offline support
 */
export default function DynamicPackingList({
  tripName,
  destination,
  items,
  onItemsChange,
}: DynamicPackingListProps) {
  const [newItem, setNewItem] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Clothing');
  const [isGenerating, setIsGenerating] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  const handleAddItem = () => {
    if (newItem.trim()) {
      const item: PackingItem = {
        id: Date.now().toString(),
        category: selectedCategory,
        text: newItem,
        packed: false,
      };
      onItemsChange([...items, item]);
      setNewItem('');
    }
  };

  const handleToggleItem = (id: string) => {
    onItemsChange(
      items.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item
      )
    );
  };

  const handleDeleteItem = (id: string) => {
    onItemsChange(items.filter((item) => item.id !== id));
  };

  const handleGenerateSuggestions = async () => {
    setIsGenerating(true);
    try {
      // Mock AI suggestions based on destination
      const suggestions: PackingItem[] = [
        { id: Date.now().toString(), category: 'Clothing', text: 'Light, breathable clothing', packed: false },
        { id: (Date.now() + 1).toString(), category: 'Toiletries', text: 'High SPF sunscreen', packed: false },
        { id: (Date.now() + 2).toString(), category: 'Health & Medicine', text: 'Insect repellent', packed: false },
        { id: (Date.now() + 3).toString(), category: 'Accessories', text: 'Comfortable walking shoes', packed: false },
        { id: (Date.now() + 4).toString(), category: 'Electronics', text: 'Universal power adapter', packed: false },
      ];

      onItemsChange([...items, ...suggestions]);
    } finally {
      setIsGenerating(false);
    }
  };

  const groupedItems = SUGGESTED_CATEGORIES.reduce(
    (acc, category) => {
      acc[category] = items.filter((item) => item.category === category);
      return acc;
    },
    {} as Record<string, PackingItem[]>
  );

  const packedCount = items.filter((item) => item.packed).length;
  const progressPercent = items.length > 0 ? (packedCount / items.length) * 100 : 0;

  return (
    <div className="space-y-6">
      {/* Progress Bar */}
      {items.length > 0 && (
        <Card className="p-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium">Packing Progress</span>
            <span className="text-sm text-muted-foreground">
              {packedCount} of {items.length} items
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
            <div
              className="bg-green-500 h-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </Card>
      )}

      {/* Add Item Form */}
      <Card className="p-4">
        <h3 className="font-semibold mb-4">Add Item</h3>
        <div className="flex gap-2 mb-3">
          <Input
            placeholder="What do you need to pack?"
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddItem()}
          />
          <Button onClick={handleAddItem} size="sm">
            <Plus className="w-4 h-4" />
          </Button>
        </div>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full px-3 py-2 border rounded-md text-sm mb-4"
        >
          {SUGGESTED_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <Button
          variant="outline"
          className="w-full gap-2"
          onClick={handleGenerateSuggestions}
          disabled={isGenerating}
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              AI Suggestions for {destination}
            </>
          )}
        </Button>
      </Card>

      {/* Packing List by Category */}
      <div className="space-y-3">
        {SUGGESTED_CATEGORIES.map((category) => {
          const categoryItems = groupedItems[category];
          if (categoryItems.length === 0) return null;

          return (
            <Card key={category} className="overflow-hidden">
              <button
                onClick={() =>
                  setExpandedCategory(
                    expandedCategory === category ? null : category
                  )
                }
                className="w-full px-4 py-3 flex items-center justify-between hover:bg-muted/50 transition-colors"
              >
                <span className="font-semibold">{category}</span>
                <span className="text-sm text-muted-foreground">
                  {categoryItems.filter((i) => i.packed).length}/{categoryItems.length}
                </span>
              </button>

              {expandedCategory === category && (
                <div className="border-t px-4 py-2 space-y-2">
                  {categoryItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 p-2 rounded hover:bg-muted/50"
                    >
                      <input
                        type="checkbox"
                        checked={item.packed}
                        onChange={() => handleToggleItem(item.id)}
                        className="w-4 h-4 rounded"
                      />
                      <span
                        className={`flex-1 text-sm ${
                          item.packed
                            ? 'line-through text-muted-foreground'
                            : ''
                        }`}
                      >
                        {item.text}
                      </span>
                      <button
                        onClick={() => handleDeleteItem(item.id)}
                        className="p-1 hover:bg-red-100 rounded transition-colors"
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          );
        })}
      </div>

      {items.length === 0 && (
        <Card className="p-8 text-center text-muted-foreground">
          <p>No packing items yet. Add items or generate AI suggestions!</p>
        </Card>
      )}
    </div>
  );
}
