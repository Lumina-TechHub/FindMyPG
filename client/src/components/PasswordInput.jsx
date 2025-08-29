import { useState } from "react";

export default function PasswordInput({ label, ...props }) {
  const [show, setShow] = useState(false);
  return (
    <label className="block">
      <span className="text-sm font-medium text-gray-700 mb-2 block">{label}</span>
      <div className="relative">
        <input
          className="w-full rounded-lg bg-white border border-gray-300 px-4 py-3 pr-12 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-gray-900 placeholder-gray-500 shadow-sm"
          type={show ? "text" : "password"}
          {...props}
        />
        <button
          type="button"
          onClick={() => setShow(s => !s)}
          className="absolute inset-y-0 right-2 px-3 text-sm bg-gray-100 hover:bg-gray-200 rounded-md transition-colors duration-200 text-gray-600 hover:text-gray-800"
        >
          {show ? "Hide" : "Show"}
        </button>
      </div>
    </label>
  );
}
