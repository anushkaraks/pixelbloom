import React, { useState } from 'react';
import {
  Bookmark,
  Download,
  HelpCircle,
  Menu,
  Pencil,
  Redo2,
  Sparkles,
  Undo2,
} from 'lucide-react';

interface HeaderProps {
  bouquetName: string;
  isSaved: boolean;
  canUndo: boolean;
  canRedo: boolean;
  onRename: (name: string) => void;
  onUndo: () => void;
  onRedo: () => void;
  onOpenSurprise: () => void;
  onOpenExport: () => void;
  onOpenSaved: () => void;
  onOpenAbout: () => void;
  onToggleLeftDrawer: () => void;
  onToggleRightDrawer: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  bouquetName,
  isSaved,
  canUndo,
  canRedo,
  onRename,
  onUndo,
  onRedo,
  onOpenSurprise,
  onOpenExport,
  onOpenSaved,
  onOpenAbout,
  onToggleLeftDrawer,
  onToggleRightDrawer,
}) => {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(bouquetName);

  const commitRename = () => {
    const trimmed = draft.trim();

    if (trimmed) {
      onRename(trimmed);
    } else {
      setDraft(bouquetName);
    }

    setEditing(false);
  };

  const cancelRename = () => {
    setDraft(bouquetName);
    setEditing(false);
  };

  const iconButton =
    'w-9 h-9 rounded-lg border border-[#E2D4C0] bg-[#FFFDF9] flex items-center justify-center text-[#5B473C] hover:bg-[#F4EAE0] disabled:opacity-40 disabled:cursor-not-allowed transition shrink-0';

  return (
    <header className="pixelbloom-header shrink-0 z-20 bg-[#FAF4EA] border-b border-[#E6DAC8]">

      {/* Main header row */}
      <div className="header-main min-h-[54px] flex items-center justify-between gap-2 px-3 sm:px-4 min-w-0">

        {/* Brand + bouquet name */}
        <div className="flex items-center gap-2 min-w-0 flex-1">

          {/* Mobile flower market button */}
          <button
            type="button"
            onClick={onToggleLeftDrawer}
            className="lg:hidden w-9 h-9 shrink-0 rounded-lg border border-[#E2D4C0] bg-[#FFFDF9] text-[#5B473C] flex items-center justify-center hover:bg-[#F5ECE0]"
            title="Open Flower Market"
            aria-label="Open Flower Market"
          >
            <Menu className="w-4 h-4" />
          </button>

          {/* PixelBloom branding */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-10 h-10 rounded-xl bg-[#FFFDF9] border border-[#E4D6C3] flex items-center justify-center shadow-sm">
              <img
                src="/sprites/garden_rose_0.png"
                alt="PixelBloom"
                className="w-7 h-7 pixelated"
              />
            </div>

            <span className="hidden sm:inline font-serif text-[23px] font-semibold tracking-tight text-[#453830]">
              PixelBloom
            </span>
          </div>

          {/* Divider */}
          <div className="h-6 w-px bg-[#E3D6C3] hidden sm:block mx-1" />

          {/* Bouquet name */}
          <div className="flex items-center gap-1 min-w-0 flex-1 sm:flex-none">

            {editing ? (
              <input
                autoFocus
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onBlur={commitRename}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') commitRename();
                  if (e.key === 'Escape') cancelRename();
                }}
                className="px-2 py-1.5 text-base font-medium text-[#453830] bg-[#FFFDF9] border border-[#C7B39B] rounded-lg outline-none w-full max-w-[170px] sm:w-48"
                aria-label="Bouquet name"
              />
            ) : (
              <button
                type="button"
                onClick={() => {
                  setDraft(bouquetName);
                  setEditing(true);
                }}
                className="group flex items-center gap-1.5 px-2 py-1.5 rounded-lg hover:bg-[#F1E6D6] transition text-base font-medium text-[#453830] min-w-0 max-w-full"
                title="Rename bouquet"
              >
                <span className="truncate max-w-[115px] sm:max-w-[220px]">
                  {bouquetName}
                </span>

                <Pencil className="w-3.5 h-3.5 text-[#9B8776] shrink-0 opacity-70 group-hover:opacity-100" />
              </button>
            )}

            {/* Saved status */}
            <button
              type="button"
              onClick={onOpenSaved}
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border transition shrink-0 ${
                isSaved
                  ? 'bg-[#E9F1E7] text-[#4C734E] border-[#C9DBC6]'
                  : 'bg-[#F8EFE2] text-[#8D7156] border-[#E4D5BF]'
              }`}
              title="Manage saved bouquets"
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isSaved ? 'bg-[#5D875E]' : 'bg-[#C4925A]'
                }`}
              />

              {isSaved ? 'Saved' : 'Unsaved'}
            </button>
          </div>
        </div>

        {/* Desktop actions */}
        <div className="hidden md:flex items-center gap-2 shrink-0">

          {/* Undo / Redo */}
          <div className="flex items-center gap-1 mr-1">
            <button
              type="button"
              onClick={onUndo}
              disabled={!canUndo}
              className={iconButton}
              title="Undo (Ctrl+Z)"
            >
              <Undo2 className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onRedo}
              disabled={!canRedo}
              className={iconButton}
              title="Redo (Ctrl+Y)"
            >
              <Redo2 className="w-4 h-4" />
            </button>
          </div>

          {/* My Bouquets */}
          <button
            type="button"
            onClick={onOpenSaved}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E2D4C0] bg-[#FFFDF9] text-[#5B473C] hover:bg-[#F4EAE0] text-sm font-medium transition"
          >
            <Bookmark className="w-4 h-4 text-[#8B7564]" />
            My Bouquets
          </button>

          {/* Surprise Me */}
          <button
            type="button"
            onClick={onOpenSurprise}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#7B6B9B] hover:bg-[#6C5C8C] text-white text-sm font-semibold shadow-sm transition"
          >
            <Sparkles className="w-4 h-4" />
            Surprise Me
          </button>

          {/* Export */}
          <button
            type="button"
            onClick={onOpenExport}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#B35068] hover:bg-[#9D4158] text-white text-sm font-semibold shadow-sm transition"
          >
            <Download className="w-4 h-4" />
            Export Bouquet
          </button>

          {/* About */}
          <button
            type="button"
            onClick={onOpenAbout}
            className={iconButton}
            title="About PixelBloom"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>

        {/* Compact controls on mobile/tablet */}
        <div className="flex md:hidden items-center gap-1.5 shrink-0">

          <button
            type="button"
            onClick={onToggleRightDrawer}
            className="header-style-button"
          >
            Style
          </button>

          <button
            type="button"
            onClick={onOpenAbout}
            className={iconButton}
            title="About PixelBloom"
            aria-label="About PixelBloom"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mobile & tablet action row */}
      <div className="header-mobile-actions flex md:hidden items-center justify-between gap-1.5 px-3 pb-2">

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onUndo}
            disabled={!canUndo}
            className={iconButton}
            title="Undo"
            aria-label="Undo"
          >
            <Undo2 className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onRedo}
            disabled={!canRedo}
            className={iconButton}
            title="Redo"
            aria-label="Redo"
          >
            <Redo2 className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onOpenSaved}
            className={iconButton}
            title="My Bouquets"
            aria-label="My Bouquets"
          >
            <Bookmark className="w-4 h-4" />
          </button>
        </div>

        {/* Surprise */}
        <button
          type="button"
          onClick={onOpenSurprise}
          className="header-surprise-button flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#7B6B9B] hover:bg-[#6C5C8C] text-white text-xs font-semibold transition"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Surprise
        </button>

        {/* Export */}
        <button
          type="button"
          onClick={onOpenExport}
          className="header-export-button flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#B35068] hover:bg-[#9D4158] text-white text-xs font-semibold transition"
        >
          <Download className="w-3.5 h-3.5" />
          Export
        </button>
      </div>
    </header>
  );
};