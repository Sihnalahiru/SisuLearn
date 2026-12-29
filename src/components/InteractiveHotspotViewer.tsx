import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Maximize2, MessageCircle, Volume2, X } from 'lucide-react';
import type { DiagramHotspot, InteractiveDiagramData } from '../types';
import { ImageLightbox } from './ImageLightbox';

interface InteractiveHotspotViewerProps {
  diagrams: InteractiveDiagramData[];
  onAskTeacher: (subjectId: string, topicPrompt?: string) => void;
}

export function InteractiveHotspotViewer({
  diagrams,
  onAskTeacher,
}: InteractiveHotspotViewerProps) {
  const [selectedDiagramId, setSelectedDiagramId] = useState(diagrams[0].id);
  const diagram =
    diagrams.find((d) => d.id === selectedDiagramId) || diagrams[0];
  const [activeSpot, setActiveSpot] = useState<DiagramHotspot>(
    diagram.hotspots[0]
  );
  const [sheetOpen, setSheetOpen] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);

  const switchDiagram = (next: InteractiveDiagramData) => {
    setSelectedDiagramId(next.id);
    setActiveSpot(next.hotspots[0]);
    setSheetOpen(false);
  };

  const handlePinTap = (spot: DiagramHotspot) => {
    setActiveSpot(spot);
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setSheetOpen(true);
    }
  };

  const shortTabLabel = (id: string) => {
    if (id === 'diag_plant_cell') return 'Plant Cell';
    if (id === 'diag_digestive') return 'Digestive';
    if (id === 'diag_srilanka') return 'Sri Lanka Map';
    if (id === 'diag_soil_profile') return 'Soil Profile';
    return 'Diagram';
  };

  return (
    <>
      <section className="w-full max-w-full rounded-3xl glass-panel p-4 sm:p-6 space-y-5 overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200/80 dark:border-slate-800">
          <div className="min-w-0">
            <h2 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-relaxed break-words">
              Interactive රූප සටහන් සහ සිතියම්
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed break-words">
              Tap any numbered pin to open the Sinhala explanation & audio
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800/80 overflow-x-auto max-w-full">
            {diagrams.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => switchDiagram(d)}
                className={`min-h-[40px] px-3 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  d.id === diagram.id
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {shortTabLabel(d.id)}
              </button>
            ))}
          </div>
        </div>

        {/* Two-Zone Responsive Layout */}
        <div className="grid lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7 min-w-0">
            <div
              className={`relative w-full max-w-md mx-auto ${diagram.aspectClass} rounded-2xl overflow-hidden bg-[#0F172A] border border-slate-700/60 shadow-lg`}
            >
              <img
                src={diagram.imageUrl}
                alt={diagram.titleSi}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                className="absolute top-2.5 right-2.5 z-20 h-9 w-9 rounded-xl bg-slate-950/80 text-white border border-white/15 flex items-center justify-center cursor-pointer"
                aria-label="Fullscreen zoom"
              >
                <Maximize2 className="h-4 w-4" />
              </button>

              {diagram.hotspots.map((spot, idx) => {
                const isSelected = activeSpot.id === spot.id;
                return (
                  <motion.button
                    key={spot.id}
                    type="button"
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.92 }}
                    onClick={() => handlePinTap(spot)}
                    style={{
                      left: `${spot.x}%`,
                      top: `${spot.y}%`,
                      backgroundColor: isSelected ? spot.accentHex : 'rgba(15,23,42,0.88)',
                      borderColor: spot.accentHex,
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 h-9 w-9 rounded-full border-2 text-xs font-bold tabular-nums flex items-center justify-center shadow-lg transition-shadow cursor-pointer ${
                      isSelected
                        ? 'text-slate-950 ring-4 ring-white/30 z-20'
                        : 'text-white z-10'
                    }`}
                    aria-label={spot.labelSi}
                  >
                    {idx + 1}
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Detail Panel (Desktop inline; Mobile also triggers Bottom Sheet) */}
          <div className="lg:col-span-5 space-y-4 min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSpot.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="rounded-2xl bg-slate-100/80 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/70 p-4 sm:p-5"
              >
                <p
                  className="text-[11px] font-semibold break-words"
                  style={{ color: activeSpot.accentHex }}
                >
                  {activeSpot.labelEn} · {diagram.subjectId}
                </p>
                <h3 className="mt-1 font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-relaxed break-words">
                  {activeSpot.labelSi}
                </h3>
                <p className="mt-2 text-sm text-slate-700 dark:text-slate-200 leading-relaxed break-words">
                  {activeSpot.explanationSi}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onAskTeacher(
                      diagram.subjectId,
                      `${activeSpot.labelSi}: ${activeSpot.explanationSi}`
                    )
                  }
                  className="mt-4 min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white px-4 text-xs font-semibold cursor-pointer"
                >
                  <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>ගුරුතුමියගෙන් අහන්න</span>
                  <Volume2 className="h-3.5 w-3.5 opacity-90 shrink-0" />
                </button>
              </motion.div>
            </AnimatePresence>

            <div className="grid grid-cols-2 gap-2">
              {diagram.hotspots.map((spot, idx) => (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => handlePinTap(spot)}
                  className={`min-h-[44px] text-left rounded-xl px-3 py-2 text-xs border transition-colors break-words cursor-pointer leading-snug ${
                    activeSpot.id === spot.id
                      ? 'bg-sky-500/15 border-sky-500/40 text-slate-900 dark:text-white font-semibold'
                      : 'bg-white/60 dark:bg-slate-900/50 border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-sky-400/50'
                  }`}
                >
                  <span className="tabular-nums mr-1 text-slate-400">{idx + 1}.</span>
                  <span>{spot.labelSi.split('(')[0].trim()}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Bottom Sheet for Hotspot Details */}
      <AnimatePresence>
        {sheetOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 z-50 flex items-end bg-slate-950/70 backdrop-blur-sm"
            onClick={() => setSheetOpen(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full rounded-t-3xl bg-white dark:bg-[#0F172A] border-t border-slate-200 dark:border-slate-800 p-5 pb-8 pb-safe space-y-3 shadow-2xl"
            >
              <div className="w-10 h-1 rounded-full bg-slate-300 dark:bg-slate-700 mx-auto" />
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p
                    className="text-[11px] font-semibold"
                    style={{ color: activeSpot.accentHex }}
                  >
                    {activeSpot.labelEn}
                  </p>
                  <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white leading-relaxed break-words">
                    {activeSpot.labelSi}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  className="touch-target rounded-xl hover:bg-slate-200/70 dark:hover:bg-slate-800 flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed break-words">
                {activeSpot.explanationSi}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSheetOpen(false);
                  onAskTeacher(
                    diagram.subjectId,
                    `${activeSpot.labelSi}: ${activeSpot.explanationSi}`
                  );
                }}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-2xl bg-sky-500 hover:bg-sky-400 text-white text-sm font-semibold cursor-pointer"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>ගුරුතුමියගෙන් අහන්න (si-LK-ThiliniNeural)</span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ImageLightbox
        src={zoomOpen ? diagram.imageUrl : null}
        alt={diagram.titleSi}
        captionSi={diagram.titleSi}
        onClose={() => setZoomOpen(false)}
      />
    </>
  );
}
