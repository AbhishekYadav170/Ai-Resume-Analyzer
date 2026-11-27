import {
  LayoutDashboard,
  FileText,
  BriefcaseBusiness,
  Sparkles,
  Settings,
  CircleHelp,
  X,
} from "lucide-react";

function Sidebar({ isOpen, onClose, activePage, onNavigate }) {
  const menuItems = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Resume Analysis",
      icon: FileText,
    },
    {
      name: "Job Matcher",
      icon: BriefcaseBusiness,
    },
    {
      name: "AI Interview",
      icon: Sparkles,
    },
  ];

  const bottomItems = [
    {
      name: "Help & Support",
      icon: CircleHelp,
    },
    {
      name: "Settings",
      icon: Settings,
    },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-white/10 bg-[#0b1120] p-5 transition-transform duration-300 lg:static lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-600/20">
              <Sparkles size={22} className="text-white" />
            </div>

            <div>
              <h1 className="text-lg font-bold text-white">
                ResumeAI
              </h1>

              <p className="text-xs text-slate-500">
                Career Intelligence
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-white/10 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Main menu */}
        <div className="mt-10">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
            Menu
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.name;

              return (
                <button
                  key={item.name}
                  onClick={() => onNavigate(item.name)}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-blue-600/15 text-blue-400 ring-1 ring-blue-500/20"
                      : "text-slate-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon size={19} />

                  <span>{item.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom menu */}
        <div className="mt-auto">
          <div className="mb-5 rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-600/10 to-violet-600/10 p-4">
            <div className="mb-2 flex items-center gap-2">
              <Sparkles size={17} className="text-blue-400" />

              <span className="text-sm font-semibold text-white">
                AI Career Assistant
              </span>
            </div>

            <p className="text-xs leading-5 text-slate-400">
              Improve your resume and discover your next opportunity.
            </p>

            <button
              onClick={() => onNavigate("AI Interview")}
              className="mt-3 text-xs font-semibold text-blue-400 hover:text-blue-300"
            >
              Explore AI features →
            </button>
          </div>

          {bottomItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                onClick={() => onNavigate(item.name)}
                className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-400 transition hover:bg-white/5 hover:text-white"
              >
                <Icon size={19} />

                <span>{item.name}</span>
              </button>
            );
          })}

          {/* User profile */}
          <div className="mt-5 border-t border-white/10 pt-4">
            <div className="flex items-center gap-3 rounded-xl p-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-600 text-sm font-bold text-white">
                AY
              </div>

              <div className="min-w-0">
                <p className="text-sm font-semibold text-white">
                  Abhishek Yadav
                </p>

                <p className="text-xs text-slate-500">
                  Free Plan
                </p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;