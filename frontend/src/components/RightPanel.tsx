import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Layers,
  Plus,
  Trash2,
  X,
} from 'lucide-react';

import {
  BOW_STYLES,
  CATALOG_BY_ID,
  DECORATION_OPTIONS,
  RIBBON_COLORS,
  WRAPPING_STYLES,
} from '../data/catalog';

import {
  BouquetItem,
  BowStyleId,
  DecorationsState,
  RibbonColorId,
  WrappingStyleId,
} from '../types/bouquet';

interface RightPanelProps {
  selectedItem: BouquetItem | null;
  wrapping: WrappingStyleId;
  ribbonColor: RibbonColorId;
  bowStyle: BowStyleId;
  decorations: DecorationsState;

  onUpdateSelected: (patch: Partial<BouquetItem>) => void;
  onDuplicateSelected: () => void;
  onRemoveSelected: () => void;
  onLayerChange: (direction: 'forward' | 'backward') => void;

  onChangeWrapping: (id: WrappingStyleId) => void;
  onChangeRibbonColor: (id: RibbonColorId) => void;
  onChangeBowStyle: (id: BowStyleId) => void;
  onToggleDecoration: (key: keyof DecorationsState) => void;

  onCloseMobile?: () => void;
}

export const RightPanel: React.FC<RightPanelProps> = ({
  selectedItem,
  wrapping,
  ribbonColor,
  bowStyle,
  decorations,
  onUpdateSelected,
  onDuplicateSelected,
  onRemoveSelected,
  onLayerChange,
  onChangeWrapping,
  onChangeRibbonColor,
  onChangeBowStyle,
  onToggleDecoration,
  onCloseMobile,
}) => {
  const [openSections, setOpenSections] = useState({
    selected: true,
    wrapping: true,
    ribbon: true,
    decorations: true,
  });

  const toggleSection = (key: keyof typeof openSections) => {
    setOpenSections((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const selectedSpec = selectedItem
    ? CATALOG_BY_ID[selectedItem.catalogId]
    : null;

  const selectedVariant =
    selectedSpec && selectedItem
      ? selectedSpec.variants[selectedItem.variantIndex] ??
        selectedSpec.variants[0]
      : null;

  const sectionButton =
    'w-full flex items-center justify-between text-[13px] font-semibold text-[#453830] py-1';

  const sectionContent =
    'mt-2.5';

  const section =
    'border-b border-[#E8DDD0] pb-3.5';

  const smallLabel =
    'text-[11px] font-medium text-[#7A6656] mb-1.5';

  const controlButton =
    'rounded-lg border border-[#E2D4C0] bg-[#FFFDF9] hover:bg-[#F3EAE0] text-[#5B473C] transition';

  return (
    <aside className="w-full h-full min-h-0 bg-[#FAF4EA] border-l border-[#E6DAC8] flex flex-col overflow-hidden">

      {/* Header */}
      <div className="px-3.5 py-3 border-b border-[#E6DAC8] flex items-center justify-between shrink-0">
        <h2 className="text-[14px] font-semibold text-[#453830]">
          Bouquet Customization
        </h2>

        <div className="flex items-center gap-1.5 shrink-0">
          <Layers className="w-4 h-4 text-[#8D7867]" />

          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close customization panel"
              className="lg:hidden p-1 rounded-md text-[#7C6756] hover:bg-[#EDE1CF]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Scrollable Controls */}
      <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden px-3.5 py-2.5 custom-scrollbar">

        {/* Selected Flower */}
        <section className={section}>
          <button
            type="button"
            onClick={() => toggleSection('selected')}
            className={sectionButton}
          >
            <span>Selected Flower</span>

            {openSections.selected ? (
              <ChevronUp className="w-3.5 h-3.5 text-[#8D7867]" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 text-[#8D7867]" />
            )}
          </button>

          {openSections.selected && (
            <div className={sectionContent}>
              {selectedItem && selectedSpec && selectedVariant ? (
                <div className="space-y-3">

                  {/* Flower Preview */}
                  <div className="flex items-center gap-2.5 p-2 rounded-xl bg-[#FFFDF9] border border-[#E4D6C3]">
                    <div className="w-9 h-9 rounded-lg bg-[#F6EFE3] border border-[#ECE0CE] flex items-center justify-center shrink-0">
                      <img
                        src={selectedVariant.spritePath}
                        alt={selectedSpec.name}
                        className="w-7 h-7 pixelated object-contain"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="text-[12px] font-semibold text-[#453830] truncate">
                        {selectedSpec.name}
                      </div>

                      <div className="text-[10px] text-[#8D7867] truncate">
                        {selectedVariant.name}
                      </div>
                    </div>
                  </div>

                  {/* Colour Variant */}
                  <div>
                    <div className={smallLabel}>Colour Variant</div>

                    <div className="flex items-center gap-1.5 flex-wrap">
                      {selectedSpec.variants.map((v, idx) => (
                        <button
                          key={v.name}
                          type="button"
                          onClick={() =>
                            onUpdateSelected({ variantIndex: idx })
                          }
                          title={v.name}
                          aria-label={`Select ${v.name}`}
                          aria-pressed={idx === selectedItem.variantIndex}
                          className={`w-6 h-6 rounded-full border transition ${
                            idx === selectedItem.variantIndex
                              ? 'ring-2 ring-[#B94E67] ring-offset-1 border-[#FFFDF9]'
                              : 'border-[#D5C5B2] hover:scale-105'
                          }`}
                          style={{ backgroundColor: v.color }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Rotation */}
                  <div>
                    <div className="flex items-center justify-between text-[11px] text-[#7A6656] mb-1">
                      <span>Rotation</span>
                      <span className="font-medium text-[#453830]">
                        {selectedItem.rotation}°
                      </span>
                    </div>

                    <input
                      type="range"
                      min={-60}
                      max={60}
                      value={selectedItem.rotation}
                      onChange={(e) =>
                        onUpdateSelected({
                          rotation: Number(e.target.value),
                        })
                      }
                      className="w-full accent-[#B35068] h-1.5 bg-[#E6DAC8] rounded-lg cursor-pointer"
                    />
                  </div>

                  {/* Size */}
                  <div>
                    <div className="flex items-center justify-between text-[11px] text-[#7A6656] mb-1">
                      <span>Size</span>
                      <span className="font-medium text-[#453830]">
                        {Math.round(selectedItem.scale * 100)}%
                      </span>
                    </div>

                    <input
                      type="range"
                      min={60}
                      max={180}
                      value={Math.round(selectedItem.scale * 100)}
                      onChange={(e) =>
                        onUpdateSelected({
                          scale: Number(e.target.value) / 100,
                        })
                      }
                      className="w-full accent-[#B35068] h-1.5 bg-[#E6DAC8] rounded-lg cursor-pointer"
                    />
                  </div>

                  {/* Position */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] text-[#7A6656]">
                      Position
                    </span>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateSelected({ x: selectedItem.x - 6 })
                        }
                        className={`${controlButton} w-7 h-7 flex items-center justify-center`}
                        title="Nudge left"
                      >
                        <ArrowLeft className="w-3 h-3" />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          onUpdateSelected({ y: selectedItem.y - 6 })
                        }
                        className={`${controlButton} w-7 h-7 flex items-center justify-center`}
                        title="Nudge up"
                      >
                        <ArrowUp className="w-3 h-3" />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          onUpdateSelected({ y: selectedItem.y + 6 })
                        }
                        className={`${controlButton} w-7 h-7 flex items-center justify-center`}
                        title="Nudge down"
                      >
                        <ArrowDown className="w-3 h-3" />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          onUpdateSelected({ x: selectedItem.x + 6 })
                        }
                        className={`${controlButton} w-7 h-7 flex items-center justify-center`}
                        title="Nudge right"
                      >
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Layers */}
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => onLayerChange('backward')}
                      className={`${controlButton} px-2 py-2 text-[10px] font-medium`}
                    >
                      Send Backward
                    </button>

                    <button
                      type="button"
                      onClick={() => onLayerChange('forward')}
                      className={`${controlButton} px-2 py-2 text-[10px] font-medium`}
                    >
                      Bring Forward
                    </button>
                  </div>

                  {/* Duplicate and Remove */}
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={onDuplicateSelected}
                      className={`${controlButton} inline-flex items-center justify-center gap-1 px-2 py-2 text-[11px] font-medium`}
                    >
                      <Copy className="w-3 h-3" />
                      Duplicate
                    </button>

                    <button
                      type="button"
                      onClick={onRemoveSelected}
                      className={`${controlButton} inline-flex items-center justify-center gap-1 px-2 py-2 text-[11px] font-medium hover:bg-[#FCEBEC] hover:border-[#DFA8B3] hover:text-[#A43D55]`}
                    >
                      <Trash2 className="w-3 h-3" />
                      Remove
                    </button>
                  </div>
                </div>
              ) : (
                <div className="px-2.5 py-2.5 rounded-xl bg-[#F5EDE1] border border-[#E6DAC8] text-[11px] text-[#836F5E] text-center leading-relaxed">
                  Click any flower on the canvas to rotate, resize, or change its colour.
                </div>
              )}
            </div>
          )}
        </section>

        {/* Wrapping Paper */}
        <section className={`${section} mt-3`}>
          <button
            type="button"
            onClick={() => toggleSection('wrapping')}
            className={sectionButton}
          >
            <span>Wrapping Paper</span>

            {openSections.wrapping ? (
              <ChevronUp className="w-3.5 h-3.5 text-[#8D7867]" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 text-[#8D7867]" />
            )}
          </button>

          {openSections.wrapping && (
            <div className={`${sectionContent} grid grid-cols-3 gap-1.5`}>
              {WRAPPING_STYLES.map((w) => {
                const active = wrapping === w.id;

                return (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => onChangeWrapping(w.id)}
                    className={`min-w-0 min-h-[68px] p-2 rounded-xl border text-left transition flex flex-col items-start justify-center gap-1.5 ${
                      active
                        ? 'bg-[#FFFDF9] border-[#B94E67] ring-1 ring-[#B94E67]/25'
                        : 'bg-[#FFFDF9] border-[#E4D6C3] hover:border-[#C8B59E]'
                    }`}
                  >
                    <span
                      className="w-5 h-5 rounded-full border border-[#D4C3AE] shrink-0"
                      style={{ backgroundColor: w.swatch }}
                    />

                    <span className="text-[11px] font-medium text-[#453830] leading-tight">
                      {w.label}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* Ribbon & Bow */}
        <section className={`${section} mt-3`}>
          <button
            type="button"
            onClick={() => toggleSection('ribbon')}
            className={sectionButton}
          >
            <span>Ribbon &amp; Bow</span>

            {openSections.ribbon ? (
              <ChevronUp className="w-3.5 h-3.5 text-[#8D7867]" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 text-[#8D7867]" />
            )}
          </button>

          {openSections.ribbon && (
            <div className={`${sectionContent} space-y-3`}>

              {/* Ribbon Colour */}
              <div>
                <div className={smallLabel}>Ribbon Colour</div>

                <div className="flex items-center gap-1.5 flex-wrap">
                  {RIBBON_COLORS.map((rc) => {
                    const active = ribbonColor === rc.id;

                    return (
                      <button
                        key={rc.id}
                        type="button"
                        onClick={() => onChangeRibbonColor(rc.id)}
                        title={rc.label}
                        aria-label={`Ribbon colour ${rc.label}`}
                        aria-pressed={active}
                        className={`w-7 h-7 rounded-full border transition shrink-0 ${
                          active
                            ? 'ring-2 ring-[#B94E67] ring-offset-1 border-[#FFFDF9]'
                            : 'border-[#D5C5B2] hover:scale-105'
                        }`}
                        style={{ backgroundColor: rc.main }}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Bow Style */}
              <div>
                <div className={smallLabel}>Bow Style</div>

                <div className="grid grid-cols-2 gap-1.5">
                  {BOW_STYLES.map((bs) => {
                    const active = bowStyle === bs.id;

                    return (
                      <button
                        key={bs.id}
                        type="button"
                        onClick={() => onChangeBowStyle(bs.id)}
                        className={`min-h-[36px] px-2 py-2 rounded-lg border text-[11px] font-medium transition ${
                          active
                            ? 'bg-[#FAEAEE] border-[#C97B8D] text-[#7D3244]'
                            : 'bg-[#FFFDF9] border-[#E4D6C3] text-[#5B473C] hover:bg-[#F5ECE0]'
                        }`}
                      >
                        {bs.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Decorations */}
        <section className="pt-1 pb-2">
          <button
            type="button"
            onClick={() => toggleSection('decorations')}
            className={sectionButton}
          >
            <span>Decorations</span>

            {openSections.decorations ? (
              <ChevronUp className="w-3.5 h-3.5 text-[#8D7867]" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 text-[#8D7867]" />
            )}
          </button>

          {openSections.decorations && (
            <div className={`${sectionContent} grid grid-cols-2 gap-1.5`}>
              {DECORATION_OPTIONS.map((opt) => {
                const active = decorations[opt.key];

                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => onToggleDecoration(opt.key)}
                    className={`min-w-0 min-h-[36px] inline-flex items-center gap-1.5 px-2 py-2 rounded-lg border text-[10px] font-medium transition text-left ${
                      active
                        ? 'bg-[#E5EFE4] border-[#A7C4A5] text-[#3F6341]'
                        : 'bg-[#FFFDF9] border-[#E4D6C3] text-[#665245] hover:bg-[#F5ECE0]'
                    }`}
                  >
                    {active ? (
                      <Check className="w-3 h-3 shrink-0" />
                    ) : (
                      <Plus className="w-3 h-3 shrink-0 text-[#9B8776]" />
                    )}

                    <span className="truncate">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </section>

      </div>
    </aside>
  );
};