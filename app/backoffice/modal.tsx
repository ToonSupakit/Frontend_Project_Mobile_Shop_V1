"use client";

interface ModalProps {
  title: string;
  children: React.ReactNode;
  isOpen: boolean;
  onClose: () => void;
}

export default function Modal({ title, children, isOpen, onClose }: ModalProps) {
  return (
    isOpen && (
      <div className="fixed inset-0 z-50 bg-black/50 flex justify-center items-center">
        <div className="relative z-50 bg-white p-5 rounded-lg shadow-lg w-[600px] max-h-[95vh] overflow-y-auto">
          <h2 className="text-2xl font-bold p-2 mb-4">
            {title}
            <button
              className="float-right cursor-pointer"
              onClick={onClose}
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
          </h2>

          {children}
        </div>
      </div>
    )
  );
}