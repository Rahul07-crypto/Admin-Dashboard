export default function Button({ children }) {
  return (
    <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition">
      {children}
    </button>
  );
}