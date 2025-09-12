export function Button({ children, onClick, className }) {
  return (
    <button
      onClick={onClick}
      className={`bg-blue-600 text-white px-5 py-2 rounded-xl font-medium hover:bg-blue-700 transition ${className || ""}`}
    >
      {children}
    </button>
  );
}
