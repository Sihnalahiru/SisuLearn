import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import {
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  BookOpen,
  Maximize2,
  X,
  AlertCircle,
  Loader2,
} from 'lucide-react';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface UnitPdfViewerProps {
  pdfPath: string;
  unitTitle?: string;
  bookLabel?: string;
  startPdfPage: number;
  endPdfPage: number;
  printedOffset?: number;
  totalPdfPages?: number;
}

export const UnitPdfViewer: React.FC<UnitPdfViewerProps> = ({
  pdfPath,
  unitTitle,
  bookLabel,
  startPdfPage,
  endPdfPage,
  printedOffset = 0,
  totalPdfPages: propTotalPages,
}) => {
  const safeStart = Math.max(1, startPdfPage);
  const safeEnd = Math.max(safeStart, endPdfPage);

  const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [docPageCount, setDocPageCount] = useState<number>(propTotalPages || safeEnd);
  const [currentPage, setCurrentPage] = useState<number>(safeStart);
  const [fullBookMode, setFullBookMode] = useState<boolean>(false);
  const [zoom, setZoom] = useState<number>(1);
  const [isLoadingDoc, setIsLoadingDoc] = useState<boolean>(true);
  const [isRendering, setIsRendering] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState<number>(0);
  const [fullscreen, setFullscreen] = useState<boolean>(false);
  const [pageInput, setPageInput] = useState<string>(String(safeStart - printedOffset));

  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fullCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const renderTaskRef = useRef<pdfjsLib.RenderTask | null>(null);

  const minPage = fullBookMode ? 1 : safeStart;
  const maxPage = fullBookMode ? docPageCount : Math.min(safeEnd, docPageCount);
  const unitPageCount = Math.max(1, Math.min(safeEnd, docPageCount) - safeStart + 1);

  useEffect(() => {
    setCurrentPage(safeStart);
    setFullBookMode(false);
    setZoom(1);
    setFullscreen(false);
  }, [pdfPath, safeStart, safeEnd]);

  useEffect(() => {
    const printed = currentPage - printedOffset;
    setPageInput(String(printed > 0 ? printed : currentPage));
  }, [currentPage, printedOffset]);

  useEffect(() => {
    let cancelled = false;
    let activeTask: pdfjsLib.PDFDocumentLoadingTask | null = null;
    let loadedDoc: pdfjsLib.PDFDocumentProxy | null = null;

    setIsLoadingDoc(true);
    setError(null);
    setPdfDoc(null);

    const load = async () => {
      try {
        activeTask = pdfjsLib.getDocument({
          url: pdfPath,
          isEvalSupported: false,
        });
        loadedDoc = await activeTask.promise;
        if (cancelled) {
          await loadedDoc.destroy();
          return;
        }
        setPdfDoc(loadedDoc);
        setDocPageCount(loadedDoc.numPages);
        setCurrentPage((prev) => Math.max(1, Math.min(loadedDoc!.numPages, prev)));
      } catch (err) {
        if (!cancelled) {
          console.error('UnitPdfViewer failed to load PDF:', err);
          setError('පෙළපොතේ PDF පිටු පූරණය කිරීමට නොහැකි විය. නැවත උත්සාහ කරන්න.');
        }
      } finally {
        if (!cancelled) setIsLoadingDoc(false);
      }
    };

    load();

    return () => {
      cancelled = true;
      if (renderTaskRef.current) {
        try {
          renderTaskRef.current.cancel();
        } catch {
          // ignore
        }
        renderTaskRef.current = null;
      }
      if (activeTask) {
        activeTask.destroy().catch(() => {});
      } else if (loadedDoc) {
        loadedDoc.destroy().catch(() => {});
      }
    };
  }, [pdfPath, reloadToken]);

  const renderPage = useCallback(async () => {
    if (!pdfDoc) return;
    const targetCanvas = fullscreen ? fullCanvasRef.current : canvasRef.current;
    if (!targetCanvas) return;

    if (renderTaskRef.current) {
      try {
        renderTaskRef.current.cancel();
      } catch {
        // ignore
      }
      renderTaskRef.current = null;
    }

    setIsRendering(true);
    setError(null);

    try {
      const clampedPage = Math.max(1, Math.min(pdfDoc.numPages, currentPage));
      const page = await pdfDoc.getPage(clampedPage);
      const baseViewport = page.getViewport({ scale: 1 });

      const hostWidth = fullscreen
        ? Math.max(300, Math.min(window.innerWidth - 32, 1100))
        : Math.max(260, (containerRef.current?.clientWidth || 640) - 24);

      const fitScale = hostWidth / baseViewport.width;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssScale = Math.max(0.4, fitScale * zoom);
      const viewport = page.getViewport({ scale: cssScale * dpr });

      targetCanvas.width = Math.floor(viewport.width);
      targetCanvas.height = Math.floor(viewport.height);
      targetCanvas.style.width = `${Math.floor(viewport.width / dpr)}px`;
      targetCanvas.style.height = `${Math.floor(viewport.height / dpr)}px`;

      const ctx = targetCanvas.getContext('2d');
      if (!ctx) return;

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, targetCanvas.width, targetCanvas.height);

      const task = page.render({
        canvasContext: ctx,
        viewport,
        canvas: targetCanvas,
      });
      renderTaskRef.current = task;
      await task.promise;
    } catch (err: unknown) {
      const name = err && typeof err === 'object' && 'name' in err ? String((err as { name: string }).name) : '';
      if (name !== 'RenderingCancelledException') {
        console.error('UnitPdfViewer render error:', err);
        setError('මෙම පිටුව පෙන්වීමේ දෝෂයක් ඇති විය.');
      }
    } finally {
      setIsRendering(false);
    }
  }, [pdfDoc, currentPage, zoom, fullscreen]);

  useEffect(() => {
    renderPage();
  }, [renderPage]);

  useEffect(() => {
    if (!pdfDoc) return;
    const handleResize = () => renderPage();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [pdfDoc, renderPage]);

  useEffect(() => {
    if (!fullscreen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreen(false);
      if (e.key === 'ArrowRight') setCurrentPage((p) => Math.min(maxPage, p + 1));
      if (e.key === 'ArrowLeft') setCurrentPage((p) => Math.max(minPage, p - 1));
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [fullscreen, minPage, maxPage]);

  const handleJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(pageInput, 10);
    if (Number.isNaN(num)) return;
    const targetPdf = num + printedOffset;
    if (targetPdf >= 1 && targetPdf <= docPageCount) {
      if (!fullBookMode && (targetPdf < safeStart || targetPdf > safeEnd)) {
        setFullBookMode(true);
      }
      setCurrentPage(targetPdf);
    }
  };

  const printedCurrent = currentPage - printedOffset;
  const printedStart = Math.max(1, safeStart - printedOffset);
  const printedEnd = Math.max(printedStart, Math.min(safeEnd, docPageCount) - printedOffset);

  const controlsBar = (isModal: boolean) => (
    <div
      className={`flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b ${
        isModal
          ? 'bg-slate-900/95 border-slate-700 text-slate-100'
          : 'bg-slate-50 border-slate-200 text-slate-700 rounded-t-xl'
      }`}
    >
      <div className="flex items-center gap-2 min-w-0">
        <BookOpen className={`w-4 h-4 shrink-0 ${isModal ? 'text-sky-400' : 'text-indigo-600'}`} />
        <div className="min-w-0">
          <div className={`text-xs font-semibold truncate ${isModal ? 'text-white' : 'text-slate-800'}`}>
            {bookLabel || 'පෙළපොත (Textbook PDF)'}
          </div>
          <div className={`text-[11px] tabular-nums ${isModal ? 'text-slate-300' : 'text-slate-500'}`}>
            {fullBookMode
              ? `සම්පූර්ණ පොත · PDF ${currentPage} / ${docPageCount}`
              : `මෙම ඒකකය: පිටු ${printedStart}–${printedEnd} (${unitPageCount})`}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1.5 flex-wrap">
        <button
          type="button"
          onClick={() => {
            setFullBookMode((prev) => {
              const next = !prev;
              if (!next) {
                setCurrentPage((p) => Math.max(safeStart, Math.min(Math.min(safeEnd, docPageCount), p)));
              }
              return next;
            });
          }}
          className={`min-h-[44px] px-3 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
            fullBookMode
              ? 'bg-indigo-600 text-white border-indigo-600'
              : isModal
                ? 'bg-slate-800 text-slate-200 border-slate-600 hover:bg-slate-700'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
          }`}
        >
          {fullBookMode ? 'මෙම ඒකකය පමණි' : 'සම්පූර්ණ පොත'}
        </button>

        <button
          type="button"
          aria-label="Zoom out"
          onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))))}
          disabled={zoom <= 0.75}
          className={`min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg border disabled:opacity-40 cursor-pointer ${
            isModal
              ? 'bg-slate-800 border-slate-600 text-slate-100 hover:bg-slate-700'
              : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <ZoomOut className="w-4 h-4" />
        </button>

        <span className={`text-xs font-medium tabular-nums min-w-[42px] text-center ${isModal ? 'text-slate-200' : 'text-slate-700'}`}>
          {Math.round(zoom * 100)}%
        </span>

        <button
          type="button"
          aria-label="Zoom in"
          onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))}
          disabled={zoom >= 2.5}
          className={`min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg border disabled:opacity-40 cursor-pointer ${
            isModal
              ? 'bg-slate-800 border-slate-600 text-slate-100 hover:bg-slate-700'
              : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <ZoomIn className="w-4 h-4" />
        </button>

        {zoom !== 1 && (
          <button
            type="button"
            aria-label="Reset zoom"
            onClick={() => setZoom(1)}
            className={`min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg border cursor-pointer ${
              isModal
                ? 'bg-slate-800 border-slate-600 text-slate-100 hover:bg-slate-700'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        )}

        {isModal ? (
          <button
            type="button"
            aria-label="Close fullscreen"
            onClick={() => setFullscreen(false)}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg bg-rose-600 text-white hover:bg-rose-500 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        ) : (
          <button
            type="button"
            aria-label="Open fullscreen"
            onClick={() => setFullscreen(true)}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );

  const navigationBar = (isModal: boolean) => (
    <div
      className={`flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-t ${
        isModal
          ? 'bg-slate-900/95 border-slate-700 text-slate-100'
          : 'bg-slate-50 border-slate-200 text-slate-700 rounded-b-xl'
      }`}
    >
      <button
        type="button"
        onClick={() => setCurrentPage((p) => Math.max(minPage, p - 1))}
        disabled={currentPage <= minPage || isLoadingDoc}
        className={`min-h-[44px] px-3.5 rounded-lg border text-xs font-semibold flex items-center gap-1 disabled:opacity-40 cursor-pointer ${
          isModal
            ? 'bg-slate-800 border-slate-600 text-white hover:bg-slate-700'
            : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
        }`}
      >
        <ChevronLeft className="w-4 h-4" />
        පෙර පිටුව
      </button>

      <form onSubmit={handleJumpSubmit} className="flex items-center gap-2 text-xs tabular-nums">
        <span className={isModal ? 'text-slate-300' : 'text-slate-600'}>පිටුව</span>
        <input
          type="number"
          value={pageInput}
          onChange={(e) => setPageInput(e.target.value)}
          aria-label="Go to printed page number"
          className={`w-16 min-h-[44px] px-2 text-center rounded-lg border font-semibold tabular-nums ${
            isModal
              ? 'bg-slate-800 border-slate-600 text-white'
              : 'bg-white border-slate-300 text-slate-900'
          }`}
        />
        <span className={isModal ? 'text-slate-400' : 'text-slate-500'}>
          (PDF {currentPage}/{docPageCount})
        </span>
      </form>

      <button
        type="button"
        onClick={() => setCurrentPage((p) => Math.min(maxPage, p + 1))}
        disabled={currentPage >= maxPage || isLoadingDoc}
        className={`min-h-[44px] px-3.5 rounded-lg border text-xs font-semibold flex items-center gap-1 disabled:opacity-40 cursor-pointer ${
          isModal
            ? 'bg-slate-800 border-slate-600 text-white hover:bg-slate-700'
            : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
        }`}
      >
        ඊළඟ පිටුව
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );

  const renderCanvasBody = (isModal: boolean) => {
    if (error) {
      return (
        <div className="flex flex-col items-center justify-center gap-3 p-8 text-center min-h-[280px]">
          <AlertCircle className="w-10 h-10 text-rose-500" />
          <p className={`text-sm font-medium ${isModal ? 'text-slate-200' : 'text-slate-700'}`}>{error}</p>
          <button
            type="button"
            onClick={() => setReloadToken((n) => n + 1)}
            className="min-h-[44px] px-4 rounded-lg bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-500 cursor-pointer"
          >
            නැවත උත්සාහ කරන්න
          </button>
        </div>
      );
    }

    if (isLoadingDoc) {
      return (
        <div className="flex flex-col items-center justify-center gap-3 p-10 min-h-[340px]">
          <Loader2 className={`w-8 h-8 animate-spin ${isModal ? 'text-sky-400' : 'text-indigo-600'}`} />
          <p className={`text-xs font-medium ${isModal ? 'text-slate-300' : 'text-slate-600'}`}>
            {unitTitle ? `${unitTitle} — ` : ''}පෙළපොත් පිටු පූරණය වෙමින් පවතී...
          </p>
          <div className="w-full max-w-md h-64 rounded-lg bg-slate-200/70 animate-pulse" />
        </div>
      );
    }

    return (
      <div className="relative overflow-auto flex justify-center items-start p-3 min-h-[320px] max-h-[72vh] bg-slate-200/70">
        {isRendering && (
          <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 rounded-md bg-slate-900/80 text-white px-2.5 py-1.5 text-[11px] font-medium">
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            පිටුව සැකසෙමින්...
          </div>
        )}
        <canvas
          ref={isModal ? fullCanvasRef : canvasRef}
          onClick={() => {
            if (!isModal) setFullscreen(true);
          }}
          className={`shadow-md rounded bg-white max-w-none ${!isModal ? 'cursor-zoom-in' : ''}`}
          aria-label={`Textbook page ${printedCurrent > 0 ? printedCurrent : currentPage}`}
        />
      </div>
    );
  };

  return (
    <div ref={containerRef} className="w-full rounded-xl border border-slate-200 bg-white overflow-hidden">
      {controlsBar(false)}
      {renderCanvasBody(false)}
      {navigationBar(false)}

      {fullscreen && (
        <div
          className="fixed inset-0 z-[120] bg-slate-950/95 flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen textbook page viewer"
        >
          {controlsBar(true)}
          <div className="flex-1 overflow-auto flex justify-center items-start p-2">
            {renderCanvasBody(true)}
          </div>
          {navigationBar(true)}
        </div>
      )}
    </div>
  );
};
