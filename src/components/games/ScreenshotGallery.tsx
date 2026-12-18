import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { REFOMA_IMAGES } from "@/config/games";
import type { RefomaContent } from "@/content/gamesContent";

interface ScreenshotGalleryProps {
  gallery: RefomaContent["gallery"];
}

const ScreenshotGallery = ({ gallery }: ScreenshotGalleryProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const lastIndexRef = useRef(0);
  const openerIndexRef = useRef(0);

  useEffect(() => {
    if (openIndex !== null) {
      lastIndexRef.current = openIndex;
    }
  }, [openIndex]);

  const showPrevious = useCallback(() => {
    setOpenIndex((current) => {
      if (current === null) return current;
      return (current - 1 + gallery.items.length) % gallery.items.length;
    });
  }, [gallery.items.length]);

  const showNext = useCallback(() => {
    setOpenIndex((current) => {
      if (current === null) return current;
      return (current + 1) % gallery.items.length;
    });
  }, [gallery.items.length]);

  const handleDialogClose = (open: boolean) => {
    if (!open) {
      setOpenIndex(null);
    }
  };

  const handleDialogKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPrevious();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showNext();
    }
  };

  const activeIndex = openIndex ?? lastIndexRef.current ?? 0;
  const activeItem = gallery.items[activeIndex];
  const activeAsset = activeItem ? REFOMA_IMAGES[activeItem.key] : null;

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2">
        {gallery.items.map((item, index) => {
          const asset = REFOMA_IMAGES[item.key];
          return (
            <button
              key={item.key}
              ref={(node) => {
                triggerRefs.current[index] = node;
              }}
              type="button"
              onClick={() => {
                openerIndexRef.current = index;
                setOpenIndex(index);
              }}
              aria-label={`${gallery.openLabel} ${item.caption}`}
              aria-haspopup="dialog"
              className="group text-left border border-border bg-background p-3 sm:p-4 transition-colors hover:border-accent/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4"
            >
              <figure>
                <div className="relative aspect-video overflow-hidden border border-foreground/20 bg-[#0d1322]">
                  <img
                    src={asset.webp}
                    alt={item.alt}
                    width={asset.width}
                    height={asset.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain"
                  />
                  <span
                    className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center border border-white/20 bg-black/55 text-white opacity-80 transition-opacity group-hover:opacity-100"
                    aria-hidden="true"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </div>
                <figcaption className="mt-3 flex items-baseline gap-2 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground group-hover:text-foreground transition-colors">
                  <span className="text-accent-strong" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.caption}
                </figcaption>
              </figure>
            </button>
          );
        })}
      </div>

      <Dialog open={openIndex !== null} onOpenChange={handleDialogClose}>
        <DialogContent
          closeLabel={gallery.closeLabel}
          onKeyDown={handleDialogKeyDown}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            triggerRefs.current[openerIndexRef.current]?.focus();
          }}
          className="w-[calc(100vw-1.5rem)] max-w-5xl gap-3 border-foreground/80 bg-background p-3 sm:p-4"
        >
          {activeItem && activeAsset && (
            <>
              <DialogTitle className="pr-10 text-left font-mono text-xs uppercase tracking-[0.2em] text-foreground">
                {activeItem.caption}
              </DialogTitle>
              <div className="border border-border bg-[#0d1322]">
                <img
                  src={activeAsset.webp}
                  alt={activeItem.alt}
                  width={activeAsset.width}
                  height={activeAsset.height}
                  className="w-full h-auto"
                />
              </div>
              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                <DialogDescription className="text-left text-xs leading-relaxed text-muted-foreground">
                  {gallery.dialogHint}
                </DialogDescription>
                <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                  <button
                    type="button"
                    onClick={showPrevious}
                    aria-label={gallery.prevLabel}
                    className="inline-flex h-9 w-9 items-center justify-center border border-border bg-background text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="min-w-[3.25rem] text-center font-mono text-xs text-muted-foreground" aria-live="polite">
                    {activeIndex + 1} / {gallery.items.length}
                  </span>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label={gallery.nextLabel}
                    className="inline-flex h-9 w-9 items-center justify-center border border-border bg-background text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ScreenshotGallery;
