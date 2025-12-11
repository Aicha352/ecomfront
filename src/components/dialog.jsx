// src/components/ui/dialog.jsx
export function Dialog({ open, onOpenChange, children }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg">
        {children}
        <button
          onClick={() => onOpenChange(false)}
          className="mt-4 bg-gray-300 px-3 py-1 rounded hover:bg-gray-400"
        >
          Fermer
        </button>
      </div>
    </div>
  );
}

export function DialogContent({ children, className }) {
  return <div className={className}>{children}</div>;
}

export function DialogHeader({ children }) {
  return <div className="mb-4">{children}</div>;
}

export function DialogTitle({ children }) {
  return <h2 className="text-xl font-bold">{children}</h2>;
}
