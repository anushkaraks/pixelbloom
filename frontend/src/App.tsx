import React, { useEffect, useRef, useState } from "react";
import { BouquetArt } from "./components/BouquetArt";
import { ContentStrip } from "./components/ContentStrip";
import { FlowerMarket } from "./components/FlowerMarket";
import { Header } from "./components/Header";
import { RightPanel } from "./components/RightPanel";
import {
  createInitialBouquet,
  computeNaturalPlacement,
  generateMoodBouquet,
  nextUid,
} from "./utils/composer";
import { exportBouquetPng } from "./utils/exportPng";
import type { BouquetState, BouquetItem, MoodId } from "./types/bouquet";
import {
  Info,
  X,
  Sparkles,
  Heart,
  Sun,
  Cloud,
  Leaf,
  Moon,
  Download,
  Save,
  Trash2,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

const moods: {
  id: MoodId;
  label: string;
  desc: string;
  color: string;
  icon: React.ReactNode;
}[] = [
  {
    id: "romantic",
    label: "Romantic",
    desc: "Soft pinks, delicate blooms, and a little love.",
    color: "#D98B9B",
    icon: <Heart size={17} />,
  },
  {
    id: "sunny",
    label: "Sunny",
    desc: "Bright colours and happy flowers.",
    color: "#F0CC75",
    icon: <Sun size={17} />,
  },
  {
    id: "dreamy",
    label: "Dreamy",
    desc: "Pastel shades and gentle little details.",
    color: "#B9A5D5",
    icon: <Cloud size={17} />,
  },
  {
    id: "wildflower",
    label: "Wildflower",
    desc: "Loose, natural, garden-inspired.",
    color: "#91AE91",
    icon: <Leaf size={17} />,
  },
  {
    id: "midnight",
    label: "Midnight Garden",
    desc: "Deep colours and mysterious elegance.",
    color: "#4B4036",
    icon: <Moon size={17} />,
  },
];

function createBouquetId() {
  return `bouquet-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
function fresh(): BouquetState {
  return { ...createInitialBouquet(), id: createBouquetId() };
}
export default function App() {
  const [bouquet, setBouquet] = useState<BouquetState>(() => {
    try {
      const saved = localStorage.getItem("pixelbloom-current");
      return saved ? JSON.parse(saved) : fresh();
    } catch {
      return fresh();
    }
  });
  const [selected, setSelected] = useState<string | null>(null);
  const [surprise, setSurprise] = useState(false);
  const [welcome, setWelcome] = useState(
    () => !localStorage.getItem("pixelbloom-welcomed"),
  );
  const [about, setAbout] = useState(false);
  const [savedModal, setSavedModal] = useState(false);
  const [exportModal, setExportModal] = useState(false);
  const [clearConfirm, setClearConfirm] = useState(false);
  const [mood, setMood] = useState<MoodId>("dreamy");
  const [preview, setPreview] = useState<ReturnType<
    typeof generateMoodBouquet
  > | null>(null);
  const [zoom, setZoom] = useState(100);
  const [leftOpen, setLeftOpen] = useState(false);
  const [rightOpen, setRightOpen] = useState(false);
  const [saved, setSaved] = useState(true);
  const [savedBouquets, setSavedBouquets] = useState<BouquetState[]>(() => {
    try {
      const stored = JSON.parse(
        localStorage.getItem("pixelbloom-saved") || "[]",
      ) as BouquetState[];
      const seen = new Set<string>();
      return stored.map((item) => {
        let id = item.id;
        if (!id || seen.has(id)) id = createBouquetId();
        seen.add(id);
        return { ...item, id };
      });
    } catch {
      return [];
    }
  });
  const [deleteTarget, setDeleteTarget] = useState<BouquetState | null>(null);
  const [history, setHistory] = useState<BouquetState[]>([]);
  const [redoStack, setRedoStack] = useState<BouquetState[]>([]);
  const [dragging, setDragging] = useState<{
    uid: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const selectedItem = bouquet.items.find((i) => i.uid === selected) || null;

  useEffect(() => {
    localStorage.setItem("pixelbloom-current", JSON.stringify(bouquet));
  }, [bouquet]);
  useEffect(() => {
    localStorage.setItem("pixelbloom-saved", JSON.stringify(savedBouquets));
  }, [savedBouquets]);
  const commit = (next: BouquetState) => {
    setHistory((h) => [...h.slice(-39), bouquet]);
    setRedoStack([]);
    setBouquet({ ...next, updatedAt: Date.now() });
    setSaved(false);
  };
  const addFlower = (catalogId: string, variantIndex = 0) => {
    const item = computeNaturalPlacement(
      catalogId,
      variantIndex,
      bouquet.items,
    );
    commit({ ...bouquet, items: [...bouquet.items, item] });
    setSelected(item.uid);
  };
  const addFromDrag = (catalogId: string, variantIndex: number) => {
    addFlower(catalogId, variantIndex);
  };
  const updateSelected = (patch: Partial<BouquetItem>) => {
    if (!selected) return;
    commit({
      ...bouquet,
      items: bouquet.items.map((i) =>
        i.uid === selected ? { ...i, ...patch } : i,
      ),
    });
  };
  const removeSelected = () => {
    if (!selected) return;
    commit({
      ...bouquet,
      items: bouquet.items.filter((i) => i.uid !== selected),
    });
    setSelected(null);
  };
  const duplicateSelected = () => {
    if (!selectedItem) return;
    const dup = {
      ...selectedItem,
      uid: nextUid("stem"),
      x: selectedItem.x + 18,
      y: selectedItem.y + 14,
      zIndex: Math.max(...bouquet.items.map((i) => i.zIndex), 0) + 1,
    };
    commit({ ...bouquet, items: [...bouquet.items, dup] });
    setSelected(dup.uid);
  };
  const layer = (direction: "forward" | "backward") => {
    if (!selectedItem) return;
    const max = Math.max(...bouquet.items.map((i) => i.zIndex));
    const min = Math.min(...bouquet.items.map((i) => i.zIndex));
    updateSelected({ zIndex: direction === "forward" ? max + 1 : min - 1 });
  };
  const undo = () => {
    if (!history.length) return;
    setRedoStack((r) => [bouquet, ...r]);
    setBouquet(history[history.length - 1]);
    setHistory((h) => h.slice(0, -1));
    setSaved(false);
  };
  const redo = () => {
    if (!redoStack.length) return;
    setHistory((h) => [...h, bouquet]);
    setBouquet(redoStack[0]);
    setRedoStack((r) => r.slice(1));
    setSaved(false);
  };
  const selectCatalog = (id: string) => {
    const item = bouquet.items.find((i) => i.catalogId === id);
    if (item) setSelected(item.uid);
  };
  const clear = () => {
    commit({
      ...bouquet,
      id: createBouquetId(),
      name: "My Bouquet",
      items: [],
      theme: "Fresh Start",
      note: "",
      wrapping: "blush",
      ribbonColor: "rose",
      bowStyle: "satin",
      decorations: {
        sparkles: false,
        butterflies: false,
        hearts: false,
        extraFoliage: false,
        babysBreath: false,
        stars: false,
      },
    });
    setSelected(null);
    setClearConfirm(false);
  };
  const changeMood = (id: MoodId) => {
    setMood(id);
    setPreview(generateMoodBouquet(id));
  };
  const openSurprise = () => {
    setPreview(generateMoodBouquet("dreamy"));
    setMood("dreamy");
    setSurprise(true);
  };
  const applyPreview = () => {
    if (!preview) return;
    commit({
      ...bouquet,
      name: preview.title,
      theme: preview.theme,
      items: preview.items,
      wrapping: preview.wrapping,
      ribbonColor: preview.ribbonColor,
      bowStyle: preview.bowStyle,
      decorations: preview.decorations,
    });
    setSelected(null);
    setSurprise(false);
  };
  const saveCurrent = () => {
    const all: BouquetState[] = JSON.parse(
      localStorage.getItem("pixelbloom-saved") || "[]",
    );

    const savedBouquet: BouquetState = {
      ...bouquet,
      id: `bouquet-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      updatedAt: Date.now(),
    };

    const next = [savedBouquet, ...all];

    localStorage.setItem("pixelbloom-saved", JSON.stringify(next));

    setSavedBouquets(next);
    setSaved(true);
  };
  const loadSaved = (b: BouquetState) => {
    setBouquet({ ...b });
    setSaved(true);
    setHistory([]);
    setRedoStack([]);
    setSavedModal(false);
    setSelected(null);
  };
  const renameSaved = (b: BouquetState) => {
    const name = window.prompt("Rename your bouquet:", b.name);
    if (!name?.trim()) return;
    const updated = { ...b, name: name.trim(), updatedAt: Date.now() };
    setSavedBouquets((all) =>
      all.map((item) => (item.id === b.id ? updated : item)),
    );
    if (bouquet.id === b.id) {
      setBouquet(updated);
      setSaved(true);
    }
  };
  const duplicateSaved = (b: BouquetState) => {
    const copy = {
      ...b,
      id: createBouquetId(),
      name: `${b.name} (Copy)`,
      updatedAt: Date.now(),
    };
    setSavedBouquets((all) => [copy, ...all]);
  };
  const deleteSaved = (b: BouquetState) => {
    setSavedBouquets((all) => all.filter((item) => item.id !== b.id));
    if (bouquet.id === b.id) setSaved(false);
    setDeleteTarget(null);
  };
  const exportPng = async () => {
    await exportBouquetPng(bouquet, { background: "cream", scale: 3 });
    setExportModal(false);
  };
  const updateNote = (note: string) => {
    setBouquet((b) => ({ ...b, note, updatedAt: Date.now() }));
    setSaved(false);
  };
  const pointerDown = (uid: string, e: React.PointerEvent) => {
    if (!canvasRef.current) return;
    setSelected(uid);
    const item = bouquet.items.find((i) => i.uid === uid);
    if (!item) return;
    setDragging({
      uid,
      startX: e.clientX,
      startY: e.clientY,
      origX: item.x,
      origY: item.y,
    });
    (e.currentTarget as SVGElement).setPointerCapture?.(e.pointerId);
  };
  useEffect(() => {
    if (!dragging) return;
    const onMove = (e: PointerEvent) => {
      const rect = canvasRef.current?.getBoundingClientRect();
      if (!rect) return;
      const unit = 420 / Math.min(rect.width, rect.height);
      setBouquet((b) => ({
        ...b,
        items: b.items.map((i) =>
          i.uid === dragging.uid
            ? {
                ...i,
                x: dragging.origX + (e.clientX - dragging.startX) * unit,
                y: dragging.origY + (e.clientY - dragging.startY) * unit,
              }
            : i,
        ),
      }));
      setSaved(false);
    };
    const onUp = () => setDragging(null);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [dragging]);

  return (
    <div className="app-shell">
      <Header
        bouquetName={bouquet.name}
        isSaved={saved}
        canUndo={history.length > 0}
        canRedo={redoStack.length > 0}
        onRename={(name) => commit({ ...bouquet, name })}
        onUndo={undo}
        onRedo={redo}
        onOpenSurprise={openSurprise}
        onOpenExport={() => setExportModal(true)}
        onOpenSaved={() => setSavedModal(true)}
        onOpenAbout={() => setAbout(true)}
        onToggleLeftDrawer={() => setLeftOpen((v) => !v)}
        onToggleRightDrawer={() => setRightOpen((v) => !v)}
      />
      <div className="studio-layout">
        <div className={`left-panel ${leftOpen ? "drawer-open" : ""}`}>
          <FlowerMarket
            onAddFlower={addFlower}
            onDragStartCatalog={addFromDrag}
            onCloseMobile={() => setLeftOpen(false)}
          />
        </div>
        <main className="workspace">
          <div className="canvas-hint">
            <span className="hint-dot" />
            Click or drag any stem to arrange
          </div>
          <div className="canvas-toolbar">
            <button title="Undo" onClick={undo}>
              ↶
            </button>
            <button title="Redo" onClick={redo}>
              ↷
            </button>
            <span />
            <button title="Layer forward" onClick={() => layer("forward")}>
              ▧
            </button>
            <button title="Layer backward" onClick={() => layer("backward")}>
              ▨
            </button>
            <button title="Delete selected" onClick={removeSelected}>
              <Trash2 size={15} />
            </button>
          </div>
          <div className="bouquet-stage" ref={canvasRef}>
            <div
              className="bouquet-surface"
              style={{ transform: `scale(${zoom / 100})` }}
            >
              <BouquetArt
                items={bouquet.items}
                wrapping={bouquet.wrapping}
                ribbonColor={bouquet.ribbonColor}
                bowStyle={bouquet.bowStyle}
                decorations={bouquet.decorations}
                selectedUid={selected}
                interactive
                onSelectItem={setSelected}
                onStartDragItem={pointerDown}
              />
            </div>
          </div>
          <div className="zoom-controls">
            <button onClick={() => setZoom((z) => Math.max(50, z - 10))}>
              <ZoomOut size={15} />
            </button>
            <span>{zoom}%</span>
            <button onClick={() => setZoom((z) => Math.min(150, z + 10))}>
              <ZoomIn size={15} />
            </button>
          </div>
          <ContentStrip
            items={bouquet.items}
            theme={bouquet.theme}
            onSelectByCatalogId={selectCatalog}
            onRemoveCatalogType={(id) =>
              commit({
                ...bouquet,
                items: bouquet.items.filter((i) => i.catalogId !== id),
              })
            }
            onClearBouquet={() => setClearConfirm(true)}
          />
        </main>
        <div className={`right-panel ${rightOpen ? "drawer-open" : ""}`}>
          <RightPanel
            selectedItem={selectedItem}
            wrapping={bouquet.wrapping}
            ribbonColor={bouquet.ribbonColor}
            bowStyle={bouquet.bowStyle}
            decorations={bouquet.decorations}
            onUpdateSelected={updateSelected}
            onDuplicateSelected={duplicateSelected}
            onRemoveSelected={removeSelected}
            onLayerChange={layer}
            onChangeWrapping={(id) => commit({ ...bouquet, wrapping: id })}
            onChangeRibbonColor={(id) =>
              commit({ ...bouquet, ribbonColor: id })
            }
            onChangeBowStyle={(id) => commit({ ...bouquet, bowStyle: id })}
            onToggleDecoration={(key) =>
              commit({
                ...bouquet,
                decorations: {
                  ...bouquet.decorations,
                  [key]: !bouquet.decorations[key],
                },
              })
            }
            onCloseMobile={() => setRightOpen(false)}
          />
        </div>
      </div>
      {welcome && (
        <div className="overlay">
          <div className="welcome-card">
            <button
              className="modal-close"
              onClick={() => {
                setWelcome(false);
                localStorage.setItem("pixelbloom-welcomed", "1");
              }}
            >
              <X />
            </button>
            <div className="welcome-flower">
              <img src="/sprites/garden_rose_0.png" />
            </div>
            <p className="eyebrow">PIXELBLOOM</p>
            <h1>Welcome to your little flower studio.</h1>
            <p>
              Pick your favourite blooms, mix colours, add a little greenery,
              and wrap them into a bouquet that feels like you.
            </p>
            <p className="muted">
              No rules. No wrong combinations. Just flowers and a little
              imagination.
            </p>
            <div className="modal-actions">
              <button
                className="primary"
                onClick={() => {
                  setWelcome(false);
                  localStorage.setItem("pixelbloom-welcomed", "1");
                }}
              >
                Start arranging
              </button>
              <button
                className="secondary"
                onClick={() => {
                  setWelcome(false);
                  localStorage.setItem("pixelbloom-welcomed", "1");
                  openSurprise();
                }}
              >
                Surprise me
              </button>
            </div>
          </div>
        </div>
      )}
      {surprise && (
        <div className="overlay">
          <div className="surprise-card">
            <button className="modal-close" onClick={() => setSurprise(false)}>
              <X />
            </button>
            <div className="surprise-head">
              <Sparkles />
              <div>
                <h2>Surprise Me</h2>
                <p>Let the flowers choose.</p>
              </div>
            </div>
            <p className="modal-intro">
              Not sure where to begin? Pick a mood and let us put together a
              bouquet for you.
            </p>
            <div className="mood-grid">
              {moods.map((m) => (
                <button
                  key={m.id}
                  className={`mood-option ${mood === m.id ? "active" : ""}`}
                  onClick={() => changeMood(m.id)}
                >
                  <span className="mood-icon" style={{ background: m.color }}>
                    {m.icon}
                  </span>
                  <span>
                    <b>{m.label}</b>
                    <small>{m.desc}</small>
                  </span>
                </button>
              ))}
            </div>
            <div className="preview-box">
              <div>
                <strong>{preview?.title || "Your bouquet"}</strong>
                <small>{preview?.subtitle}</small>
              </div>
              <button className="secondary" onClick={() => changeMood(mood)}>
                Shuffle ↻
              </button>
              <div className="preview-art">
                {preview && (
                  <BouquetArt
                    items={preview.items}
                    wrapping={preview.wrapping}
                    ribbonColor={preview.ribbonColor}
                    bowStyle={preview.bowStyle}
                    decorations={preview.decorations}
                  />
                )}
              </div>
              <button className="primary apply" onClick={applyPreview}>
                Apply Bouquet
              </button>
            </div>
          </div>
        </div>
      )}
      {about && (
        <div className="overlay">
          <div className="small-modal about-modal">
            <button
              className="modal-close"
              onClick={() => setAbout(false)}
              aria-label="Close About modal"
            >
              <X />
            </button>

            <Info className="modal-icon" />

            <div className="about-heading">
              <h2>About PixelBloom</h2>
              <span className="about-subtitle">
                A studio for flowers that never fade.
              </span>
            </div>

            <p className="about-description">
              PixelBloom is a tiny digital flower studio where pixel art meets
              bouquet making. Pick your favourite blooms, play with colours, mix
              and match, and create little bouquets inspired by the people,
              places, and moments you love. Made with lots of love, little
              pixels, and the hope that you make a bouquet for someone you love,
              or maybe just for yourself.
            </p>

            <div className="creator-note">
              <div className="creator-note-heading">
                <div className="creator-flower">
                  <img
                    src="/sprites/garden_rose_0.png"
                    alt=""
                    className="pixelated"
                  />
                </div>

                <div>
                  <span className="creator-eyebrow">
                    A little note from the creator &lt;3
                  </span>
                  <h3>Hi, I'm Anushka!</h3>
                </div>
              </div>

              <p>
                I love flowers, building fun little projects, and turning random
                ideas into things that actually exist. PixelBloom is pretty much
                what happens when those things collide! I wanted to make
                something cute, creative, and a little different, where flowers
                never wilt and you can make as many bouquets as your heart
                desires. I had so much fun making this, and I hope you have just
                as much fun playing around with it!!!
              </p>
            </div>
          </div>
        </div>
      )}
      {savedModal && (
        <div className="overlay">
          <div className="small-modal saved-list saved-library">
            <button
              className="modal-close"
              onClick={() => setSavedModal(false)}
            >
              <X />
            </button>
            <div className="library-heading">
              <p className="eyebrow">YOUR COLLECTION</p>
              <h2>Bouquet Library</h2>
              <p className="muted">
                {savedBouquets.length} saved bouquet
                {savedBouquets.length !== 1 ? "s" : ""}
              </p>
            </div>
            {savedBouquets.length ? (
              <div className="saved-grid">
                {savedBouquets.map((b) => (
                  <div className="saved-card" key={b.id}>
                    <div className="saved-preview">
                      <BouquetArt
                        items={b.items}
                        wrapping={b.wrapping}
                        ribbonColor={b.ribbonColor}
                        bowStyle={b.bowStyle}
                        decorations={b.decorations}
                      />
                    </div>
                    <div className="saved-card-info">
                      <h3>{b.name}</h3>
                      <p className="saved-meta">
                        {b.items.length} stems · {b.theme}
                      </p>
                      <p className="saved-date">
                        Updated {new Date(b.updatedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="saved-card-actions">
                      <button
                        className="primary saved-load"
                        onClick={() => loadSaved(b)}
                      >
                        Open bouquet
                      </button>
                      <button
                        className="saved-action"
                        onClick={() => renameSaved(b)}
                      >
                        Rename
                      </button>
                      <button
                        className="saved-action"
                        onClick={() => duplicateSaved(b)}
                      >
                        Duplicate
                      </button>
                      <button
                        className="saved-action delete-action"
                        title="Delete"
                        onClick={() => setDeleteTarget(b)}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-library">
                <div className="empty-library-icon">✿</div>
                <h3>Your garden is waiting.</h3>
                <p>
                  Save your first bouquet and it will live here for you to
                  revisit, duplicate, or edit whenever you like.
                </p>
              </div>
            )}
            <button
              className="primary full library-save-current"
              onClick={saveCurrent}
            >
              <Save size={15} /> Save current bouquet
            </button>
          </div>
        </div>
      )}
      {deleteTarget && (
        <div className="overlay">
          <div className="small-modal clear-modal">
            <button
              className="modal-close"
              onClick={() => setDeleteTarget(null)}
            >
              <X />
            </button>
            <Trash2 className="modal-icon" />
            <h2>Delete this bouquet?</h2>
            <p>
              "{deleteTarget.name}" will be removed from your library. This
              cannot be undone.
            </p>
            <div className="modal-actions">
              <button
                className="secondary"
                onClick={() => setDeleteTarget(null)}
              >
                Keep it
              </button>
              <button
                className="primary"
                onClick={() => deleteSaved(deleteTarget)}
              >
                Delete bouquet
              </button>
            </div>
          </div>
        </div>
      )}
      {exportModal && (
        <div className="overlay">
          <div className="small-modal export-modal">
            <button
              className="modal-close"
              onClick={() => setExportModal(false)}
            >
              <X />
            </button>
            <Download className="modal-icon" />
            <h2>A little note with your flowers</h2>
            <p>
              Add a message to your bouquet. It'll appear beneath the
              arrangement in your exported PNG.
            </p>
            <textarea
              className="bouquet-note"
              maxLength={180}
              value={bouquet.note || ""}
              onChange={(e) => updateNote(e.target.value)}
              placeholder="write something sweet... e.g. you make ordinary days feel like spring <3"
            />
            <div className="note-presets">
              <button
                type="button"
                onClick={() => updateNote("for my favourite person <3")}
              >
                for my favourite person &lt;3
              </button>
              <button
                type="button"
                onClick={() =>
                  updateNote("a little reminder that you are my sunshine")
                }
              >
                you are my sunshine
              </button>
              <button
                type="button"
                onClick={() => updateNote("thank you for making life bloom")}
              >
                thank you
              </button>
              <button
                type="button"
                onClick={() =>
                  updateNote("just because. and because you deserve flowers.")
                }
              >
                just because
              </button>
            </div>
            <div className="note-count">{(bouquet.note || "").length}/180</div>
            <button className="primary full" onClick={exportPng}>
              Export Bouquet PNG
            </button>
          </div>
        </div>
      )}
      {clearConfirm && (
        <div className="overlay">
          <div className="small-modal clear-modal">
            <button
              className="modal-close"
              onClick={() => setClearConfirm(false)}
            >
              <X />
            </button>
            <Trash2 className="modal-icon" />
            <h2>Start with a fresh canvas?</h2>
            <p>
              This clears every stem, note, decoration, and styling choice from
              your current bouquet. Your saved bouquets will stay safe.
            </p>
            <div className="modal-actions">
              <button
                className="secondary"
                onClick={() => setClearConfirm(false)}
              >
                Keep my bouquet
              </button>
              <button className="primary" onClick={clear}>
                Clear everything
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
