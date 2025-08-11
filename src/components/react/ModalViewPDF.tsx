import React from "react";

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  fileUrl: string;
}

export const ModalViewPDF = ({
  isOpen,
  onClose,
  fileUrl,
}: CertificateModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <button
        onClick={onClose}
        className="cerrar-movil"
        aria-label="Cerrar modal"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>

      <div className="relative w-full max-w-4xl max-h-[90vh] bg-white dark:bg-zinc-900 rounded-xl shadow-lg overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 z-10 p-1.5 bg-zinc-700 hover:bg-zinc-600 rounded-full transition"
          aria-label="Cerrar"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Contenido del modal */}
        <div className="w-full h-[75vh]">
          <iframe
            src={fileUrl}
            title="Certificado"
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
};
