import { FaSearch } from "react-icons/fa";

export default function Header() {
  return (
    <header className="flex justify-between items-center mb-6">
      <div className="flex items-center space-x-4">
        <h1 className="text-2xl font-bold text-blue-600">FinTrack</h1>
        <div className="relative">
          <input
            type="text"
            placeholder="Search..."
            className="pl-8 pr-4 py-1 border border-gray-300 rounded-lg"
          />
          <FaSearch className="absolute left-2 top-2.5 text-gray-500" />
        </div>
      </div>
      <img
        src="/avatar.png"
        alt="User Avatar"
        className="w-10 h-10 rounded-full"
      />
    </header>
  );
}
