import {
  Search,
  Bell,
  Menu,
  ChevronDown,
} from "lucide-react";

function Topbar({ onMenuClick, activePage }) {
  return (
    <header className="flex h-20 items-center justify-between border-b border-white/10 px-4 sm:px-8">
      {/* Left side */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-slate-400 hover:bg-white/5 lg:hidden"
        >
          <Menu size={22} />
        </button>

        <div>
          <p className="text-sm text-slate-500">
            Workspace / {activePage}
          </p>

          <h2 className="mt-1 text-lg font-semibold text-white">
            {activePage}
          </h2>
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3 sm:gap-5">
        {/* Search */}
        <button className="hidden items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-slate-500 transition hover:border-white/20 sm:flex">
          <Search size={17} />

          <span>Search anything...</span>

          <span className="rounded border border-white/10 px-1.5 py-0.5 text-xs">
            /
          </span>
        </button>

        {/* Notifications */}
        <button className="relative rounded-xl p-2.5 text-slate-400 transition hover:bg-white/5 hover:text-white">
          <Bell size={20} />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-blue-500 ring-2 ring-[#0b1120]" />
        </button>

        {/* Profile */}
        <button className="flex items-center gap-2 rounded-xl p-1 transition hover:bg-white/5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-600 text-xs font-bold text-white">
            AY
          </div>

          <ChevronDown
            size={16}
            className="hidden text-slate-500 sm:block"
          />
        </button>
      </div>
    </header>
  );
}

export default Topbar;