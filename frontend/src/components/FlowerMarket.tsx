import React, { useMemo, useState } from 'react';
import { Plus, Search, X } from 'lucide-react';
import { CATALOG } from '../data/catalog';
import { FlowerCategory } from '../types/bouquet';

interface FlowerMarketProps {
  onAddFlower: (catalogId: string, variantIndex: number) => void;
  onDragStartCatalog: (catalogId: string, variantIndex: number) => void;
  onCloseMobile?: () => void;
}

const CATEGORIES: ('All' | FlowerCategory)[] = ['All', 'Flowers', 'Foliage', 'Extras'];

export const FlowerMarket: React.FC<FlowerMarketProps> = ({
  onAddFlower,
  onDragStartCatalog,
  onCloseMobile,
}) => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'All' | FlowerCategory>('All');
  const [selectedVariants, setSelectedVariants] = useState<Record<string, number>>({});

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();

    return CATALOG.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (!q) return true;

      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [search, category]);

  const handleVariantChange = (itemId: string, variantIndex: number, event: React.MouseEvent) => {
    event.stopPropagation();
    setSelectedVariants((prev) => ({ ...prev, [itemId]: variantIndex }));
  };

  const handleAddFlower = (itemId: string, variantIndex: number, event: React.MouseEvent) => {
    event.stopPropagation();
    onAddFlower(itemId, variantIndex);
  };

  const handleDragStart = (
    event: React.DragEvent<HTMLDivElement>,
    itemId: string,
    variantIndex: number
  ) => {
    event.dataTransfer.setData(
      'application/x-pixelbloom-stem',
      JSON.stringify({ catalogId: itemId, variantIndex })
    );
    event.dataTransfer.effectAllowed = 'copy';
    onDragStartCatalog(itemId, variantIndex);
  };

  return (
    <aside className="w-full h-full bg-[#FAF4EA] border-r border-[#E6DAC8] flex flex-col overflow-hidden">
      {/* Header */}
      <div className="px-4 pt-3.5 pb-2.5 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <h2 className="text-sm font-semibold text-[#453830] whitespace-nowrap">Flower Market</h2>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="px-2 py-0.5 rounded-full bg-[#F1E7D7] border border-[#E3D5C1] text-[11px] font-medium text-[#7C6756] whitespace-nowrap">
            {CATALOG.length} varieties
          </span>
          {onCloseMobile && (
            <button type="button" onClick={onCloseMobile} aria-label="Close flower market"
              className="lg:hidden p-1 rounded-md text-[#7C6756] hover:bg-[#EDE1CF]">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Search */}
      <div className="px-3.5 pb-2.5 shrink-0">
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-[#9A8573] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search roses, tulips, foliage..."
            aria-label="Search flowers"
            className="w-full pl-8 pr-7 py-2 rounded-xl bg-[#FFFDF9] border border-[#E4D6C3] text-xs text-[#453830] placeholder:text-[#A4907F] focus:outline-none focus:border-[#B98A95]"
          />
          {search && (
            <button type="button" onClick={() => setSearch('')} aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#9A8573] hover:text-[#453830]">
              <X className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      {/* Categories */}
      <div className="px-3.5 pb-3 shrink-0 overflow-x-auto">
        <div className="flex items-center gap-1 min-w-max">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button key={cat} type="button" onClick={() => setCategory(cat)} aria-pressed={active}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium whitespace-nowrap transition ${
                  active
                    ? 'bg-[#FFFDF9] text-[#453830] border border-[#D8C7B2] shadow-sm'
                    : 'text-[#7D6857] hover:bg-[#EFE4D4] border border-transparent'
                }`}>
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Cards */}
      <div className="flex-1 min-h-0 overflow-y-auto px-2.5 pb-4 custom-scrollbar">
        {filtered.length === 0 ? (
          <div className="text-center py-10 px-4">
            <p className="text-xs font-medium text-[#6B5749]">No matching blooms found.</p>
            <p className="text-[11px] text-[#9A8573] mt-1">Try clearing your search or switching category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2.5">
            {filtered.map((item) => {
              const variantIdx = selectedVariants[item.id] ?? 0;
              const variant = item.variants[variantIdx] ?? item.variants[0];

              return (
                <div key={item.id} draggable
                  onDragStart={(e) => handleDragStart(e, item.id, variantIdx)}
                  title={item.description}
                  className="group min-w-0 bg-[#FFFDF9] border border-[#E4D6C3] hover:border-[#C89AA6] rounded-2xl p-2 flex flex-col transition shadow-sm hover:shadow-md cursor-grab active:cursor-grabbing">
                  {/* Thumbnail */}
                  <div className="w-full aspect-square rounded-xl bg-[#F6EFE3] border border-[#EFE5D6] flex items-center justify-center overflow-hidden mb-2">
                    <img src={variant.spritePath} alt={item.name}
                      className="w-16 h-16 max-w-[75%] max-h-[75%] object-contain pixelated transition-transform duration-150 group-hover:scale-105 pointer-events-none"
                      draggable={false} />
                  </div>

                  {/* Name */}
                  <div className="px-0.5 mb-1.5 min-w-0">
                    <div className="text-[12px] font-semibold text-[#453830] leading-tight truncate">{item.name}</div>
                    <div className="text-[10px] text-[#8E7968] leading-snug truncate mt-0.5">{variant.name}</div>
                  </div>

                  {/* Variants */}
                  <div className="flex items-center gap-1 px-0.5 flex-wrap min-w-0 mb-2">
                    {item.variants.map((v, idx) => (
                      <button key={v.name} type="button" onClick={(e) => handleVariantChange(item.id, idx, e)}
                        title={v.name} aria-label={`Select ${v.name} ${item.name}`} aria-pressed={idx === variantIdx}
                        className={`relative flex items-center justify-center w-5 h-5 shrink-0 rounded-full transition ${
                          idx === variantIdx ? 'ring-2 ring-[#8E6F5E] ring-offset-1' : 'opacity-80 hover:opacity-100'
                        }`}>
                        <span className="w-2.5 h-2.5 rounded-full border border-[#D5C5B2]" style={{ backgroundColor: v.color }} />
                      </button>
                    ))}
                  </div>

                  {/* Compact add button */}
                  <button type="button" onClick={(e) => handleAddFlower(item.id, variantIdx, e)}
                    aria-label={`Add ${item.name}`}
                    className="w-full inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg bg-[#E9F1E7] hover:bg-[#D8E7D5] text-[#456D47] border border-[#C8DBC4] text-[11px] font-semibold transition shrink-0 mt-auto whitespace-nowrap">
                    <Plus className="w-3 h-3 shrink-0" />
                    Add
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </aside>
  );
};
