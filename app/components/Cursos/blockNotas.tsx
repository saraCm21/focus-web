"use client";

type NotesBlockProps = {
  show: boolean;
  onClose: () => void;
};

export function NotesBlock({ show, onClose }: NotesBlockProps) {
  if (!show) return null;

  return (
    <div
      className="fixed top-28 right-10 w-72 h-96 bg-white shadow-xl
      rounded-xl border border-gray-300 p-4 z-[999]"
    >
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-lg font-semibold text-gray-700">Bloc de notas</h3>
        <button
          className="text-red-500 font-bold hover:text-red-700"
          onClick={onClose}
        >
          ✕
        </button>
      </div>

      <textarea
        className="w-full h-72 resize-none outline-none p-2 text-gray-700"
        placeholder="Escribe tus anotaciones aquí..."
      />
    </div>
  );
}
