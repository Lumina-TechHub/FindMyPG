export default function TextInput({ label, ...props }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-gray-700 mb-2 block">{label}</span>
      <input
        className="w-full rounded-lg bg-white border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-gray-900 placeholder-gray-500 shadow-sm"
        {...props}
      />
    </label>
  );
}
