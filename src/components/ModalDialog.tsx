import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

interface ModalDialogProps {
  isOpen: boolean;
  onClose: () => void;
  labelledBy: string;
  maxWidthClass?: string;
  backdropClassName?: string;
  panelClassName?: string;
  children: React.ReactNode;
}

let openModalCount = 0;

export const ModalDialog: React.FC<ModalDialogProps> = ({
  isOpen,
  onClose,
  labelledBy,
  maxWidthClass = 'max-w-lg',
  backdropClassName = 'bg-black/50',
  panelClassName = 'p-5 sm:p-8',
  children,
}) => {
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;

    openModalCount += 1;
    if (openModalCount === 1) {
      document.body.style.overflow = 'hidden';
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCloseRef.current();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      openModalCount = Math.max(0, openModalCount - 1);
      if (openModalCount === 0) {
        document.body.style.overflow = '';
      }
    };
  }, [isOpen]);

  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className={`animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 ${backdropClassName} backdrop-blur-xs`}
    >
      <div
        className={`animate-modal-panel bg-white border border-[#E5E7EB] rounded-2xl ${maxWidthClass} w-full max-h-[90dvh] overflow-y-auto shadow-xl ${panelClassName}`}
      >
        {children}
      </div>
    </div>,
    document.body
  );
};
