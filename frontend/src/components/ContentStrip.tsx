import React, { useMemo } from "react";
import { Trash2, X } from "lucide-react";
import { CATALOG_BY_ID } from "../data/catalog";
import { BouquetItem } from "../types/bouquet";

interface ContentStripProps {
  items: BouquetItem[];
  theme: string;
  onSelectByCatalogId: (catalogId: string) => void;
  onRemoveCatalogType: (catalogId: string) => void;
  onClearBouquet: () => void;
}

export const ContentStrip: React.FC<ContentStripProps> = ({
  items,
  theme,
  onSelectByCatalogId,
  onRemoveCatalogType,
  onClearBouquet,
}) => {
  const grouped = useMemo(() => {
    const map = new Map<
      string,
      { catalogId: string; name: string; count: number; sprite: string }
    >();
    for (const item of items) {
      const spec = CATALOG_BY_ID[item.catalogId];
      if (!spec) continue;
      const existing = map.get(item.catalogId);
      if (existing) {
        existing.count += 1;
      } else {
        const variant = spec.variants[item.variantIndex] ?? spec.variants[0];
        map.set(item.catalogId, {
          catalogId: item.catalogId,
          name: spec.name,
          count: 1,
          sprite: variant.spritePath,
        });
      }
    }
    return Array.from(map.values());
  }, [items]);

  return (
    <div className="h-[54px] px-4 bg-[#FAF4EA] border-t border-[#E6DAC8] flex items-center justify-between gap-3 shrink-0">
      {/* Scrollable flower chips */}
      <div className="flex-1 flex items-center gap-2 overflow-x-auto py-1 custom-scrollbar">
        {grouped.length === 0 ? (
          <span className="text-xs text-[#9A8573] italic">
            Your bouquet is empty — click + Add or drag a flower from the Flower
            Market.
          </span>
        ) : (
          grouped.map((g) => (
            <div
              key={g.catalogId}
              className="inline-flex items-center gap-1.5 pl-2 pr-1.5 py-1 rounded-xl bg-[#FFFDF9] border border-[#E3D5C1] text-xs text-[#453830] shrink-0 hover:border-[#C7B39B] transition"
            >
              <button
                type="button"
                onClick={() => onSelectByCatalogId(g.catalogId)}
                className="inline-flex items-center gap-1.5 font-medium"
                title={`Select ${g.name}`}
              >
                <img
                  src={g.sprite}
                  alt={g.name}
                  className="w-4 h-4 pixelated"
                />
                <span>{g.name}</span>
                <span className="text-[#8E7866] font-semibold">×{g.count}</span>
              </button>
              <button
                type="button"
                onClick={() => onRemoveCatalogType(g.catalogId)}
                className="p-0.5 rounded-md text-[#9A8573] hover:text-[#A43D55] hover:bg-[#FCEBEC] transition"
                title={`Remove all ${g.name}`}
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))
        )}
      </div>

      {/* Right summary + Clear Bouquet */}
      <div className="flex items-center gap-3 shrink-0">
        <div className="text-right hidden sm:block leading-tight">
          <div className="text-xs font-semibold text-[#453830]">
            {items.length} {items.length === 1 ? "stem" : "stems"}
          </div>

          <div className="text-[11px] text-[#8E7866]">
            {items.length === 0 ? "Your bouquet is waiting to bloom." : theme}
          </div>
        </div>

        <button
          type="button"
          onClick={onClearBouquet}
          disabled={items.length === 0}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFFDF9] border border-[#E2D4C0] hover:bg-[#FCEBEC] hover:border-[#DFA8B3] hover:text-[#A43D55] text-xs font-medium text-[#5B473C] disabled:opacity-40 disabled:cursor-not-allowed transition"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear bouquet</span>
        </button>
      </div>
    </div>
  );
};
