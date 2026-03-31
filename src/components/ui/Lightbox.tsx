import { useEffect, useRef, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface LightboxProps {
  images: { src: string; alt: string }[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function Lightbox({
  images,
  currentIndex,
  isOpen,
  onClose,
  onNavigate,
}: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'ArrowLeft' && currentIndex > 0) {
        onNavigate(currentIndex - 1);
      } else if (e.key === 'ArrowRight' && currentIndex < images.length - 1) {
        onNavigate(currentIndex + 1);
      }
    },
    [currentIndex, images.length, onNavigate]
  );

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === dialogRef.current) onClose();
  };

  if (!isOpen) return null;

  return (
    <dialog
      ref={dialogRef}
      className="fixed inset-0 w-full h-full max-w-none max-h-none m-0 p-0 bg-soil/95 backdrop:bg-transparent z-[10000] border-none outline-none"
      onKeyDown={handleKeyDown}
      onClick={handleBackdropClick}
      aria-label="Image lightbox"
    >
      <div className="relative w-full h-full flex items-center justify-center p-4 md:p-12">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-10 text-parchment/80 hover:text-parchment transition-colors"
          aria-label="Close lightbox"
        >
          <X size={32} />
        </button>

        {currentIndex > 0 && (
          <button
            onClick={() => onNavigate(currentIndex - 1)}
            className="absolute left-4 md:left-8 z-10 text-parchment/60 hover:text-parchment transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft size={40} />
          </button>
        )}

        {currentIndex < images.length - 1 && (
          <button
            onClick={() => onNavigate(currentIndex + 1)}
            className="absolute right-4 md:right-8 z-10 text-parchment/60 hover:text-parchment transition-colors"
            aria-label="Next image"
          >
            <ChevronRight size={40} />
          </button>
        )}

        <img
          src={images[currentIndex].src}
          alt={images[currentIndex].alt}
          className="max-w-full max-h-[85vh] object-contain rounded-md"
        />

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-parchment/60 text-sm font-body">
          {currentIndex + 1} / {images.length}
        </div>
      </div>
    </dialog>
  );
}
